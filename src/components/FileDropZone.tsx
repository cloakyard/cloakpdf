/** Reusable local-file acquisition surface for every PDF workflow. */

import { FolderOpen, FileUp } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { EncryptedPdfNotice } from "./EncryptedPdfNotice.tsx";

interface FileDropZoneProps {
  accept: string;
  multiple?: boolean;
  onFiles: (files: File[]) => void;
  disabled?: boolean;
  label?: string;
  hint?: string;
  size?: "default" | "hero";
  encryptedFile?: File | null;
  onClearEncrypted?: () => void;
}

export function FileDropZone({
  accept,
  multiple = false,
  onFiles,
  disabled = false,
  label = "Drop files here",
  hint,
  size = "default",
  encryptedFile = null,
  onClearEncrypted,
}: FileDropZoneProps) {
  const [error, setError] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);
  const hintId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const dragDepth = useRef(0);
  const wasEncrypted = useRef(false);
  useEffect(() => {
    if (wasEncrypted.current && !encryptedFile) inputRef.current?.focus();
    wasEncrypted.current = Boolean(encryptedFile);
  }, [encryptedFile]);
  function selectFiles(files: File[]) {
    if (disabled || !files.length) return;
    if (!multiple && files.length > 1) {
      setError("Choose one file at a time.");
      return;
    }
    if (files.some((file) => !file.size)) {
      setError("This selection contains an empty file. Choose a file with content.");
      return;
    }
    // Queue constructors validate the entire batch and preserve its existing order.
    if (!multiple) {
      const types = accept
        .toLowerCase()
        .split(",")
        .map((type) => type.trim());
      const file = files[0];
      const matches = types.some((type) =>
        type.startsWith(".")
          ? file.name.toLowerCase().endsWith(type)
          : type.endsWith("/*")
            ? file.type.startsWith(type.slice(0, -1))
            : file.type === type,
      );
      if (!matches) {
        setError(
          types.includes(".pdf")
            ? "Choose a PDF file."
            : `Choose a file in one of these formats: ${types.filter((type) => type.startsWith(".")).join(", ") || accept}.`,
        );
        return;
      }
    }
    setError("");
    onFiles(files);
  }

  if (encryptedFile && onClearEncrypted) {
    return <EncryptedPdfNotice file={encryptedFile} onChangeFile={onClearEncrypted} />;
  }

  return (
    <label
      className={`air-file-drop pdf-file-drop ${size === "hero" ? "pdf-file-drop--hero" : ""}`}
      onDragEnter={(event) => {
        if (disabled || !event.dataTransfer.types.includes("Files")) return;
        event.preventDefault();
        dragDepth.current++;
        setIsDragOver(true);
      }}
      onDragOver={(event) => {
        if (!event.dataTransfer.types.includes("Files")) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = disabled ? "none" : "copy";
        if (!disabled) setIsDragOver(true);
      }}
      onDragLeave={(event) => {
        if (!event.dataTransfer?.types.includes("Files") && !isDragOver) return;
        dragDepth.current = Math.max(0, dragDepth.current - 1);
        if (!dragDepth.current) setIsDragOver(false);
      }}
      onDrop={(event) => {
        if (!event.dataTransfer.types.includes("Files")) return;
        event.preventDefault();
        event.stopPropagation();
        dragDepth.current = 0;
        setIsDragOver(false);
        selectFiles(Array.from(event.dataTransfer.files));
      }}
      data-dragging={(!disabled && isDragOver) || undefined}
      data-disabled={disabled || undefined}
    >
      <input
        disabled={disabled}
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={(event) => {
          const files = Array.from(event.currentTarget.files ?? []);
          event.currentTarget.value = "";
          selectFiles(files);
        }}
        aria-label={`Browse files · ${label}`}
        aria-describedby={error ? `${hintId} ${hintId}-error` : hintId}
      />
      <FileUp className="pdf-file-icon" size={24} strokeWidth={1.6} aria-hidden="true" />
      <span className="air-file-invitation">{isDragOver ? "Release to open" : label}</span>
      <span id={hintId} className="air-help">
        {hint}
      </span>
      <span className="air-button air-button--primary pdf-file-browse" aria-hidden="true">
        <FolderOpen size={18} strokeWidth={1.6} /> Browse files
      </span>
      {error && (
        <span id={`${hintId}-error`} className="pdf-drop-error" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}
