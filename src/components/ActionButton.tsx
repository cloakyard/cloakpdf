import { Download, SquarePen } from "lucide-react";
import { useRef, useState } from "react";

interface ActionButtonProps {
  onClick: () => void | Promise<unknown>;
  processing: boolean;
  label: string;
  processingLabel: string;
  disabled?: boolean;
  secondaryLabel?: string;
  onSecondaryClick?: () => void | Promise<unknown>;
  secondaryProcessingLabel?: string;
}

/** Both translations size the button, with only the current name exposed. */
export function ActionLabels({
  ready,
  working,
  busy,
}: {
  ready: string;
  working: string;
  busy: boolean;
}) {
  return (
    <span className="air-action-labels">
      <span data-active={!busy || undefined} aria-hidden={busy}>
        {ready}
      </span>
      <span data-active={busy || undefined} aria-hidden={!busy}>
        {working}
      </span>
    </span>
  );
}

/** Utility actions keep their size and focus while the real operation runs. */
export function ActionButton({
  onClick,
  processing,
  label,
  processingLabel,
  disabled,
  secondaryLabel,
  onSecondaryClick,
  secondaryProcessingLabel,
}: ActionButtonProps) {
  const [active, setActive] = useState<"primary" | "secondary">("primary");
  const pending = useRef(false);
  const blocked = Boolean(disabled) || processing;
  const activate = async (which: "primary" | "secondary") => {
    if (blocked || pending.current) return;
    pending.current = true;
    setActive(which);
    try {
      await (which === "primary" ? onClick() : onSecondaryClick?.());
    } finally {
      pending.current = false;
    }
  };
  return (
    <div className="pdf-operation-actions">
      <div className="air-page-actions">
        <button
          type="button"
          onClick={() => void activate("primary")}
          aria-disabled={blocked || undefined}
          aria-busy={processing && active === "primary"}
          className="air-button air-button--primary"
        >
          {/download/i.test(label) && <Download size={16} strokeWidth={1.6} aria-hidden="true" />}
          <ActionLabels
            ready={label}
            working={processingLabel}
            busy={processing && active === "primary"}
          />
        </button>
        {secondaryLabel && onSecondaryClick && (
          <button
            type="button"
            onClick={() => void activate("secondary")}
            aria-disabled={blocked || undefined}
            aria-busy={processing && active === "secondary"}
            className="air-button"
          >
            <SquarePen size={16} strokeWidth={1.6} aria-hidden="true" />
            <ActionLabels
              ready={secondaryLabel}
              working={secondaryProcessingLabel ?? processingLabel}
              busy={processing && active === "secondary"}
            />
          </button>
        )}
      </div>
      <span className="sr-only" role="status">
        {processing
          ? active === "secondary"
            ? (secondaryProcessingLabel ?? processingLabel)
            : processingLabel
          : ""}
      </span>
    </div>
  );
}
