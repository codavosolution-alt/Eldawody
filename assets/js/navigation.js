(function () {
  const prefetched = new Set();
  const maxViewportPrefetches = 2;
  const navigationLockKey = "eldawody-navigation-lock";
  let viewportPrefetches = 0;
  let navigationPending = false;
  let pendingTimer = 0;

  function resolveCandidate(node) {
    if (!node) return null;
    const anchor = node.closest?.("a[href]");
    if (anchor) return { node: anchor, href: anchor.href, anchor };
    const trigger = node.closest?.("[data-go]");
    if (trigger?.dataset.go) {
      return { node: trigger, href: new URL(trigger.dataset.go, location.href).href, anchor: null };
    }
    return null;
  }

  function isInternalDocument(candidate) {
    if (!candidate?.href) return false;
    let url;

    try {
      url = new URL(candidate.href, location.href);
    } catch {
      return false;
    }

    if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return false;
    if (candidate.anchor?.hasAttribute("download")) return false;
    if (candidate.anchor?.target && candidate.anchor.target.toLowerCase() !== "_self") return false;
    if (url.hash && url.pathname === location.pathname && url.search === location.search) return false;

    return url;
  }

  function prefetch(node) {
    const candidate = resolveCandidate(node);
    const url = isInternalDocument(candidate);
    if (!url) return;

    url.hash = "";
    const key = url.href;
    const current = new URL(location.href);
    current.hash = "";
    if (key === current.href || prefetched.has(key)) return;

    const link = document.createElement("link");
    link.rel = "prefetch";
    link.as = "document";
    link.href = key;
    link.dataset.eldawodyPrefetch = "";
    document.head.append(link);
    prefetched.add(key);
  }

  function hasModifiedIntent(event) {
    return event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  }

  function clearPending() {
    navigationPending = false;
    document.documentElement.classList.remove("navigation-pending");
    document.querySelectorAll("[data-navigation-pending]").forEach((node) => {
      node.removeAttribute("data-navigation-pending");
      node.removeAttribute("aria-disabled");
    });
    try {
      sessionStorage.removeItem(navigationLockKey);
    } catch {
      // Session storage may be unavailable in privacy-restricted contexts.
    }
  }

  function lockNavigation(duration = 650) {
    const until = Date.now() + duration;
    navigationPending = true;
    document.documentElement.classList.add("navigation-pending");
    window.clearTimeout(pendingTimer);
    pendingTimer = window.setTimeout(clearPending, duration);

    try {
      sessionStorage.setItem(navigationLockKey, String(until));
    } catch {
      // The in-memory lock still prevents repeated clicks in this document.
    }
  }

  function restoreNavigationLock() {
    let until = 0;
    try {
      until = Number(sessionStorage.getItem(navigationLockKey)) || 0;
    } catch {
      until = 0;
    }

    const remaining = until - Date.now();
    if (remaining > 0) lockNavigation(remaining);
    else clearPending();
  }

  document.addEventListener("pointerover", (event) => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    prefetch(event.target);
  }, { passive: true });

  document.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch") return;
    prefetch(event.target);
  }, { passive: true });

  document.addEventListener("focusin", (event) => {
    prefetch(event.target);
  });

  document.addEventListener("click", (event) => {
    const candidate = resolveCandidate(event.target);
    const url = isInternalDocument(candidate);
    if (!url || hasModifiedIntent(event)) return;

    if (navigationPending) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }

    event.preventDefault();
    if (!candidate.anchor) event.stopImmediatePropagation();
    lockNavigation();
    candidate.node.dataset.navigationPending = "";
    candidate.node.setAttribute("aria-disabled", "true");
    window.setTimeout(() => {
      window.location.assign(url.href);
    }, 110);
  }, true);

  window.addEventListener("pageshow", restoreNavigationLock);

  function observeViewportCandidates() {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || viewportPrefetches >= maxViewportPrefetches) return;
        prefetch(entry.target);
        viewportPrefetches += 1;
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "180px 0px" });

    document.querySelectorAll("[data-prefetch='viewport']").forEach((node) => observer.observe(node));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", observeViewportCandidates, { once: true });
  } else {
    observeViewportCandidates();
  }
})();
