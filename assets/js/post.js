// Blog posts: the contents list marks the section being read
// (see _layouts/post.liquid and the contents styles in _sass/_post.scss).
(() => {
  const contents = document.querySelector(".post-contents");
  if (!contents) {
    return;
  }

  const entries = Array.from(contents.querySelectorAll('a[href^="#"]'))
    .map((link) => {
      let id = link.hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        // Keep the raw fragment.
      }
      return { link, heading: document.getElementById(id) };
    })
    .filter((entry) => entry.heading);
  if (entries.length === 0) {
    return;
  }

  // A section counts as being read once its heading has passed this far down from the top.
  const READING_LINE = 140;
  let current = null;

  const mark = () => {
    let reading = null;
    for (const entry of entries) {
      if (entry.heading.getBoundingClientRect().top <= READING_LINE) {
        reading = entry;
      }
    }
    if (reading === current) {
      return;
    }
    current = reading;

    contents.querySelectorAll(".is-active, .is-within").forEach((link) => {
      link.classList.remove("is-active", "is-within");
      link.removeAttribute("aria-current");
    });
    if (!reading) {
      return;
    }
    reading.link.classList.add("is-active");
    reading.link.setAttribute("aria-current", "location");
    // A subsection also marks the section it belongs to.
    reading.link.closest("ul")?.closest("li")?.querySelector(":scope > a")?.classList.add("is-within");
  };

  let waiting = false;
  window.addEventListener(
    "scroll",
    () => {
      if (waiting) {
        return;
      }
      waiting = true;
      window.requestAnimationFrame(() => {
        waiting = false;
        mark();
      });
    },
    { passive: true }
  );
  window.addEventListener("resize", mark, { passive: true });
  mark();
})();
