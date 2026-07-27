(function () {
  const E = window.Eldawody;
  const D = window.EldawodyData;
  const root = document.querySelector("[data-offer-page]");
  if (!root || !E || !D) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  document.documentElement.classList.add("offer-motion-ready");

  const revealItems = [...root.querySelectorAll(".offer-reveal")];
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.08 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const countdown = root.querySelector("[data-offer-countdown]");
  let remaining = Number(countdown?.dataset.seconds || 0);
  let countdownTimer = null;

  function renderCountdown() {
    if (!countdown) return;
    const days = Math.floor(remaining / 86400);
    const hours = Math.floor((remaining % 86400) / 3600);
    const minutes = Math.floor((remaining % 3600) / 60);
    const seconds = remaining % 60;
    const set = (name, value) => {
      const node = countdown.querySelector(`[data-countdown-${name}]`);
      if (node) node.textContent = String(value).padStart(2, "0");
    };
    set("days", days);
    set("hours", hours);
    set("minutes", minutes);
    set("seconds", seconds);
  }

  if (countdown) {
    renderCountdown();
    countdownTimer = window.setInterval(() => {
      if (document.hidden || remaining <= 0) return;
      remaining -= 1;
      renderCountdown();
    }, 1000);
  }

  root.addEventListener("click", (event) => {
    const filter = event.target.closest("[data-offer-filter]");
    if (filter) {
      const category = filter.dataset.offerFilter;
      const wrappers = [...root.querySelectorAll("[data-offer-category]")];
      root.querySelectorAll("[data-offer-filter]").forEach((button) => {
        const active = button === filter;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      wrappers.forEach((wrapper) => {
        const visible = category === "all" || wrapper.dataset.offerCategory === category;
        wrapper.hidden = !visible;
        if (visible) {
          wrapper.classList.remove("is-visible");
          requestAnimationFrame(() => wrapper.classList.add("is-visible"));
        }
      });
      const visibleCount = wrappers.filter((wrapper) => !wrapper.hidden).length;
      const count = root.querySelector("[data-offer-count]");
      if (count) count.textContent = visibleCount === 1 ? "منتج واحد" : `${visibleCount} منتج`;
    }

    const copyButton = event.target.closest("[data-offer-copy]");
    if (copyButton) {
      const original = copyButton.innerHTML;
      window.setTimeout(() => {
        if (!copyButton.isConnected) return;
        copyButton.classList.add("is-copied");
        if (copyButton.classList.contains("offer-code-button")) {
          copyButton.innerHTML = `<span><small>تم نسخ الكود</small><strong>CLASSIC20</strong></span><span class="material-symbols-outlined" aria-hidden="true">check</span>`;
        } else {
          copyButton.textContent = "تم النسخ ✓";
        }
        window.setTimeout(() => {
          if (!copyButton.isConnected) return;
          copyButton.innerHTML = original;
          copyButton.classList.remove("is-copied");
        }, 1800);
      }, 40);
    }
  });

  const hero = root.querySelector("[data-offer-hero]");
  const heroImage = hero?.querySelector(".offer-hero__picture img");
  if (hero && heroImage && !reducedMotion.matches && window.matchMedia("(min-width: 900px)").matches) {
    let frame = 0;
    hero.addEventListener("pointermove", (event) => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const bounds = hero.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width - .5) * 10;
        const y = ((event.clientY - bounds.top) / bounds.height - .5) * 7;
        heroImage.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.025)`;
      });
    }, { passive: true });
    hero.addEventListener("pointerleave", () => {
      heroImage.style.transform = "";
    });
  }

  window.addEventListener("pagehide", () => {
    window.clearInterval(countdownTimer);
  }, { once: true });
})();
