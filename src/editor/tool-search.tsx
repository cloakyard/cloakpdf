import { Image, Link2, Table2 } from "lucide-react";
import { useCallback } from "react";
import { useActiveTool, useEditorActions } from "./EditorContext.tsx";
import { type EditorTool, type EditorToolId, findEditorTool } from "./tools.ts";

interface ToolAction extends Pick<EditorTool, "id" | "name" | "description" | "icon"> {
  toolId: EditorToolId;
  aliases: string[];
  settings: Record<string, unknown>;
}

export const TOOL_ACTIONS: ToolAction[] = [
  {
    id: "capture-table",
    name: "Capture a table",
    description: "Select text",
    icon: Table2,
    toolId: "select-text",
    aliases: ["copy table", "copy a table", "extract table", "table to spreadsheet"],
    settings: { captureMode: "table" },
  },
  {
    id: "copy-figure",
    name: "Copy a figure",
    description: "Select text",
    icon: Image,
    toolId: "select-text",
    aliases: ["copy image", "capture chart", "capture figure", "save png", "copy diagram"],
    settings: { captureMode: "figure" },
  },
  {
    id: "link-to-detail",
    name: "Link to a detail",
    description: "Annotate",
    icon: Link2,
    toolId: "annotate-pdf",
    aliases: ["add link", "link to detail", "link to page", "create internal link"],
    settings: {
      mode: "link",
      selectedId: undefined,
      linkPreview: undefined,
      linkPlacement: undefined,
    },
  },
];

export type ToolEntry = EditorTool | ToolAction;

export function useOpenToolEntry() {
  const activeTool = useActiveTool();
  const { setActiveTool, patchToolState, setViewMode } = useEditorActions();
  return useCallback(
    (entry: ToolEntry) => {
      const tool = "toolId" in entry ? findEditorTool(entry.toolId) : entry;
      if (!tool) return;
      // Re-entering a sub-action must keep the current tool's Cancel checkpoint.
      if (activeTool !== tool.id) setActiveTool(tool.id);
      if (tool.mode !== "either") setViewMode(tool.mode);
      if ("settings" in entry) patchToolState(tool.id, entry.settings);
    },
    [activeTool, setActiveTool, patchToolState, setViewMode],
  );
}

export function searchTokens(query: string) {
  return [...new Set(query.trim().toLowerCase().split(/\s+/).filter(Boolean))];
}

/** A literal action name or alias wins over mentions in another tool's description. */
export function searchScore(
  name: string,
  description: string,
  query: string,
  tokens: string[],
  aliases: string[] = [],
): number {
  const label = name.toLowerCase();
  if (label === query || aliases.includes(query)) return 1000;
  const terms = [label, ...aliases];
  const detail = description.toLowerCase();
  if (
    !tokens.every((token) => terms.some((term) => term.includes(token)) || detail.includes(token))
  )
    return 0;
  let score = terms.some((term) => term.startsWith(query)) ? 400 : 0;
  for (const token of tokens) {
    score += terms.some((term) => term.includes(token)) ? 50 : 1;
  }
  return score;
}

export function ToolSearchMatch({ text, query }: { text: string; query: string }) {
  const words = searchTokens(query);
  // In phrases like “copy a table”, single-letter articles would mark unrelated letters.
  const tokens = words
    .filter((word) => words.length === 1 || word.length > 1)
    .sort((a, b) => b.length - a.length);
  if (tokens.length === 0) return text;
  const escaped = tokens.map((token) => token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})`, "gi"));
  const needles = new Set(tokens.map((token) => token.toLocaleLowerCase()));
  return parts.map((part, index) =>
    needles.has(part.toLocaleLowerCase()) ? (
      <mark key={`${part}-${index}`} className="pdf-command-match">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}
