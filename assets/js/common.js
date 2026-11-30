document.addEventListener("DOMContentLoaded", () => {
  const toggleSpecs = [
    { trigger: ".publication-toggle.abstract, a.abstract", target: ".abstract.hidden" },
    { trigger: ".publication-toggle.award, a.award", target: ".award.hidden" },
    { trigger: ".publication-toggle.bibtex, a.bibtex", target: ".bibtex.hidden" },
  ];

  const resolveToggleScope = (link) => {
    const linksContainer = link.closest(".links");
    if (linksContainer && linksContainer.parentElement) {
      return linksContainer.parentElement;
    }

    return link.closest("li, .card-body, article, .post, .row") || link.parentElement;
  };

  const setPanelState = (scope, panel, isOpen) => {
    panel.classList.toggle("open", isOpen);
    panel.setAttribute("aria-hidden", String(!isOpen));
    panel.toggleAttribute("inert", !isOpen);

    scope.querySelectorAll(".publication-toggle[data-toggle-target]").forEach((control) => {
      if (control.dataset.toggleTarget === panel.id) {
        control.setAttribute("aria-expanded", String(isOpen));
      }
    });
  };

  const closePanels = (scope, exceptPanel) => {
    scope.querySelectorAll(".abstract.hidden.open, .award.hidden.open, .bibtex.hidden.open").forEach((panel) => {
      if (panel !== exceptPanel) {
        setPanelState(scope, panel, false);
      }
    });
  };

  toggleSpecs.forEach((spec) => {
    document.querySelectorAll(spec.trigger).forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const scope = resolveToggleScope(link);
        if (!scope) {
          return;
        }

        const panelId = link.dataset.toggleTarget;
        const panel = panelId ? document.getElementById(panelId) : scope.querySelector(spec.target);
        if (panel) {
          closePanels(scope, panel);
          setPanelState(scope, panel, !panel.classList.contains("open"));
        }
      });
    });
  });

  document.querySelectorAll("a.waves-effect, a.waves-light").forEach((anchor) => {
    anchor.classList.remove("waves-effect", "waves-light");
  });

  const tocSidebar = document.querySelector("#toc-sidebar");
  const contentRoot = document.querySelector('[role="main"]') || document.querySelector("main") || document.body;
  const buildSidebarToc = (tocRoot) => {
    const headings = Array.from(contentRoot.querySelectorAll("h2, h3")).filter((heading) => {
      return !heading.hasAttribute("data-toc-skip");
    });

    if (!headings.length) {
      return;
    }

    const list = document.createElement("ul");
    list.className = "toc-list";

    headings.forEach((heading) => {
      if (!heading.id) {
        heading.id = heading.textContent
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");
      }

      const item = document.createElement("li");
      item.className = "toc-list-item";
      const link = document.createElement("a");
      link.className = "toc-link";
      link.href = `#${heading.id}`;
      link.textContent = heading.dataset.tocText || heading.textContent.trim();
      if (heading.tagName.toLowerCase() === "h3") {
        item.classList.add("is-collapsible");
      }

      item.appendChild(link);
      list.appendChild(item);
    });

    tocRoot.replaceChildren(list);
  };

  if (tocSidebar) {
    const resolveTocCollapseDepth = () => {
      const explicitDepth = Number.parseInt(tocSidebar.dataset.tocCollapseDepth || "", 10);
      if (!Number.isNaN(explicitDepth) && explicitDepth >= 0) {
        return explicitDepth;
      }

      const collapseMode = (tocSidebar.dataset.tocCollapse || "expanded").toLowerCase();
      if (["auto", "scroll", "true", "collapsed"].includes(collapseMode)) {
        // Keep top-level entries visible and expand nested branches while scrolling.
        return 3;
      }

      return 6;
    };

    document.querySelectorAll(".publications h2").forEach((heading) => {
      heading.setAttribute("data-toc-skip", "");
    });

    const headings = Array.from(contentRoot.querySelectorAll("h2, h3")).filter((heading) => !heading.hasAttribute("data-toc-skip"));
    headings.forEach((heading) => {
      if (!heading.id) {
        heading.id = heading.textContent
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");
      }
    });

    const applyCustomTocLabels = () => {
      tocSidebar.querySelectorAll(".toc-link").forEach((link) => {
        const anchor = link.getAttribute("href") || "";
        const headingId = decodeURIComponent(anchor.replace(/^#/, ""));
        if (!headingId) {
          return;
        }
        const heading = document.getElementById(headingId);
        const customText = heading?.dataset?.tocText;
        if (customText) {
          link.textContent = customText;
        }
      });
    };

    if (window.tocbot && typeof window.tocbot.init === "function" && headings.length > 0) {
      if (typeof window.tocbot.destroy === "function") {
        window.tocbot.destroy();
      }

      window.tocbot.init({
        tocSelector: "#toc-sidebar",
        contentSelector: '[role="main"]',
        headingSelector: "h2, h3",
        ignoreSelector: "[data-toc-skip]",
        hasInnerContainers: true,
        collapseDepth: resolveTocCollapseDepth(),
        orderedList: false,
        activeLinkClass: "is-active-link",
        scrollSmooth: true,
        scrollSmoothOffset: -80,
        headingsOffset: 80,
      });
      applyCustomTocLabels();
    } else {
      buildSidebarToc(tocSidebar);
    }
  }

  const prefersTheme = () => {
    if (typeof window.determineComputedTheme === "function") {
      return window.determineComputedTheme();
    }
    return document.documentElement.dataset.theme || "light";
  };

  const jupyterTheme = prefersTheme();
  document.querySelectorAll(".jupyter-notebook-iframe-container iframe").forEach((iframe) => {
    const applyNotebookStyling = () => {
      const iframeDocument = iframe.contentDocument;
      if (!iframeDocument) {
        return;
      }

      if (!iframeDocument.querySelector('link[data-al-folio-jupyter="true"]')) {
        const cssLink = iframeDocument.createElement("link");
        cssLink.href = "../css/jupyter.css";
        cssLink.rel = "stylesheet";
        cssLink.type = "text/css";
        cssLink.setAttribute("data-al-folio-jupyter", "true");
        iframeDocument.head.appendChild(cssLink);
      }

      if (jupyterTheme === "dark") {
        iframeDocument.body?.setAttribute("data-jp-theme-light", "false");
        iframeDocument.body?.setAttribute("data-jp-theme-name", "JupyterLab Dark");
      }
    };

    if (iframe.contentDocument?.readyState === "complete") {
      applyNotebookStyling();
    }
    iframe.addEventListener("load", applyNotebookStyling);
  });

  if (window.AlFolioUi && typeof window.AlFolioUi.initPopovers === "function") {
    window.AlFolioUi.initPopovers(document);
  }

  // The portrait on the home page is a two-sided card. A click turns it over to
  // the next photo of its gallery; hearts rise for a photo marked with them.
  const profileGallery = document.querySelector(".profile-gallery");
  if (profileGallery) {
    let gallery = [];
    try {
      gallery = JSON.parse(profileGallery.dataset.gallery || "[]");
    } catch {
      gallery = [];
    }

    const toggle = profileGallery.querySelector(".profile-pic-toggle");
    const card = profileGallery.querySelector(".profile-card");
    const frontImage = card?.querySelector(".profile-card__face:not(.profile-card__face--back) img");
    const backFace = card?.querySelector(".profile-card__face--back");
    const hearts = profileGallery.querySelector(".profile-gallery-hearts");
    const cue = profileGallery.querySelector(".profile-gallery-cue");
    if (!toggle || !card || !frontImage || !backFace || gallery.length < 2) {
      return;
    }

    const backImage = document.createElement("img");
    backImage.className = frontImage.className;
    backImage.alt = "";
    backImage.decoding = "async";
    backImage.width = frontImage.width;
    backImage.height = frontImage.height;
    backFace.appendChild(backImage);

    // The front face already shows the first photo, as a responsive picture.
    frontImage.dataset.item = gallery[0].src;

    const faces = [frontImage, backImage];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const TURN_MS = 700;
    let index = 0;
    let turns = 0;
    let turning = false;

    const put = (image, item) => {
      if (image.dataset.item === item.src) {
        return;
      }
      // The front face starts as a responsive picture; from here on it shows one file.
      image.removeAttribute("srcset");
      image
        .closest("picture")
        ?.querySelectorAll("source")
        .forEach((source) => source.remove());
      image.src = item.src;
      image.alt = item.alt || "";
      image.dataset.item = item.src;
    };

    // Load the next photo onto the hidden face as soon as a click looks likely.
    const prepare = () => {
      put(faces[(turns + 1) % 2], gallery[(index + 1) % gallery.length]);
    };

    const spawnHearts = (count) => {
      if (!hearts) {
        return;
      }
      for (let i = 0; i < count; i += 1) {
        const heart = document.createElement("span");
        // Up and outwards, far enough to leave the photo for the page around it.
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * (Math.PI * 0.9);
        const distance = 170 + Math.random() * 150;
        heart.className = "profile-gallery-heart";
        heart.style.setProperty("--dx", `${(Math.cos(angle) * distance).toFixed(1)}px`);
        heart.style.setProperty("--dy", `${(Math.sin(angle) * distance).toFixed(1)}px`);
        heart.style.setProperty("--rot", `${Math.floor((Math.random() - 0.5) * 50)}deg`);
        heart.style.setProperty("--size", `${(1.1 + Math.random() * 1).toFixed(2)}rem`);
        heart.style.animationDelay = `${i * 45}ms`;
        hearts.appendChild(heart);
        window.setTimeout(() => heart.remove(), 2000 + i * 45);
      }
    };

    const turn = async () => {
      if (turning) {
        return;
      }
      turning = true;
      prepare();

      const hidden = faces[(turns + 1) % 2];
      try {
        await Promise.race([hidden.decode(), new Promise((resolve) => window.setTimeout(resolve, 800))]);
      } catch {
        // The photo failed to decode; turn anyway and let the browser show what it has.
      }

      index = (index + 1) % gallery.length;
      turns += 1;
      const item = gallery[index];
      const still = reducedMotion.matches;
      card.style.setProperty("--turns", turns.toString());
      profileGallery.dataset.index = index.toString();
      profileGallery.classList.add("is-used");
      toggle.setAttribute("aria-label", `${item.alt || "Photo"}; show next photo`);
      if (item.hearts && !still) {
        window.setTimeout(() => spawnHearts(11), TURN_MS * 0.4);
      }
      window.setTimeout(
        () => {
          turning = false;
        },
        still ? 0 : TURN_MS
      );
    };

    [toggle, cue].forEach((control) => {
      control?.addEventListener("pointerenter", prepare, { passive: true });
      control?.addEventListener("focus", prepare);
      control?.addEventListener("click", turn);
    });
  }
});
