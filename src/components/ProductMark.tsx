export function ProductMark() {
  return (
    <picture>
      <source
        media="(prefers-color-scheme: dark)"
        srcSet={`${import.meta.env.BASE_URL}composer/cloakpdf-dark.webp`}
      />
      <img
        className="air-page-mark"
        src={`${import.meta.env.BASE_URL}composer/cloakpdf-light.webp`}
        width="36"
        height="36"
        alt=""
      />
    </picture>
  );
}
