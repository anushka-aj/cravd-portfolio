// Pinned phone story, sun on the horizon, funnel reveal and current-section nav.
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Phone screen follows whichever chapter is in the middle of the viewport
  const chapters = [...document.querySelectorAll(".chapter")];
  const stageImgs = [...document.querySelectorAll(".stage-img")];
  const dots = [...document.querySelectorAll(".stage-dots li")];
  const rings = [...document.querySelectorAll(".stage-ring")];

  function showScreen(index) {
    chapters.forEach((c, i) => c.classList.toggle("is-active", i === index));
    stageImgs.forEach((img, i) => img.classList.toggle("is-active", i === index));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === index));
    rings.forEach((r) => r.classList.toggle("is-active", Number(r.dataset.for) === index));
  }

  if (chapters.length && "IntersectionObserver" in window) {
    const chapterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) showScreen(Number(entry.target.dataset.screen));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    chapters.forEach((c) => chapterObserver.observe(c));
    showScreen(0);
  } else {
    chapters.forEach((c) => c.classList.add("is-active"));
  }

  // The yellow sun rides the horizon as the timeline scrolls through the viewport
  const timeline = document.querySelector(".timeline");
  const horizon = document.querySelector(".horizon");
  if (timeline && horizon) {
    if (reduceMotion) {
      horizon.style.setProperty("--p", "1");
    } else {
      let ticking = false;
      const update = () => {
        const rect = timeline.getBoundingClientRect();
        const vh = window.innerHeight;
        // 0 when the section's top reaches the bottom of the viewport, 1 when its bottom passes the middle
        const progress = (vh - rect.top) / (rect.height + vh * 0.5);
        horizon.style.setProperty("--p", Math.min(1, Math.max(0, progress)).toFixed(3));
        ticking = false;
      };
      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
          }
        },
        { passive: true }
      );
      window.addEventListener("resize", update);
      update();
    }
  }

  // Funnel bars grow once when the figure first comes into view; they're full width by default
  const data = document.querySelector(".data");
  if (data && !reduceMotion && "IntersectionObserver" in window && data.getBoundingClientRect().top > window.innerHeight) {
    const dataObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          data.classList.add("is-in");
          dataObserver.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    dataObserver.observe(data);
  }

  // Highlight the top-bar link for the section being read: the last one whose top has passed 40% of the viewport
  const navLinks = [...document.querySelectorAll(".topnav a")];
  const targets = navLinks.map((a) => document.querySelector(a.getAttribute("href")));
  if (navLinks.length) {
    let navTicking = false;
    const markCurrent = () => {
      const line = window.innerHeight * 0.4;
      let current = -1;
      targets.forEach((t, i) => {
        if (t && t.getBoundingClientRect().top <= line) current = i;
      });
      // past the team section's end (references, footer) nothing in the nav is current
      const last = targets[targets.length - 1];
      if (last && last.getBoundingClientRect().bottom < line) current = -1;
      navLinks.forEach((a, i) => a.classList.toggle("is-current", i === current));
      navTicking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!navTicking) {
          navTicking = true;
          requestAnimationFrame(markCurrent);
        }
      },
      { passive: true }
    );
    markCurrent();
  }
})();
