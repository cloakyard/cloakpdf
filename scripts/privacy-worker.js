// Preserve the original privacy permalink on an otherwise static asset host.
export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (
      url.searchParams.get("view") === "privacy" &&
      (url.pathname === "/" || url.pathname === "/index.html")
    ) {
      url.pathname = "/privacy/";
      url.searchParams.delete("view");
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  },
};
