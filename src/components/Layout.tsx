import { closeNavigationMenu, prepareSectionScroll } from "../../docs/air/motion.mjs";
import { ProductMark } from "./ProductMark.tsx";
/** Air shell shared by the entry, reading and standalone routes. */
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useRef, type ReactNode } from "react";

import { PublicFooter } from "./PublicFooter.tsx";
export function Layout({
  children,
  view,
  onToolHome,
}: {
  children: ReactNode;
  onToolHome?: () => void;
  view: "home" | "tool" | "privacy";
}) {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const links = (
    <>
      {view === "privacy" && <a href={import.meta.env.BASE_URL}>Home</a>}
      {view === "home" && (
        <>
          <a href="#workbench">Editor</a>
          <a href="#toolkit">Tools</a>
        </>
      )}
      <a
        href="https://github.com/cloakyard/cloakpdf"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View CloakPDF source on GitHub"
      >
        Source <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </>
  );
  return (
    <div
      className="pdf-site air-safe-frame"
      onClick={view === "home" ? (event) => prepareSectionScroll(event.nativeEvent) : undefined}
    >
      <a href="#main" className="air-button air-button--primary air-page-skip">
        Skip to main content
      </a>
      <div className="pdf-header-shell">
        <header className="air-page-width air-page-header pdf-header">
          <a
            href={import.meta.env.BASE_URL}
            onClick={(event) => {
              if (
                onToolHome &&
                event.button === 0 &&
                !event.metaKey &&
                !event.ctrlKey &&
                !event.shiftKey &&
                !event.altKey
              ) {
                event.preventDefault();
                onToolHome();
              }
            }}
            aria-label="CloakPDF home"
            className="air-page-brand pdf-brand"
          >
            <ProductMark />
            <span translate="no">CloakPDF</span>
          </a>
          <nav className="air-page-nav pdf-desktop-nav" aria-label="Primary navigation">
            {links}
          </nav>
          <details
            className="pdf-mobile-nav"
            ref={disclosure}
            onKeyDown={(event) => {
              if (event.key === "Escape" && disclosure.current?.open) {
                disclosure.current.open = false;
                disclosure.current.querySelector("summary")?.focus();
                event.preventDefault();
              }
            }}
          >
            <summary className="air-button air-button--quiet">
              Menu <ChevronDown size={16} aria-hidden="true" />
            </summary>
            <nav
              className="air-page-nav"
              aria-label="Primary navigation"
              onClick={(event) => {
                const anchor = (event.target as Element).closest("a");
                if (!anchor || !disclosure.current) return;
                closeNavigationMenu(disclosure.current, anchor);
                const href = anchor.getAttribute("href");
                if (href?.startsWith("#"))
                  document.getElementById(href.slice(1))?.focus({ preventScroll: true });
              }}
            >
              {links}
            </nav>
          </details>
        </header>
      </div>
      <main
        id="main"
        tabIndex={-1}
        className={view === "home" ? "pdf-main" : "air-page-width pdf-main"}
      >
        {children}
      </main>
      <PublicFooter privacy={view === "privacy"} />
    </div>
  );
}
