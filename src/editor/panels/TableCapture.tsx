import { Copy, Plus, X } from "lucide-react";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { readingRect, type FracRect } from "../../utils/text-select.ts";
import {
  spreadsheetText,
  suggestDividers,
  tableRows,
  tableLines,
} from "../../utils/table-capture.ts";
import { downloadBlob } from "../../utils/file-helpers.ts";
import { TableCellEditor, type CellDraft } from "./TableCellEditor.tsx";
import { useEditorActions, useEditorRead, useToolSlice } from "../EditorContext.tsx";
import { RegionStage } from "../RegionStage.tsx";
import type { TextPage } from "../usePageText.ts";

const TOOL = "select-text";
interface TableRegion {
  page: TextPage;
  area: FracRect;
  corrections?: Record<string, string>;
}
interface Capture {
  regions: TableRegion[];
  /** Relative to the region's reading width, shared across the captured pages. */
  dividers: number[];
  pendingPage?: number;
  omitHeaders: boolean;
  edit?: { pageIndex: number; key: string; draft: CellDraft };
}

function regionBounds({ page, area }: TableRegion) {
  return readingRect(area, page.rotation ?? 0);
}

function regionCuts(region: TableRegion, dividers: number[]) {
  const bounds = regionBounds(region);
  return dividers.map((value) => bounds.xPct + value * bounds.wPct);
}

/** The slider and the on-paper guide share the same reachable endpoints. */
function dividerLimits(bounds: FracRect, cuts: number[], i: number) {
  const left = cuts[i - 1] ?? bounds.xPct;
  const right = cuts[i + 1] ?? bounds.xPct + bounds.wPct;
  const gap = (right - left) * 0.01;
  return { min: Math.min(cuts[i], left + gap), max: Math.max(cuts[i], right - gap) };
}

function useCapture(page: TextPage) {
  const { patchToolState } = useEditorActions();
  const saved = useToolSlice(TOOL).capture as Capture | undefined;
  const capture = saved?.regions?.[0]?.page.bytes === page.bytes ? saved : undefined;
  const region = capture?.regions.find((part) => part.page.pageIndex === page.pageIndex);
  const save = useCallback(
    (next: Capture | undefined) => patchToolState(TOOL, { capture: next }),
    [patchToolState],
  );
  return { capture, region, save };
}

/** Page navigation unmounts the capture controls. Keep keyboard focus in the
 * persistent tool panel while the next page's text loads. */
function focusPanel(button: HTMLButtonElement) {
  button.closest<HTMLElement>(".pdf-selecttext-panel")?.focus({ preventScroll: true });
}

export function CancelTableContinuation({ page }: { page: TextPage }) {
  const { capture, save } = useCapture(page);
  const { setSelectedPage } = useEditorActions();
  const last = capture?.regions.at(-1);
  if (!capture || !last || capture.pendingPage !== page.pageIndex) return null;
  return (
    <button
      type="button"
      className="air-button"
      onClick={(e) => {
        focusPanel(e.currentTarget);
        save({ ...capture, pendingPage: undefined });
        setSelectedPage(last.page.pageIndex);
      }}
    >
      Back to captured table
    </button>
  );
}

export function TableStage({ page }: { page: TextPage }) {
  const { capture, region, save } = useCapture(page);
  const rotation = page.rotation ?? 0;
  const { busyLabel } = useEditorRead();
  const guides = useMemo(() => {
    if (!capture || !region) return;
    const bounds = regionBounds(region);
    const cuts = regionCuts(region, capture.dividers);
    const lineAt = (xPct: number) => readingRect({ ...bounds, xPct, wPct: 0 }, -rotation);
    return cuts.map((cut, i) => {
      const { min, max } = dividerLimits(bounds, cuts, i);
      const line = lineAt(cut);
      const axis = line.wPct === 0 ? "xPct" : "yPct";
      const a = lineAt(min)[axis],
        b = lineAt(max)[axis];
      return { ...line, min: Math.min(a, b), max: Math.max(a, b) };
    });
  }, [capture, region, rotation]);
  const onBox = useCallback(
    (area: FracRect) => {
      const next = { page, area };
      if (capture && region && capture.regions.length > 1) {
        save({
          ...capture,
          regions: capture.regions.map((part) => (part === region ? next : part)),
        });
        return;
      }
      const bounds = regionBounds(next);
      const lines = tableLines(page.touchWords ?? page.words, area, rotation);
      const dividers = suggestDividers(lines, bounds).map(
        (cut) => (cut - bounds.xPct) / bounds.wPct,
      );
      save({ regions: [next], dividers, omitHeaders: false });
    },
    [page, capture, region, rotation, save],
  );
  const moveDivider = useCallback(
    (i: number, point: Pick<FracRect, "xPct" | "yPct">) => {
      if (!capture || !region) return;
      const bounds = regionBounds(region);
      const cut = readingRect({ ...point, wPct: 0, hPct: 0 }, rotation).xPct;
      save({
        ...capture,
        dividers: capture.dividers.map((v, j) => (j === i ? (cut - bounds.xPct) / bounds.wPct : v)),
      });
    },
    [capture, region, rotation, save],
  );
  return (
    <RegionStage
      touchMagnifier="table"
      revision={page.bytes}
      area={region?.area}
      guides={guides}
      onGuideMove={moveDivider}
      onBox={onBox}
      busy={!!busyLabel || (!!capture && capture.regions.length > 1 && !region)}
    />
  );
}

type CapturedRowData = ReturnType<typeof tableRows>[number] & { part: TableRegion };

/** Only the previous and next rows need to update while moving keyboard focus. */
const CapturedRow = memo(function CapturedRow({
  row,
  index: i,
  activeColumn,
  busy,
  onFocus,
  onEdit,
}: {
  row: CapturedRowData;
  index: number;
  activeColumn: number;
  busy: boolean;
  onFocus: (position: { row: number; col: number }) => void;
  onEdit: (pageIndex: number, key: string, value: string) => void;
}) {
  return (
    <tr>
      {row.cells.map((cell, j) => {
        const value = row.part.corrections?.[cell.key] ?? cell.original;
        const corrected = row.part.corrections?.[cell.key] !== undefined;
        return (
          <td key={cell.key}>
            <button
              type="button"
              className="pdf-table-cell"
              data-corrected={corrected || undefined}
              data-dialog-return-focus={`table-${row.part.page.pageIndex}-${cell.key}`}
              disabled={busy}
              tabIndex={j === activeColumn ? 0 : -1}
              aria-haspopup="dialog"
              aria-label={`Edit row ${i + 1}, column ${j + 1}, ${value || "empty"}${corrected ? ", corrected" : ""}`}
              onFocus={() => onFocus({ row: i, col: j })}
              onClick={() => onEdit(row.part.page.pageIndex, cell.key, value)}
              onKeyDown={(e) => {
                const table = e.currentTarget.closest("tbody");
                if (!table) return;
                let r = i,
                  c = j;
                switch (e.key) {
                  case "ArrowUp":
                    r = Math.max(0, i - 1);
                    break;
                  case "ArrowDown":
                    r = Math.min(table.rows.length - 1, i + 1);
                    break;
                  case "ArrowLeft":
                    c = Math.max(0, j - 1);
                    break;
                  case "ArrowRight":
                    c = Math.min(row.cells.length - 1, j + 1);
                    break;
                  case "Home":
                    c = 0;
                    break;
                  case "End":
                    c = row.cells.length - 1;
                    break;
                  default:
                    return;
                }
                e.preventDefault();
                table.rows[r]?.cells[c]?.querySelector("button")?.focus();
              }}
            >
              {value}
            </button>
          </td>
        );
      })}
    </tr>
  );
});

export function TablePanel({ page }: { page: TextPage }) {
  const { capture, region, save } = useCapture(page);
  const { busyLabel, doc } = useEditorRead();
  const { setSelectedPage } = useEditorActions();
  const [copyResult, setCopyResult] = useState<{
    capture: Capture;
    state: "copied" | "fallback" | "csv";
  }>();
  const last = capture?.regions.at(-1);
  useEffect(() => {
    if (!capture || !last || capture.pendingPage !== page.pageIndex) return;
    const area = readingRect(regionBounds(last), -(page.rotation ?? 0));
    save({ ...capture, pendingPage: undefined, regions: [...capture.regions, { page, area }] });
  }, [capture, last, page, save]);
  const regions = capture?.regions;
  const dividers = capture?.dividers;
  const pieces = useMemo(
    () =>
      regions && dividers
        ? regions.map((part) =>
            tableRows(
              tableLines(
                part.page.touchWords ?? part.page.words,
                part.area,
                part.page.rotation ?? 0,
              ),
              regionCuts(part, dividers),
              regionBounds(part),
            ).map((row) => ({ ...row, part })),
          )
        : [],
    [regions, dividers],
  );
  const first = pieces[0]?.[0];
  const repeatsHeader = (row: typeof first | undefined) =>
    !!first && !!row && first.cells.every((cell, i) => cell.original === row.cells[i]?.original);
  const repeated = pieces.slice(1).some((rows) => repeatsHeader(rows[0]));
  const rows = pieces.flatMap((piece, i) =>
    i && capture?.omitHeaders && repeatsHeader(piece[0]) ? piece.slice(1) : piece,
  );
  const exportCells = () =>
    rows.map((row) => row.cells.map((cell) => row.part.corrections?.[cell.key] ?? cell.original));
  // One Tab stop for the data, including very long captured tables. The four
  // arrow keys move between real buttons inside a semantic HTML table.
  const [cursor, setCursor] = useState({ row: 0, col: 0 });
  const activeRow = Math.min(cursor.row, rows.length - 1);
  const activeCol = Math.min(cursor.col, (rows[activeRow]?.cells.length ?? 0) - 1);
  const openCell = useCallback(
    (pageIndex: number, key: string, value: string) => {
      if (capture)
        save({ ...capture, edit: { pageIndex, key, draft: { initial: value, current: value } } });
    },
    [capture, save],
  );
  const edit = capture?.edit;
  const rowIndex = edit
    ? rows.findIndex(
        (r) => r.part.page.pageIndex === edit.pageIndex && r.cells.some((c) => c.key === edit.key),
      )
    : -1;
  const editRow = rows[rowIndex];
  const columnIndex = editRow?.cells.findIndex((cell) => cell.key === edit?.key) ?? -1;
  const editCell = editRow?.cells[columnIndex];
  const result = capture && copyResult?.capture === capture ? copyResult : undefined;
  if (!capture || !region || !last || (!rows.length && capture.regions.length === 1))
    return (
      <section aria-label="Table capture">
        <p className="air-help" role="status">
          {region
            ? "No text in this area. Draw around the table again."
            : capture && capture.regions.length > 1
              ? "This page is outside the captured table."
              : "Draw around the table, or tap two opposite corners."}
        </p>
        {last && !region && (
          <button
            type="button"
            className="air-button"
            onClick={(e) => {
              focusPanel(e.currentTarget);
              setSelectedPage(last.page.pageIndex);
            }}
          >
            Return to captured table
          </button>
        )}
        {capture && capture.regions.length > 1 && !region ? (
          <button
            type="button"
            className="air-button air-button--quiet"
            onClick={(e) => {
              focusPanel(e.currentTarget);
              save(undefined);
            }}
          >
            Start a new table here
          </button>
        ) : (
          <p className="air-help">
            With a keyboard, focus the page, move with the arrow keys and press Enter at each
            corner.
          </p>
        )}
      </section>
    );
  const multi = capture.regions.length > 1;
  const bounds = regionBounds(region);
  const cuts = regionCuts(region, capture.dividers);
  const edges = [bounds.xPct, ...cuts, bounds.xPct + bounds.wPct];
  const changeCuts = (next: number[]) =>
    save({ ...capture, dividers: next.map((cut) => (cut - bounds.xPct) / bounds.wPct) });
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(spreadsheetText(exportCells()));
      setCopyResult({ capture, state: "copied" });
    } catch {
      setCopyResult({ capture, state: "fallback" });
    }
  };
  return (
    <section aria-label="Table capture">
      <p className="air-label" id="capture-size" role="status">
        {rows.length} {rows.length === 1 ? "row" : "rows"} × {edges.length - 1}{" "}
        {edges.length === 2 ? "column" : "columns"}
        {multi && ` · Pages ${capture.regions[0].page.pageIndex + 1}–${last.page.pageIndex + 1}`}
      </p>
      <p className="air-help">Choose a cell to check its value against the original row.</p>
      <div
        className="pdf-table-preview air-scroll"
        tabIndex={0}
        role="region"
        aria-labelledby="capture-size"
      >
        <table aria-label="Captured table">
          <thead>
            <tr>
              {edges.slice(1).map((_, i) => (
                <th scope="col" key={i} aria-label={"Column " + (i + 1)}>
                  {i + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <CapturedRow
                key={row.part.page.pageIndex + "-" + row.cells[0].key}
                row={row}
                index={i}
                activeColumn={i === activeRow ? activeCol : -1}
                busy={!!busyLabel}
                onFocus={setCursor}
                onEdit={openCell}
              />
            ))}
          </tbody>
        </table>
      </div>
      {edit && editCell && editRow && (
        <TableCellEditor
          draft={edit.draft}
          original={editCell.original}
          page={editRow.part.page}
          source={editRow.source}
          focusAt={editCell.focusAt}
          row={rowIndex + 1}
          column={columnIndex + 1}
          onCancel={() => save({ ...capture, edit: undefined })}
          onSave={(value) => {
            const corrections = { ...editRow.part.corrections };
            if (value === editCell.original) delete corrections[editCell.key];
            else corrections[editCell.key] = value;
            save({
              ...capture,
              edit: undefined,
              regions: capture.regions.map((part) =>
                part === editRow.part ? { ...part, corrections } : part,
              ),
            });
          }}
        />
      )}
      {multi && !pieces[capture.regions.indexOf(region)]?.length && (
        <p className="air-help" role="status">
          No rows found in the selected area on page {page.pageIndex + 1}. Draw around the table on
          this page.
        </p>
      )}
      {repeated && (
        <label className="air-check-label">
          <input
            type="checkbox"
            className="air-check"
            disabled={!!busyLabel}
            checked={capture.omitHeaders}
            onChange={(e) => save({ ...capture, omitHeaders: e.target.checked })}
          />{" "}
          Omit repeated header rows
        </label>
      )}
      <button
        type="button"
        className="air-button air-button--primary"
        disabled={!!busyLabel || !rows.length}
        onClick={() => void copy()}
      >
        <Copy size={16} aria-hidden="true" />
        Copy table
      </button>
      <button
        type="button"
        className="air-button air-button--quiet"
        disabled={!!busyLabel || !rows.length}
        onClick={() => {
          const name = (doc?.fileName ?? "document").replace(/\.pdf$/iu, "");
          const blob = new Blob(["\uFEFF", spreadsheetText(exportCells(), "csv")], {
            type: "text/csv;charset=utf-8",
          });
          downloadBlob(blob, `${name}-table.csv`);
          setCopyResult({ capture, state: "csv" });
        }}
      >
        Save CSV
      </button>
      <p id="capture-copy-status" className={result ? "air-help" : "sr-only"} role="status">
        {result &&
          (result.state === "csv"
            ? "CSV download requested."
            : result.state === "copied"
              ? "Table copied. Paste it into your spreadsheet."
              : "Clipboard unavailable. Select and copy the table manually or save a CSV.")}
      </p>
      {result?.state === "fallback" && (
        <textarea
          className="air-field"
          id="capture-tsv"
          aria-labelledby="capture-copy-status"
          readOnly
          value={spreadsheetText(exportCells())}
          onFocus={(e) => e.currentTarget.select()}
        />
      )}
      {doc && last.page.pageIndex + 1 < doc.pageCount && (
        <button
          type="button"
          className="air-button"
          disabled={!!busyLabel}
          onClick={(e) => {
            focusPanel(e.currentTarget);
            const next = last.page.pageIndex + 1;
            save({ ...capture, pendingPage: next });
            setSelectedPage(next);
          }}
        >
          Add next page
        </button>
      )}
      {multi && (
        <button
          type="button"
          className="air-button air-button--quiet"
          disabled={!!busyLabel}
          onClick={(e) => {
            focusPanel(e.currentTarget);
            const remaining = capture.regions.slice(0, -1);
            save({ ...capture, regions: remaining, pendingPage: undefined });
            if (page.pageIndex === last.page.pageIndex)
              setSelectedPage(remaining[remaining.length - 1].page.pageIndex);
          }}
        >
          Remove page {last.page.pageIndex + 1} from table
        </button>
      )}
      <details className="pdf-selection-help">
        <summary>Adjust columns</summary>
        <div className="pdf-column-controls">
          <p className="air-help">
            Drag a divider on the page or move its slider.{" "}
            {multi && "Divider changes apply to each captured page. "}
            {capture.regions.some((part) => Object.keys(part.corrections ?? {}).length > 0) &&
              "Corrections follow cells that keep the same source words."}
          </p>
          {cuts.map((cut, i) => (
            <div className="pdf-column-control" key={i}>
              <label htmlFor={"table-cut-" + i} className="air-label">
                Divider {i + 1}
              </label>
              <input
                id={"table-cut-" + i}
                type="range"
                {...dividerLimits(bounds, cuts, i)}
                step="any"
                aria-valuetext={
                  Math.round(((cut - bounds.xPct) / bounds.wPct) * 100) + "% across the table"
                }
                value={cut}
                disabled={!!busyLabel}
                onChange={(e) => {
                  const x = e.currentTarget.valueAsNumber;
                  changeCuts(cuts.map((old, j) => (j === i ? x : old)));
                }}
              />
              <button
                type="button"
                className="air-button air-icon-button air-button--quiet"
                aria-label={"Remove divider " + (i + 1)}
                disabled={!!busyLabel}
                onClick={() => changeCuts(cuts.filter((_, j) => j !== i))}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          ))}
          <button
            type="button"
            className="air-button"
            disabled={!!busyLabel}
            onClick={() => {
              let widest = 0;
              for (let i = 1; i < edges.length - 1; i++)
                if (edges[i + 1] - edges[i] > edges[widest + 1] - edges[widest]) widest = i;
              changeCuts([
                ...cuts.slice(0, widest),
                (edges[widest] + edges[widest + 1]) / 2,
                ...cuts.slice(widest),
              ]);
            }}
          >
            <Plus size={16} aria-hidden="true" />
            Add divider
          </button>
        </div>
      </details>
      {multi ? (
        <button
          type="button"
          className="air-button air-button--quiet"
          disabled={!!busyLabel}
          onClick={(e) => {
            focusPanel(e.currentTarget);
            save(undefined);
          }}
        >
          Start a new table
        </button>
      ) : (
        <p className="air-help">Draw a new box to capture another table.</p>
      )}
    </section>
  );
}
