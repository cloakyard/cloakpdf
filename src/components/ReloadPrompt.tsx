/** PWA lifecycle; presentation is the pinned family notice. */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRegisterSW } from "virtual:pwa-register/react";
import { AirUpdateNotice, type UpdateNoticeState } from "../../docs/air/update-notice.tsx";
import { activateAppUpdate, observeAppUpdates } from "../../docs/air/pwa-updates.ts";

export function ReloadPrompt({ deferUpdate = false }: { deferUpdate?: boolean }) {
  const [registration, setRegistration] = useState<ServiceWorkerRegistration>();
  const [state, setState] = useState<UpdateNoticeState>("update");
  const [dismissed, setDismissed] = useState(false);
  const [paused, setPaused] = useState(false);
  const deferred = useRef(deferUpdate);
  const knownUpdate = useRef<ServiceWorker | null>(null);
  const attempt = useRef<AbortController | null>(null);

  useLayoutEffect(() => {
    deferred.current = deferUpdate;
  }, [deferUpdate]);
  useEffect(() => {
    if (!deferUpdate) setDismissed(false);
  }, [deferUpdate]);

  const {
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady, setOfflineReady],
  } = useRegisterSW({
    onRegisteredSW(_url, next) {
      setRegistration(next);
    },
    // Some Workbox builds announce "controlling" before "activated". Record the
    // actual controller so a different tab still needs its own explicit consent.
    onNeedReload() {
      if (navigator.serviceWorker.controller)
        knownUpdate.current = navigator.serviceWorker.controller;
      setNeedRefresh(true);
    },
  });

  useEffect(() => {
    if (!registration) return;
    const offer = () => {
      setNeedRefresh(true);
      setDismissed(false);
      if (!attempt.current) setState("update");
    };
    const stopWatching = observeAppUpdates(registration, {
      onWaiting(worker) {
        knownUpdate.current = worker;
        offer();
      },
      onControllerChange(worker) {
        knownUpdate.current = worker;
        offer();
      },
    });
    return () => {
      stopWatching();
      attempt.current?.abort();
      attempt.current = null;
    };
  }, [registration, setNeedRefresh]);

  const handleUpdate = () => {
    if (attempt.current || deferred.current) return;
    // A retry may catch the same worker between waiting and fully activated.
    // Never mistake the original active version for an accepted update.
    const worker =
      registration?.waiting ??
      (knownUpdate.current === registration?.active ? knownUpdate.current : null);
    if (!worker || !registration) {
      setState("error");
      return;
    }
    knownUpdate.current = worker;
    setState("updating");
    const pending = new AbortController();
    attempt.current = pending;
    activateAppUpdate(registration, worker, {
      signal: pending.signal,
      onActivated() {
        attempt.current = null;
        if (deferred.current) setState("update");
        else window.location.reload();
      },
      onError() {
        attempt.current = null;
        setState("error");
      },
    });
  };

  const close = useCallback(() => {
    if (attempt.current) return;
    setOfflineReady(false);
    setDismissed(needRefresh);
    setState("update");
  }, [needRefresh, setOfflineReady]);

  useEffect(() => {
    if (!offlineReady || needRefresh || paused) return;
    const id = setTimeout(close, 4000);
    return () => clearTimeout(id);
  }, [offlineReady, needRefresh, paused, close]);

  // Keep a first-install confirmation clear of the active phone tool selector.
  const show = (offlineReady && !deferUpdate) || (needRefresh && !dismissed);
  return (
    <AirUpdateNotice
      open={show}
      state={needRefresh ? state : "offline"}
      detail={
        needRefresh && deferUpdate
          ? "Save or download your work, then return home to update."
          : undefined
      }
      blocked={deferUpdate}
      onClose={close}
      onUpdate={handleUpdate}
      onPause={setPaused}
    />
  );
}
