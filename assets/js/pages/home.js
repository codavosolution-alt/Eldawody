(function () {
  const E = window.Eldawody;
  const D = window.EldawodyData;
  const root = document.querySelector("[data-home-page]");
  if (!root || !E || !D) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const timers = new Set();
  const later = (callback, delay) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      callback();
    }, delay);
    timers.add(id);
    return id;
  };
  const clearLater = (id) => {
    window.clearTimeout(id);
    timers.delete(id);
  };

  root.dataset.autoplayReady = "true";
  root.dataset.autoplayState = "running";

  document.documentElement.classList.add("home-motion-ready");

  let revealObserver = null;

  function prepareRevealItems(scope = root) {
    const candidates = [
      ...scope.querySelectorAll(".home-reveal"),
      ...scope.querySelectorAll([
        ".home-quick-nav__track",
        ".home-runway > .product-card",
        ".home-carousel-progress",
        ".home-occasion__products > .product-card",
        ".home-occasion__link",
        ".home-scroll-cue"
      ].join(","))
    ];
    const uniqueItems = [...new Set(candidates)];

    uniqueItems.forEach((item) => {
      item.classList.add("home-reveal");
      if (!item.dataset.homeReveal) {
        if (item.matches(".home-runway > .product-card")) {
          item.dataset.homeReveal = "runway";
        } else if (item.matches(".home-section__heading, .home-hero__copy > h1, .home-hero__copy > p, .eyebrow")) {
          item.dataset.homeReveal = "heading";
        } else if (item.matches(".home-spotlight__visual, .home-occasion__editorial, .home-size-finder__visual")) {
          item.dataset.homeReveal = "media";
        } else if (item.matches(".product-card, .home-bento__card, .home-benefit, .home-review, .home-branch, .home-spotlight__step")) {
          item.dataset.homeReveal = "card";
        } else {
          item.dataset.homeReveal = "soft";
        }
      }
    });

    const groups = new Map();
    uniqueItems.forEach((item) => {
      if (!groups.has(item.parentElement)) groups.set(item.parentElement, []);
      groups.get(item.parentElement).push(item);
    });
    groups.forEach((items) => {
      items.forEach((item, index) => {
        if (!item.style.getPropertyValue("--reveal-index")) {
          item.style.setProperty("--reveal-index", String(Math.min(index, 5)));
        }
      });
    });

    return uniqueItems.filter((item) => item.dataset.revealBound !== "true");
  }

  function observeRevealItems(items) {
    items.forEach((item) => {
      item.dataset.revealBound = "true";
      if (!revealObserver) {
        item.classList.add("is-visible");
      } else if (item.dataset.homeReveal === "runway") {
        return;
      } else {
        revealObserver.observe(item);
      }
    });
  }

  function initReveal() {
    const footer = document.querySelector(".site-footer");
    if (footer) {
      footer.classList.add("home-reveal");
      footer.dataset.homeReveal = "soft";
    }

    if (!("IntersectionObserver" in window)) {
      observeRevealItems(prepareRevealItems(root));
      if (footer) observeRevealItems([footer]);
      return;
    }
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        if (entry.target.matches("[data-home-runway]")) {
          entry.target.querySelectorAll(":scope > .home-reveal").forEach((card) => {
            card.classList.add("is-visible");
          });
          revealObserver.unobserve(entry.target);
          return;
        }
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.1 });
    observeRevealItems(prepareRevealItems(root));
    const runway = root.querySelector("[data-home-runway]");
    if (runway) {
      const observeRunway = () => later(() => revealObserver?.observe(runway), 120);
      if (document.readyState === "complete") observeRunway();
      else window.addEventListener("load", observeRunway, { once: true });
    }
    if (footer) observeRevealItems([footer]);
  }

  function initAnnouncement() {
    const announcement = document.querySelector("[data-announcement-rotator]");
    const items = [...(announcement?.querySelectorAll("[data-announcement-item]") || [])];
    if (!announcement || announcement.dataset.rotatorReady === "true" || items.length < 2 || reducedMotion.matches || getComputedStyle(announcement).display === "none") return;
    announcement.dataset.rotatorReady = "true";
    let index = 0;
    let timer = null;
    let paused = false;
    const schedule = () => {
      window.clearTimeout(timer);
      if (paused || document.hidden) return;
      timer = window.setTimeout(showNext, 4600);
    };
    const showNext = () => {
      const current = items[index];
      current.classList.add("is-leaving");
      later(() => {
        current.hidden = true;
        current.classList.remove("is-leaving");
        index = (index + 1) % items.length;
        items[index].hidden = false;
        schedule();
      }, 240);
    };
    const pause = () => {
      paused = true;
      window.clearTimeout(timer);
    };
    const resume = () => {
      paused = false;
      schedule();
    };
    announcement.addEventListener("pointerenter", pause);
    announcement.addEventListener("pointerleave", resume);
    announcement.addEventListener("focusin", pause);
    announcement.addEventListener("focusout", resume);
    document.addEventListener("visibilitychange", schedule);
    schedule();
  }

  function initHero() {
    const hero = root.querySelector("[data-home-hero]");
    const media = root.querySelector("[data-home-hero-media]");
    const image = root.querySelector("[data-home-hero-image]");
    const source = root.querySelector("[data-home-hero-source]");
    const title = root.querySelector("[data-home-hero-title]");
    const copy = root.querySelector("[data-home-hero-copy]");
    const link = root.querySelector("[data-home-hero-link]");
    const buttons = [...root.querySelectorAll("[data-home-hero-style]")];
    if (!hero || !media || !image || !source || !buttons.length) return;

    let activeIndex = 0;
    const rotationDelay = 4800;
    const interactionPause = 7200;
    let pausedUntil = 0;
    let focusPaused = false;
    let lastPointerInteraction = 0;
    let heroVisible = true;
    let rotationTimer = null;
    let switching = false;

    const scheduleRotation = (delay = rotationDelay) => {
      clearLater(rotationTimer);
      if (document.hidden || !heroVisible || focusPaused) return;
      const remainingPause = pausedUntil - Date.now();
      rotationTimer = later(() => selectStyle((activeIndex + 1) % buttons.length, false), Math.max(delay, remainingPause));
    };

    const selectStyle = (nextIndex, fromUser = true) => {
      const button = buttons[nextIndex];
      if (!button || switching || nextIndex === activeIndex && fromUser) return;
      if (fromUser) {
        pausedUntil = Date.now() + interactionPause;
        clearLater(rotationTimer);
      }
      switching = true;
      activeIndex = nextIndex;
      buttons.forEach((item, index) => item.setAttribute("aria-selected", String(index === nextIndex)));
      root.style.setProperty("--home-accent", button.dataset.accent);
      media.classList.add("is-changing");
      later(() => {
        source.srcset = button.dataset.srcset;
        image.src = button.dataset.image;
        image.alt = button.dataset.alt;
        title.textContent = button.dataset.title;
        copy.textContent = button.dataset.copy;
        link.href = button.dataset.link;
        const finish = () => {
          media.classList.remove("is-changing");
          switching = false;
          scheduleRotation();
        };
        if (image.decode) image.decode().then(finish).catch(finish);
        else finish();
      }, 180);
    };

    buttons.forEach((button, index) => {
      button.addEventListener("click", () => selectStyle(index, true));
      button.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : (index + (event.key === "ArrowLeft" ? 1 : -1) + buttons.length) % buttons.length;
        buttons[nextIndex].focus();
        selectStyle(nextIndex, true);
      });
    });

    const switcher = root.querySelector(".home-style-switcher");
    switcher?.addEventListener("pointerdown", () => {
      lastPointerInteraction = Date.now();
    }, { passive: true });
    switcher?.addEventListener("focusin", () => {
      if (Date.now() - lastPointerInteraction < 800) return;
      focusPaused = true;
      clearLater(rotationTimer);
    });
    switcher?.addEventListener("focusout", (event) => {
      if (switcher.contains(event.relatedTarget)) return;
      focusPaused = false;
      scheduleRotation();
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        heroVisible = entry.isIntersecting;
        scheduleRotation();
      }, { threshold: 0.15 }).observe(hero);
    }
    document.addEventListener("visibilitychange", scheduleRotation);
    scheduleRotation();

    if (!reducedMotion.matches && window.matchMedia("(min-width: 900px)").matches) {
      let frame = 0;
      hero.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        window.cancelAnimationFrame(frame);
        frame = window.requestAnimationFrame(() => {
          const bounds = hero.getBoundingClientRect();
          const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 14;
          const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 10;
          media.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.015)`;
        });
      }, { passive: true });
      hero.addEventListener("pointerleave", () => {
        media.style.transform = "";
      });
    }
  }

  function initScrollable(track, previous, next, progress, options = {}) {
    if (!track) return;
    const step = () => Math.max(280, track.clientWidth * 0.72);
    const scroll = (direction) => track.scrollBy({ left: direction * step(), behavior: options.auto ? "smooth" : reducedMotion.matches ? "auto" : "smooth" });
    const autoDelay = options.interval || 4200;
    const interactionPause = options.interactionPause || 8500;
    let autoTimer = null;
    let autoDirection = -1;
    let autoVisible = true;
    let autoPaused = false;
    let autoPausedUntil = 0;
    let lastTrackPointerInteraction = 0;

    const scheduleAuto = (delay = autoDelay) => {
      clearLater(autoTimer);
      if (!options.auto || document.hidden || !autoVisible || autoPaused) return;
      const remainingPause = autoPausedUntil - Date.now();
      autoTimer = later(() => {
        const max = Math.max(0, track.scrollWidth - track.clientWidth);
        const position = Math.abs(track.scrollLeft);
        if (position >= max - 12) autoDirection = 1;
        if (position <= 12) autoDirection = -1;
        scroll(autoDirection);
        scheduleAuto();
      }, Math.max(delay, remainingPause));
    };
    const pauseAfterInteraction = () => {
      autoPausedUntil = Date.now() + interactionPause;
      scheduleAuto();
    };

    previous?.addEventListener("click", () => {
      scroll(1);
      pauseAfterInteraction();
    });
    next?.addEventListener("click", () => {
      scroll(-1);
      pauseAfterInteraction();
    });
    track.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        scroll(-1);
        pauseAfterInteraction();
      }
      if (event.key === "ArrowRight") {
        scroll(1);
        pauseAfterInteraction();
      }
    });

    const updateProgress = () => {
      if (!progress) return;
      const max = Math.max(1, track.scrollWidth - track.clientWidth);
      progress.style.width = `${Math.max(18, Math.min(100, 18 + Math.abs(track.scrollLeft) / max * 82))}%`;
    };
    track.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    let startX = 0;
    let startScroll = 0;
    let dragging = false;
    track.addEventListener("pointerdown", (event) => {
      lastTrackPointerInteraction = Date.now();
      pauseAfterInteraction();
      if (event.pointerType === "touch" || event.target.closest("button, a, input, select")) return;
      dragging = true;
      autoPaused = true;
      clearLater(autoTimer);
      startX = event.clientX;
      startScroll = track.scrollLeft;
      track.classList.add("is-dragging");
      track.setPointerCapture(event.pointerId);
    });
    track.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      track.scrollLeft = startScroll - (event.clientX - startX);
    });
    const stopDrag = (event) => {
      if (!dragging) return;
      dragging = false;
      autoPaused = false;
      track.classList.remove("is-dragging");
      if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
      pauseAfterInteraction();
    };
    track.addEventListener("pointerup", stopDrag);
    track.addEventListener("pointercancel", stopDrag);

    if (options.auto) {
      track.addEventListener("focusin", () => {
        if (Date.now() - lastTrackPointerInteraction < 800) return;
        autoPaused = true;
        clearLater(autoTimer);
      });
      track.addEventListener("focusout", (event) => {
        if (track.contains(event.relatedTarget)) return;
        autoPaused = false;
        scheduleAuto();
      });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(([entry]) => {
          autoVisible = entry.isIntersecting;
          scheduleAuto();
        }, { threshold: 0.22 }).observe(track);
      }
      document.addEventListener("visibilitychange", scheduleAuto);
      scheduleAuto();
    }
  }

  function initSpotlight() {
    const image = root.querySelector("[data-spotlight-image]");
    const steps = [...root.querySelectorAll("[data-spotlight-step]")];
    if (!image || !steps.length || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const step = visible.target;
      const nextImage = step.dataset.image;
      steps.forEach((item) => item.classList.toggle("is-active", item === step));
      const label = root.querySelector(".home-spotlight__index");
      if (label) label.textContent = `0${Number(step.dataset.spotlightStep) + 1} — 03`;
      if (image.src.endsWith(nextImage.split("/").pop())) return;
      image.classList.add("is-changing");
      later(() => {
        image.src = nextImage;
        image.decode?.().catch(() => {});
        image.classList.remove("is-changing");
      }, reducedMotion.matches ? 0 : 180);
    }, { rootMargin: "-28% 0px -36% 0px", threshold: [0.1, 0.5, 0.8] });
    steps.forEach((step) => observer.observe(step));
  }

  function selectOccasion(button) {
    const buttons = [...root.querySelectorAll("[data-occasion]")];
    const container = root.querySelector("[data-occasion-products]");
    const link = root.querySelector("[data-occasion-link]");
    if (!container || !button) return;
    buttons.forEach((item) => item.setAttribute("aria-selected", String(item === button)));
    container.classList.add("is-changing");
    const ids = button.dataset.products.split(",");
    later(() => {
      const products = ids.map((id) => D.products.find((product) => product.id === id)).filter(Boolean);
      container.innerHTML = products.map(E.productCard).join("");
      observeRevealItems(prepareRevealItems(container));
      link.href = E.url(`pages/products.html?category=${encodeURIComponent(button.dataset.category)}`);
      container.classList.remove("is-changing");
    }, reducedMotion.matches ? 0 : 180);
  }

  function initMegaMenu() {
    const mega = document.querySelector("[data-mega-nav]");
    const trigger = mega?.querySelector("[data-mega-trigger]");
    if (!mega || !trigger) return;
    const setOpen = (open) => {
      mega.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open));
    };
    mega.addEventListener("pointerenter", () => setOpen(true));
    mega.addEventListener("pointerleave", () => setOpen(false));
    mega.addEventListener("focusin", () => setOpen(true));
    mega.addEventListener("focusout", (event) => {
      if (!mega.contains(event.relatedTarget)) setOpen(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mega.classList.contains("is-open")) {
        setOpen(false);
        trigger.focus();
      }
    });
  }

  function initHeroChatClearance() {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const sync = () => {
      document.body.classList.toggle("home-hero-chat-clearance", mediaQuery.matches && window.scrollY < 140);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    mediaQuery.addEventListener?.("change", sync);
  }

  root.addEventListener("click", (event) => {
    const occasion = event.target.closest("[data-occasion]");
    if (occasion) selectOccasion(occasion);

    const branch = event.target.closest("[data-preferred-branch]");
    if (branch) {
      root.querySelectorAll("[data-preferred-branch]").forEach((button) => {
        const selected = button === branch;
        button.setAttribute("aria-pressed", String(selected));
        button.textContent = selected ? "الفرع المفضل ✓" : "اختيار كفرع مفضل";
      });
      E.showToast("تم اختيار الفرع المفضل لهذه الجلسة.");
    }

    const quickLink = event.target.closest(".home-quick-nav a");
    if (quickLink) {
      root.querySelectorAll(".home-quick-nav a").forEach((link) => link.classList.toggle("is-active", link === quickLink));
    }

    if (event.target.closest("[data-home-back-top]")) {
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
    }
  });

  const newsletter = root.querySelector("[data-home-newsletter]");
  newsletter?.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = newsletter.elements.email;
    const message = newsletter.querySelector("[data-newsletter-message]");
    if (!input.checkValidity()) {
      message.textContent = "اكتب بريدًا إلكترونيًا صحيحًا مثل name@example.com.";
      message.style.color = "#ffb4ab";
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }
    input.removeAttribute("aria-invalid");
    newsletter.classList.add("is-success");
    newsletter.querySelector("button").disabled = true;
    message.textContent = "تم تسجيل البريد في واجهة العرض بنجاح. الربط الفعلي يحتاج Backend.";
  });

  const backTop = root.querySelector("[data-home-back-top]");
  window.addEventListener("scroll", () => backTop?.classList.toggle("is-visible", window.scrollY > 900), { passive: true });

  initReveal();
  initAnnouncement();
  initHero();
  initHeroChatClearance();
  initMegaMenu();
  initSpotlight();
  initScrollable(root.querySelector("[data-home-runway]"), root.querySelector("[data-runway-prev]"), root.querySelector("[data-runway-next]"), root.querySelector("[data-runway-progress]"), { auto: true, interval: 4200, interactionPause: 7000 });
  initScrollable(root.querySelector("[data-home-reviews]"), root.querySelector("[data-review-prev]"), root.querySelector("[data-review-next]"));

  window.addEventListener("pagehide", () => {
    timers.forEach((id) => window.clearTimeout(id));
    timers.clear();
  }, { once: true });
})();
