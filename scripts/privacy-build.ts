// Render the product's real React reading shell into the static privacy document.
import react from "@vitejs/plugin-react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer, type Plugin, type ViteDevServer } from "vite";
import type { IncomingMessage, ServerResponse } from "node:http";

export function privacyPage(): Plugin {
  let base = "/";
  let define: Record<string, unknown> = {};
  // Static hosts use the same mapping for the published query-string permalink.
  function route(req: IncomingMessage, _res: ServerResponse, next: () => void) {
    const url = new URL(req.url ?? "/", "http://localhost");
    if (
      [base, base + "index.html"].includes(url.pathname) &&
      url.searchParams.get("view") === "privacy"
    ) {
      req.url = base + "privacy/index.html" + url.search;
    }
    next();
  }
  async function insertPolicy(html: string, server: ViteDevServer) {
    const { PrivacyDocument } = await server.ssrLoadModule("/src/privacy-document.tsx");
    const content = renderToStaticMarkup(createElement(PrivacyDocument));
    return html.replace("<!--air-privacy-document-->", () => content);
  }
  return {
    name: "air-static-privacy",
    configResolved(config) {
      base = config.base;
      define = config.define ?? {};
    },
    configureServer(server) {
      server.middlewares.use(route);
    },
    configurePreviewServer(server) {
      server.middlewares.use(route);
    },
    transformIndexHtml: {
      order: "pre",
      async handler(html, context) {
        if (!html.includes("<!--air-privacy-document-->")) return;
        if (context.server) return insertPolicy(html, context.server);
        const server = await createServer({
          configFile: false,
          base,
          define,
          plugins: [react()],
          cacheDir: "node_modules/.vite-air-privacy",
          optimizeDeps: { noDiscovery: true, include: [] },
          server: { middlewareMode: true, hmr: false, watch: null },
          appType: "custom",
        });
        try {
          return await insertPolicy(html, server);
        } finally {
          await server.close();
        }
      },
    },
  };
}
