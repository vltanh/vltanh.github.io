// The sky behind the page header and the clouds in the navigation bar
// (see _includes/sky.liquid, _sass/_sky.scss and the tab styles in _sass/_anime.scss).
//
// Loaded in the head, so that the page is right from its first paint: the
// navigation bar floats on the sky and the sky reaches the header while the
// rest of the page is still arriving.
(() => {
  const root = document.documentElement;
  root.classList.add("sky-js");

  // The navigation bar floats on the sky until the page is scrolled.
  const onScroll = () => {
    root.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // The band of sky: fit it to the header, and stop the drift while it is out of view.
  // The sky ends a little below the header, where the cloud floor sits.
  const FLOOR_ROOM = 20;
  const setUpSky = (sky, header) => {
    // The height is a whole number of device pixels, so that the foot of the
    // sky is a clean edge at any zoom level and on any screen.
    const fit = () => {
      const bottom = header.getBoundingClientRect().bottom + window.scrollY;
      const ratio = window.devicePixelRatio || 1;
      sky.style.setProperty("--sky-h", `${Math.round((bottom + FLOOR_ROOM) * ratio) / ratio}px`);
    };

    fit();
    if ("ResizeObserver" in window) {
      new ResizeObserver(fit).observe(header);
    }
    window.addEventListener("resize", fit, { passive: true });
    window.addEventListener("load", fit);

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        sky.classList.toggle("is-paused", !entries[0].isIntersecting);
      }).observe(sky);
    }
  };

  // The navigation bar: a pale cloud glides to the tab under the pointer. The
  // tab of the current page keeps its own white cloud.
  const setUpTabs = (tabs) => {
    if (!window.matchMedia("(hover: hover)").matches) {
      return;
    }

    const cloud = document.createElement("li");
    cloud.className = "nav-cloud";
    cloud.setAttribute("role", "presentation");
    cloud.setAttribute("aria-hidden", "true");
    tabs.prepend(cloud);
    root.classList.add("nav-cloud-js");

    const moveTo = (link) => {
      const bar = tabs.getBoundingClientRect();
      const tab = link.getBoundingClientRect();
      // From hidden, the cloud appears at the tab; from another tab, it glides.
      const appearing = !cloud.classList.contains("is-on");
      cloud.classList.toggle("nav-cloud--jump", appearing);
      cloud.style.setProperty("--x", `${tab.left - bar.left}px`);
      cloud.style.setProperty("--y", `${tab.top - bar.top}px`);
      cloud.style.setProperty("--w", `${tab.width}px`);
      cloud.style.setProperty("--h", `${tab.height}px`);
      if (appearing) {
        void cloud.offsetWidth;
      }
      cloud.classList.add("is-on");
    };

    tabs.addEventListener("pointerover", (event) => {
      const link = event.target.closest(".nav-link");
      if (!link || !tabs.contains(link)) {
        return;
      }
      if (link.closest(".nav-item.active")) {
        cloud.classList.remove("is-on");
      } else {
        moveTo(link);
      }
    });
    tabs.addEventListener("pointerleave", () => {
      cloud.classList.remove("is-on");
    });
  };

  // Each part is set up as soon as the page has brought its elements.
  let skyReady = false;
  let tabsReady = false;
  const look = () => {
    if (!skyReady) {
      const sky = document.querySelector(".sky");
      const header = document.querySelector("main .post-header, main .header-bar");
      if (sky && header) {
        skyReady = true;
        setUpSky(sky, header);
      }
    }
    if (!tabsReady) {
      const tabs = document.querySelector("#navbarNav .navbar-nav");
      if (tabs) {
        tabsReady = true;
        setUpTabs(tabs);
      }
    }
    return skyReady && tabsReady;
  };

  if (!look()) {
    const watcher = new MutationObserver(() => {
      if (look()) {
        watcher.disconnect();
      }
    });
    watcher.observe(root, { childList: true, subtree: true });
    document.addEventListener("DOMContentLoaded", () => {
      look();
      watcher.disconnect();
    });
  }
})();
