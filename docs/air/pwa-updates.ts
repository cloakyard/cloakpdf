/** Watch a registered app for updates. The product owns the notice and reload consent. */
export function observeAppUpdates(
  registration: ServiceWorkerRegistration,
  callbacks: {
    onWaiting: (worker: ServiceWorker) => void;
    onControllerChange: (worker: ServiceWorker) => void;
  },
): () => void {
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let controller = navigator.serviceWorker.controller;
  let observed: ServiceWorker | null = null;
  let lastCheck = -Infinity;
  let checking = false;

  function watchInstallation() {
    const worker = registration.installing;
    if (!worker || worker === observed) return;
    observed = worker;
    const changed = () => {
      if (worker.state === "installed" && registration.active && registration.waiting === worker)
        callbacks.onWaiting(worker);
      if (worker.state === "installed" || worker.state === "redundant")
        worker.removeEventListener("statechange", changed);
    };
    worker.addEventListener("statechange", changed, options);
    changed();
  }
  function controllerChanged() {
    const previous = controller;
    controller = navigator.serviceWorker.controller;
    if (previous && controller && previous !== controller) callbacks.onControllerChange(controller);
  }
  async function check() {
    if (
      checking ||
      registration.installing ||
      !navigator.onLine ||
      document.visibilityState !== "visible" ||
      Date.now() - lastCheck < 60_000
    )
      return;
    checking = true;
    lastCheck = Date.now();
    try {
      await registration.update();
    } catch {
      // Keep the existing worker usable until the next registration check.
    } finally {
      checking = false;
    }
  }

  registration.addEventListener("updatefound", watchInstallation, options);
  navigator.serviceWorker.addEventListener("controllerchange", controllerChanged, options);
  document.addEventListener("visibilitychange", check, options);
  window.addEventListener("focus", check, options);
  const timer = window.setInterval(check, 10 * 60_000);
  if (registration.waiting) callbacks.onWaiting(registration.waiting);
  watchInstallation();
  return () => {
    listeners.abort();
    window.clearInterval(timer);
  };
}

/** Await the exact worker chosen in this tab. Aborting withdraws this attempt's consent. */
export function activateAppUpdate(
  registration: ServiceWorkerRegistration,
  worker: ServiceWorker,
  {
    signal,
    onActivated,
    onError,
  }: {
    signal: AbortSignal;
    onActivated: () => void;
    onError: () => void;
  },
): void {
  if (signal.aborted) return;
  if (registration.waiting !== worker && registration.active !== worker) {
    onError();
    return;
  }

  const timer = window.setTimeout(() => {
    finish(worker.state === "activated" && registration.active === worker ? onActivated : onError);
  }, 15_000);
  function cleanup() {
    window.clearTimeout(timer);
    signal.removeEventListener("abort", cleanup);
    worker.removeEventListener("statechange", changed);
  }
  function finish(callback: () => void) {
    cleanup();
    callback();
  }
  function changed() {
    if (worker.state === "redundant") finish(onError);
    else if (worker.state === "activated")
      finish(registration.active === worker ? onActivated : onError);
  }
  worker.addEventListener("statechange", changed);
  signal.addEventListener("abort", cleanup, { once: true });
  try {
    if (worker.state === "installed") worker.postMessage({ type: "SKIP_WAITING" });
  } catch {
    finish(onError);
    return;
  }
  changed();
}
