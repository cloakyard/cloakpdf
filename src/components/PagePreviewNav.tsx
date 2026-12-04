/** Controlled page navigation; moving the preview never changes page selection. */
import { ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ModalCloseButton, ModalShell } from "./ModalShell.tsx";

interface PagePreviewNavProps {
  /** Zero-based preview index. */
  page: number;
  total: number;
  onChange: (next: number) => void;
  /** Aligned comparison entries can represent different physical page numbers. */
  unit?: "page" | "result";
  /** Interactive page count for constrained editor chrome. */
  compact?: boolean;
  /** Current PDF revision; only the open page picker reads its navigation data. */
  bytes?: Uint8Array;
}

type Directory = Awaited<ReturnType<typeof import("../utils/pdf-renderer.ts").readPageNavigation>>;
const emptyDirectory: Directory = { labels: [], bookmarks: [], partial: false };
const pageCache = new WeakMap<Uint8Array, Directory>();
const pageSize = 20;

interface Destination {
  title: string;
  page: number;
  kind: "PDF page" | "Page label" | "Bookmark";
  exact: boolean;
}

function findDestinations(query: string, total: number, directory: Directory): Destination[] {
  const term = query.trim().toLowerCase();
  const ordinal = /^\d+$/.test(term) ? Number(term) : 0;
  const exact: Destination[] = [],
    related: Destination[] = [];
  if (ordinal >= 1 && ordinal <= total) {
    exact.push({ title: `PDF page ${ordinal}`, page: ordinal, kind: "PDF page", exact: true });
  }
  function add(title: string, page: number, kind: "Bookmark" | "Page label") {
    const name = title.trim().toLowerCase();
    if (!name || !name.includes(term)) return;
    const isExact = name === term;
    (isExact ? exact : related).push({ title, page, kind, exact: isExact });
  }
  if (term || directory.bookmarks.length === 0)
    directory.labels.forEach((label, i) => {
      if (label !== String(i + 1)) add(label, i + 1, "Page label");
    });
  directory.bookmarks.forEach(({ title, page }) => add(title, page, "Bookmark"));
  return [...exact, ...related];
}

function PageJump({ page, total, onChange, bytes }: PagePreviewNavProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [limit, setLimit] = useState(pageSize);
  const [directory, setDirectory] = useState<{ bytes: Uint8Array; value: Directory }>();
  const [retry, setRetry] = useState(0);
  const field = useRef<HTMLInputElement>(null);
  const composing = useRef(false);
  const results = useRef<HTMLDivElement>(null);
  const nextResult = useRef<number | null>(null);
  const id = useId();
  const status = `Page ${page + 1} of ${total}`;
  const close = () => {
    composing.current = false;
    setSubmitted(false);
    setOpen(false);
  };
  function updateSearch(value: string) {
    setSearch(value);
    setSubmitted(false);
    setLimit(pageSize);
    if (results.current) results.current.scrollTop = 0;
  }

  const data = bytes
    ? directory?.bytes === bytes
      ? directory.value
      : pageCache.get(bytes)
    : emptyDirectory;
  useEffect(() => {
    if (!open || !bytes || pageCache.has(bytes)) return;
    const controller = new AbortController();
    void import("../utils/pdf-renderer.ts")
      .then(({ readPageNavigation }) => readPageNavigation(bytes, controller.signal))
      .then((value) => {
        if (controller.signal.aborted) return;
        if (!value.partial) pageCache.set(bytes, value);
        setDirectory({ bytes, value });
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setDirectory({ bytes, value: { ...emptyDirectory, partial: true } });
      });
    return () => controller.abort();
  }, [open, bytes, retry]);

  const matches = useMemo(
    () => findDestinations(search, total, data ?? emptyDirectory),
    [search, total, data],
  );
  const exact = matches.filter((m) => m.exact);
  const candidates = exact.length ? exact : matches;
  const target = candidates[0]?.page;
  const unique =
    !!search.trim() && target !== undefined && candidates.every((m) => m.page === target);
  const invalid = submitted && !!data && (!search.trim() || !matches.length);
  const ambiguous = submitted && !!data && !!search.trim() && matches.length > 0 && !unique;
  useEffect(() => {
    if (!open || !submitted || !data) return;
    if (unique) {
      setSubmitted(false);
      setOpen(false);
      onChange(target - 1);
    } else if (ambiguous) results.current?.querySelector<HTMLButtonElement>("li button")?.focus();
    else field.current?.focus();
  }, [open, submitted, data, unique, ambiguous, target, onChange]);

  useEffect(() => {
    if (nextResult.current === null) return;
    results.current?.querySelectorAll<HTMLButtonElement>("li button")[nextResult.current]?.focus();
    nextResult.current = null;
  }, [limit]);

  const choices = ambiguous ? candidates : matches;
  const showList = choices.some((match) => match.kind !== "PDF page");
  // Base the drawer on the original list, so typing or loading more keeps the field still.
  const browseCount = useMemo(
    () =>
      data?.bookmarks.length ||
      data?.labels.filter((label, i) => label && label !== String(i + 1)).length ||
      0,
    [data],
  );
  const canSearchNames = !data || browseCount > 0;
  const noResults = !!data && !!search.trim() && !matches.length && !invalid;
  const label = data?.labels[page];
  const currentPage = label && label !== String(page + 1) ? `${status} · ${label}` : status;
  return (
    <>
      <button
        type="button"
        className="air-button air-button--quiet pdf-page-jump"
        aria-label={`Go to page, ${page + 1}/${total}`}
        aria-describedby={id}
        aria-haspopup="dialog"
        title="Go to page"
        onClick={(event) => {
          event.currentTarget.focus();
          setQuery("");
          updateSearch("");
          if (data?.partial) setDirectory(undefined);
          setOpen(true);
        }}
      >
        {page + 1}/{total}
        <ChevronDown aria-hidden="true" />
      </button>
      <span id={id} className="sr-only" role="status" aria-label={status}>
        {status}
      </span>
      <ModalShell
        open={open}
        onClose={close}
        labelledBy={`${id}-title`}
        describedBy={`${id}-current`}
        panelClassName={
          browseCount ? "pdf-page-jump-dialog pdf-page-jump-dialog--search" : "pdf-page-jump-dialog"
        }
      >
        <header className="pdf-dialog__header">
          <div className="pdf-page-jump-context">
            <h2 id={`${id}-title`} className="pdf-dialog__title">
              Go to page
            </h2>
            <p id={`${id}-current`} className="air-help" title={currentPage}>
              {currentPage}
            </p>
          </div>
          <ModalCloseButton onClick={close} label="Close page navigation" />
        </header>
        <form
          className="pdf-dialog__body"
          aria-labelledby={`${id}-title`}
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (!composing.current) setSubmitted(true);
          }}
        >
          <div className="pdf-page-jump-query">
            <label className="air-label" htmlFor={`${id}-number`}>
              {canSearchNames ? "Page number, label or bookmark" : "Page number"}
            </label>
            <div className="pdf-page-jump-fields">
              <div className="air-field-group">
                <input
                  ref={field}
                  id={`${id}-number`}
                  className="air-field"
                  type={bytes ? "search" : "number"}
                  name="page"
                  min={bytes ? undefined : 1}
                  max={bytes ? undefined : total}
                  step={bytes ? undefined : 1}
                  required
                  inputMode={canSearchNames ? "text" : "numeric"}
                  onCompositionStart={() => {
                    composing.current = true;
                  }}
                  onCompositionEnd={(event) => {
                    composing.current = false;
                    updateSearch(event.currentTarget.value);
                  }}
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" &&
                      (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229)
                    )
                      event.preventDefault();
                  }}
                  enterKeyHint="go"
                  autoComplete="off"
                  spellCheck={false}
                  value={query}
                  data-dialog-initial-focus
                  aria-invalid={invalid || undefined}
                  aria-describedby={invalid ? `${id}-error` : undefined}
                  onChange={(event) => {
                    setQuery(event.currentTarget.value);
                    if (!composing.current) updateSearch(event.currentTarget.value);
                  }}
                />
                {bytes && (
                  <span className="air-field-actions">
                    <button
                      type="button"
                      className="air-icon-button air-button--quiet air-field-clear"
                      aria-label="Clear page search"
                      hidden={!query}
                      onClick={() => {
                        setQuery("");
                        updateSearch("");
                        field.current?.focus();
                      }}
                    >
                      <X size={18} strokeWidth={1.6} aria-hidden="true" />
                    </button>
                  </span>
                )}
              </div>
              <button type="submit" className="air-button air-button--primary">
                Go
              </button>
            </div>
            {invalid && (
              <p id={`${id}-error`} role="alert" className="air-help air-help--error">
                {query.trim() ? "No matching destination. " : ""}Enter a page from 1 to {total}
                {canSearchNames ? ", a page label or a bookmark." : "."}
              </p>
            )}
          </div>
          <div
            ref={results}
            className="pdf-page-jump-results air-scroll"
            style={browseCount ? { blockSize: `${Math.min(browseCount, 6) * 3.75}rem` } : undefined}
          >
            <p className={!data || ambiguous || noResults ? "air-help" : "sr-only"} role="status">
              {!data
                ? "Reading page labels and bookmarks…"
                : ambiguous
                  ? "Choose a destination below."
                  : noResults
                    ? "No match. Try another page number or name."
                    : showList
                      ? `${choices.length} ${choices.length === 1 ? "destination" : "destinations"}`
                      : ""}
            </p>
            {data?.partial && (
              <div>
                <p className="air-help">
                  Some page labels or bookmarks couldn’t be read. PDF page numbers are available.
                </p>
                <button
                  className="air-button"
                  type="button"
                  onClick={() => {
                    setDirectory(undefined);
                    setRetry((n) => n + 1);
                  }}
                >
                  Retry
                </button>
              </div>
            )}
            {showList && (
              <ul
                className="pdf-page-destinations"
                aria-label={
                  search.trim()
                    ? "Matching destinations"
                    : data?.bookmarks.length
                      ? "Bookmarks"
                      : "Page labels"
                }
              >
                {choices.slice(0, limit).map((match, i) => (
                  <li key={`${match.kind}-${match.page}-${i}`}>
                    <button
                      type="button"
                      className="air-button air-button--quiet"
                      onClick={() => {
                        onChange(match.page - 1);
                        close();
                      }}
                    >
                      <span>{match.title}</span>
                      {match.kind !== "PDF page" && (
                        <span className="air-help">
                          {match.kind} · PDF page {match.page}
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {showList && choices.length > limit && (
              <button
                type="button"
                className="air-button"
                onClick={() => {
                  nextResult.current = limit;
                  setLimit(limit + pageSize);
                }}
              >
                Show more destinations
              </button>
            )}
          </div>
        </form>
      </ModalShell>
    </>
  );
}

export function PagePreviewNav({
  page,
  total,
  onChange,
  unit = "page",
  compact = false,
  bytes,
}: PagePreviewNavProps) {
  if (total <= 1) return null;
  const count = `${unit === "page" ? "Page" : "Result"} ${page + 1} of ${total}`;
  return (
    <nav
      className="pdf-page-nav"
      aria-label={unit === "page" ? "Preview pages" : "Comparison results"}
    >
      <button
        type="button"
        className="air-icon-button air-button--quiet"
        aria-label={`Previous ${unit}`}
        disabled={page <= 0}
        onClick={() => onChange(Math.max(0, page - 1))}
      >
        <ChevronLeft size={18} strokeWidth={1.6} aria-hidden="true" />
      </button>
      {compact ? (
        <PageJump page={page} total={total} onChange={onChange} bytes={bytes} />
      ) : (
        <span role="status" aria-label={count}>
          {count}
        </span>
      )}
      <button
        type="button"
        className="air-icon-button air-button--quiet"
        aria-label={`Next ${unit}`}
        disabled={page >= total - 1}
        onClick={() => onChange(Math.min(total - 1, page + 1))}
      >
        <ChevronRight size={18} strokeWidth={1.6} aria-hidden="true" />
      </button>
    </nav>
  );
}
