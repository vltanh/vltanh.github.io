// MathJax for a page whose math sits in folded panels, such as the abstracts
// of papers (`math: on_demand` in the front matter; see
// _includes/plugins/al_math_scripts.liquid).
//
// MathJax is large, and most visitors never open a panel. It is fetched when
// the reader reaches for the buttons of a paper, and at once if the page shows
// math anywhere outside the folded panels.
(() => {
  const loader = document.currentScript;
  const FOLDED = ".abstract.hidden, .award.hidden, .bibtex.hidden";
  // What MathJax looks for: $…$, \(…\), \[…\] and \begin{…}.
  const MATH = /\$[^$]*\$|\\\(|\\\[|\\begin\{/;
  const REACH = ["pointerover", "focusin", "touchstart", "click"];

  let started = false;
  const start = () => {
    if (started) {
      return;
    }
    started = true;
    REACH.forEach((type) => document.removeEventListener(type, onReach));

    // The setup comes first: MathJax reads its settings when it starts.
    const setup = document.createElement("script");
    setup.src = loader.dataset.setup;
    setup.async = false;
    const mathjax = document.createElement("script");
    mathjax.id = "MathJax-script";
    mathjax.src = loader.dataset.mathjax;
    mathjax.integrity = loader.dataset.integrity;
    mathjax.crossOrigin = "anonymous";
    mathjax.async = false;
    document.head.append(setup, mathjax);
  };

  const onReach = (event) => {
    if (event.target instanceof Element && event.target.closest(".publications .links, " + FOLDED)) {
      start();
    }
  };

  const shown = (document.querySelector("main") || document.body).cloneNode(true);
  shown.querySelectorAll(FOLDED + ", script, style").forEach((node) => node.remove());
  if (MATH.test(shown.textContent)) {
    start();
  } else {
    REACH.forEach((type) => document.addEventListener(type, onReach, { passive: true }));
  }
})();
