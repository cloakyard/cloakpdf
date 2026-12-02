import { useRef, useState } from "react";
import { ModalCloseButton, ModalShell } from "../../components/ModalShell.tsx";
import type { FracRect } from "../../utils/text-select.ts";
import type { TextPage } from "../usePageText.ts";
import { PdfSourceCrop } from "./PdfSourceCrop.tsx";

/** The dialog may remount between desktop and mobile. Keep its unsaved input
 * with the session while letting keystrokes update only the dialog. */
export interface CellDraft {
  initial: string;
  current: string;
}

export function TableCellEditor({
  draft,
  original,
  page,
  source,
  focusAt,
  row,
  column,
  onCancel,
  onSave,
}: {
  draft: CellDraft;
  original: string;
  page: TextPage;
  source: FracRect;
  focusAt: number;
  row: number;
  column: number;
  onCancel: () => void;
  onSave: (value: string) => void;
}) {
  const [value, setValue] = useState(draft.current);
  const field = useRef<HTMLInputElement>(null);
  const composing = useRef(false);
  function update(next: string) {
    draft.current = next;
    setValue(next);
  }
  return (
    <ModalShell
      open
      onClose={onCancel}
      dismissOnBackdrop={value === draft.initial}
      labelledBy="captured-cell-title"
      panelClassName="pdf-table-cell-dialog"
    >
      <header className="pdf-dialog__header">
        <div>
          <h2 className="pdf-dialog__title" id="captured-cell-title">
            Edit cell
          </h2>
          <p className="air-help">
            Row {row} · Column {column} · Page {page.pageIndex + 1}
          </p>
        </div>
        <ModalCloseButton label="Cancel cell edit" onClick={onCancel} />
      </header>
      <div className="pdf-dialog__body air-scroll">
        <div className="pdf-property-field">
          <span className="air-label">Original row</span>
          <PdfSourceCrop
            bytes={page.bytes}
            pageNumber={page.pageIndex + 1}
            area={source}
            unrotate={page.rotation}
            focusAt={focusAt}
            label={`Original row on page ${page.pageIndex + 1}`}
          />
        </div>
        <form
          id="captured-cell-form"
          className="pdf-property-field"
          onSubmit={(e) => {
            e.preventDefault();
            if (!composing.current) onSave(value);
          }}
        >
          <label className="air-label" htmlFor="captured-cell-value">
            Cell value
          </label>
          <input
            className="air-field"
            id="captured-cell-value"
            data-dialog-initial-focus
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="done"
            ref={field}
            value={value}
            onChange={(e) => update(e.currentTarget.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229))
                e.preventDefault();
            }}
            onCompositionStart={() => {
              composing.current = true;
            }}
            onCompositionEnd={() => {
              composing.current = false;
            }}
          />
          {value !== original && (
            <button
              type="button"
              className="air-button air-button--quiet"
              onClick={() => {
                update(original);
                field.current?.focus();
              }}
            >
              Restore extracted value
            </button>
          )}
        </form>
      </div>
      <footer className="pdf-dialog__footer">
        <button type="submit" form="captured-cell-form" className="air-button air-button--primary">
          Save cell
        </button>
      </footer>
    </ModalShell>
  );
}
