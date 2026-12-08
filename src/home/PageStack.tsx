import { useLayoutEffect, useRef } from "react";
import { mountComposer } from "../../docs/air/composer.mjs";

export function PageStack() {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (root.current) return mountComposer(root.current, 44, 1450);
  }, []);

  return (
    <div ref={root} className="pdf-page-stack air-artwork air-composer">
      <picture>
        <source
          media="(prefers-color-scheme: dark)"
          srcSet={`${import.meta.env.BASE_URL}composer/cloakpdf-opening-dark.webp`}
        />
        <img
          src={`${import.meta.env.BASE_URL}composer/cloakpdf-opening-light.webp`}
          alt=""
          width="1200"
          height="900"
          fetchPriority="high"
        />
      </picture>
      <button
        className="air-artwork-replay"
        type="button"
        aria-label="Replay CloakPDF animation"
        hidden
      />
    </div>
  );
}
