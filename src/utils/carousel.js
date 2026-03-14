function getPerView(breakpoints = {}) {
  const width = window.innerWidth;
  const sorted = Object.keys(breakpoints)
    .map(Number)
    .sort((a, b) => a - b);
  let matched = 1;
  sorted.forEach((bp) => {
    if (width >= bp) matched = breakpoints[bp];
  });
  return matched;
}

export function initCarousel(root, options = {}) {
  const mode = options.mode || "track";
  if (mode === "fade") {
    return initFadeCarousel(root, options);
  }
  return initTrackCarousel(root, options);
}

function initFadeCarousel(root, options) {
  const slides = Array.from(root.querySelectorAll("[data-slide]"));
  const prev = root.querySelector("[data-prev]");
  const next = root.querySelector("[data-next]");
  const dotsWrap = root.querySelector("[data-dots]");
  const progress = root.querySelector("[data-progress]");
  const autoplayMs = options.autoplayMs || 6000;
  let index = 0;
  let timer = null;
  let startX = 0;
  let dragDelta = 0;
  let dragging = false;
  let paused = false;
  const dotClass =
    options.dotClass ||
    "h-2.5 w-2.5 rounded-full border border-stroke bg-surface-850 data-[active=true]:border-accent-gold data-[active=true]:bg-accent-gold";

  function paint() {
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === index;
      slide.classList.toggle("opacity-100", active);
      slide.classList.toggle("translate-y-0", active);
      slide.classList.toggle("pointer-events-auto", active);
      slide.classList.toggle("opacity-0", !active);
      slide.classList.toggle("translate-y-1", !active);
      slide.classList.toggle("pointer-events-none", !active);
      const layer = slide.querySelector("[data-parallax]");
      if (layer) {
        layer.style.transform = active ? "translate3d(0,0,0) scale(1.03)" : "translate3d(0,8px,0) scale(1.06)";
      }
    });
    if (dotsWrap) {
      Array.from(dotsWrap.children).forEach((dot, dotIndex) => {
        dot.dataset.active = dotIndex === index ? "true" : "false";
      });
    }
    if (progress) {
      progress.style.transition = "none";
      progress.style.width = "0%";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          progress.style.transition = `width ${autoplayMs}ms linear`;
          progress.style.width = "100%";
        });
      });
    }
  }

  function goTo(target) {
    index = (target + slides.length) % slides.length;
    paint();
  }

  function nextSlide() {
    goTo(index + 1);
  }

  function stopAutoplay() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
    if (progress) {
      const computed = window.getComputedStyle(progress).width;
      progress.style.transition = "none";
      progress.style.width = computed;
    }
  }

  function startAutoplay() {
    if (!options.autoplayMs || paused) return;
    stopAutoplay();
    if (progress) {
      progress.style.transition = `width ${autoplayMs}ms linear`;
      progress.style.width = "100%";
    }
    timer = window.setInterval(nextSlide, autoplayMs);
  }

  function setPaused(value) {
    paused = value;
    if (paused) stopAutoplay();
    else startAutoplay();
  }

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = "";
    slides.forEach((_, dotIndex) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = dotClass;
      dot.dataset.active = dotIndex === index ? "true" : "false";
      dot.setAttribute("aria-label", `Slayt ${dotIndex + 1}`);
      dot.addEventListener("click", () => {
        goTo(dotIndex);
        startAutoplay();
      });
      dotsWrap.append(dot);
    });
  }

  root.style.touchAction = "pan-y";
  if (!root.hasAttribute("tabindex")) {
    root.tabIndex = 0;
  }
  slides.forEach((slide) => {
    slide.classList.add("absolute", "inset-0", "transition-all", "duration-200", "ease-out");
  });

  buildDots();
  paint();
  startAutoplay();

  prev?.addEventListener("click", () => {
    goTo(index - 1);
    startAutoplay();
  });
  next?.addEventListener("click", () => {
    goTo(index + 1);
    startAutoplay();
  });
  root.addEventListener("mouseenter", () => setPaused(true));
  root.addEventListener("mouseleave", () => setPaused(false));
  root.addEventListener("focusin", () => setPaused(true));
  root.addEventListener("focusout", () => setPaused(false));
  root.addEventListener("pointerdown", (event) => {
    dragging = true;
    startX = event.clientX;
    dragDelta = 0;
    setPaused(true);
  });
  root.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    dragDelta = event.clientX - startX;
  });
  root.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    if (dragDelta > 50) goTo(index - 1);
    else if (dragDelta < -50) goTo(index + 1);
    setPaused(false);
  });
  root.addEventListener("pointerleave", () => {
    dragging = false;
    setPaused(false);
  });
  root.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
      startAutoplay();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
      startAutoplay();
    }
  });

  return {
    destroy() {
      stopAutoplay();
    },
  };
}

function initTrackCarousel(root, options) {
  const track = root.querySelector("[data-carousel-track]");
  const slides = Array.from(root.querySelectorAll("[data-slide]"));
  const prev = root.querySelector("[data-prev]");
  const next = root.querySelector("[data-next]");
  const dotsWrap = root.querySelector("[data-dots]");
  const breakpoints = options.breakpoints || { 0: 1 };
  const gap = options.gap || 16;
  const dotClass =
    options.dotClass ||
    "h-2.5 w-2.5 rounded-full bg-surface-850 border border-stroke data-[active=true]:bg-accent-gold data-[active=true]:border-accent-gold transition";
  let perView = getPerView(breakpoints);
  let index = 0;
  let startX = 0;
  let dragDelta = 0;
  let isDragging = false;

  function maxIndex() {
    return Math.max(0, slides.length - perView);
  }

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = "";
    const total = maxIndex() + 1;
    for (let i = 0; i < total; i += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = dotClass;
      dot.dataset.active = i === index ? "true" : "false";
      dot.setAttribute("aria-label", `Slayt ${i + 1}`);
      dot.addEventListener("click", () => goTo(i));
      dotsWrap.append(dot);
    }
  }

  function paint() {
    const widthPercent = 100 / perView;
    slides.forEach((slide) => {
      slide.style.flex = `0 0 calc(${widthPercent}% - ${(gap * (perView - 1)) / perView}px)`;
      slide.classList.add("transition-all", "duration-200", "ease-out");
    });
    track.style.transform = `translateX(calc(${index * -100}% / ${perView} - ${index * gap}px))`;
    if (dotsWrap) {
      Array.from(dotsWrap.children).forEach((dot, dotIndex) => {
        dot.dataset.active = dotIndex === index ? "true" : "false";
      });
    }
    if (prev) prev.disabled = index === 0;
    if (next) next.disabled = index >= maxIndex();
  }

  function goTo(target) {
    index = Math.min(maxIndex(), Math.max(0, target));
    paint();
  }

  function onResize() {
    perView = getPerView(breakpoints);
    index = Math.min(index, maxIndex());
    buildDots();
    paint();
  }

  track.style.display = "flex";
  track.style.gap = `${gap}px`;
  track.classList.add("transition-transform", "duration-500", "ease-out");
  root.style.touchAction = "pan-y";
  if (!root.hasAttribute("tabindex")) {
    root.tabIndex = 0;
  }

  buildDots();
  paint();

  prev?.addEventListener("click", () => goTo(index - 1));
  next?.addEventListener("click", () => goTo(index + 1));
  window.addEventListener("resize", onResize);
  root.addEventListener("pointerdown", (event) => {
    isDragging = true;
    startX = event.clientX;
    dragDelta = 0;
    track.style.transition = "none";
  });
  root.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    dragDelta = event.clientX - startX;
  });
  root.addEventListener("pointerup", () => {
    if (!isDragging) return;
    isDragging = false;
    track.style.transition = "";
    if (dragDelta > 50) goTo(index - 1);
    else if (dragDelta < -50) goTo(index + 1);
    else paint();
  });
  root.addEventListener("pointerleave", () => {
    isDragging = false;
    track.style.transition = "";
  });
  root.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    }
  });

  return {
    destroy() {
      window.removeEventListener("resize", onResize);
    },
  };
}
