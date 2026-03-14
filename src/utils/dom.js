export function createNode(html) {
  const template = document.createElement("template");
  template.innerHTML = html.trim();
  return template.content.firstElementChild;
}

export function qs(target, selector) {
  return target.querySelector(selector);
}

export function qsa(target, selector) {
  return Array.from(target.querySelectorAll(selector));
}

export function onOutsideClick(target, callback) {
  function handler(event) {
    if (!target.contains(event.target)) {
      callback(event);
    }
  }

  document.addEventListener("mousedown", handler);
  document.addEventListener("touchstart", handler, { passive: true });

  return () => {
    document.removeEventListener("mousedown", handler);
    document.removeEventListener("touchstart", handler);
  };
}

export function setupMarquee(root) {
  if (!root) return () => {};
  if (root.__marqueeCleanup) {
    root.__marqueeCleanup();
  }

  const track = root.querySelector("[data-marquee-track]");
  const content = root.querySelector("[data-marquee-content]");
  const clone = root.querySelector("[data-marquee-content-clone]");
  if (!track || !content || !clone) return () => {};

  const baseItems = Array.from(content.querySelectorAll(".marquee-item")).map((item) => item.textContent?.trim()).filter(Boolean);
  if (!baseItems.length) return () => {};

  const fillContent = (target, repeatCount) => {
    target.innerHTML = "";
    for (let i = 0; i < repeatCount; i += 1) {
      baseItems.forEach((text) => {
        const span = document.createElement("span");
        span.className = "marquee-item";
        span.textContent = text;
        target.append(span);
      });
    }
  };

  const measureAndBuild = () => {
    let repeatCount = 1;
    fillContent(content, repeatCount);

    const minWidth = root.clientWidth * 2;
    while (content.scrollWidth < minWidth && repeatCount < 10) {
      repeatCount += 1;
      fillContent(content, repeatCount);
    }

    clone.innerHTML = content.innerHTML;
  };

  measureAndBuild();

  let resizeTimer = null;
  const onResize = () => {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(measureAndBuild, 120);
  };

  window.addEventListener("resize", onResize);

  const cleanup = () => {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    window.removeEventListener("resize", onResize);
    delete root.__marqueeCleanup;
  };

  root.__marqueeCleanup = cleanup;
  return cleanup;
}
