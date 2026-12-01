export function ProductMark() {
  return (
    <picture>
      <source
        media="(prefers-color-scheme: dark)"
        srcSet={`${import.meta.env.BASE_URL}cloakpdf-mark-dark.svg`}
      />
      <img
        className="air-page-mark"
        src={`${import.meta.env.BASE_URL}cloakpdf-mark-light.svg`}
        width="36"
        height="36"
        alt=""
      />
    </picture>
  );
}
