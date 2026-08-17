/* PayBox — landing page behaviour.
   No dependencies. Everything degrades gracefully without JS. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Config constants (mirror CSS custom properties) */
  var REVEAL_ROOT_MARGIN_BOTTOM = "-12%";
  var NAV_INVERT_ROOT_MARGIN = "-104px 0px -100% 0px";
  var TYPING_SPEED_MS = 34;
  var SLIDE_INTERVAL_MS = 5600;
  var PRELOADER_FADE_DELAY_MS = 3400;
  var REVEAL_THRESHOLD = 0.15;
  var CONNECT_INTERSECT_THRESHOLD = 0.25;

  /* 1. Scroll reveals --------------------------------------------------- */
  function initReveals() {
    var items = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window) || reduceMotion.matches) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px " + REVEAL_ROOT_MARGIN_BOTTOM + " 0px", threshold: REVEAL_THRESHOLD }
    );

    items.forEach(function (el) {
      io.observe(el);
    });
  }

  /* 2. Invert the fixed chrome over dark sections ----------------------
     The hero is `position: sticky` and never leaves the top of the
     viewport, so its own box can't tell us whether it is still visible.
     Instead we watch the light surface (`.flow`) plus every explicitly
     dark section against a sliver at the nav's baseline: the chrome goes
     light when a dark section is under it, or when the light surface has
     not yet reached it (i.e. we're still on the hero). */
  function initNavInvert() {
    var nav = document.getElementById("nav");
    var flow = document.querySelector(".flow");
    var footer = document.querySelector(".site-footer");
    var dark = Array.prototype.slice.call(document.querySelectorAll("[data-invert-nav]"));
    if (!nav || !("IntersectionObserver" in window)) return;

    var seen = new Map();

    function apply() {
      var overDark = dark.some(function (el) {
        return seen.get(el) === true;
      });
      if (!overDark && flow && seen.get(flow) === false) overDark = true;
      nav.dataset.invert = String(overDark);
      /* The footer opens with its own wordmark and headline in the same
         corner as the chrome, so the fixed wordmark steps aside there —
         as it does on the reference site. */
      nav.dataset.chrome = footer && seen.get(footer) === true ? "footer" : "page";
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          seen.set(entry.target, entry.isIntersecting);
        });
        apply();
      },
      { rootMargin: NAV_INVERT_ROOT_MARGIN }
    );

    if (flow) io.observe(flow);
    if (footer && dark.indexOf(footer) === -1) io.observe(footer);
    dark.forEach(function (el) {
      io.observe(el);
    });
  }
  /* 3. Connect demo — slides, chips, dots, typing ---------------------- */
  var SLIDES = [
    { model: "chatgpt", name: "ChatGPT", prompt: "Book the 9am SFO→JFK flight in my name." },
    { model: "claude", name: "Claude", prompt: "Pay this $9 invoice for me, confirm in Photos." },
    { model: "gemini", name: "Gemini", prompt: "Convert $1k of my USDC to ETH." },
    { model: "perplexity", name: "Perplexity", prompt: "Research competitors — cap the spend at $5." }
  ];

  function initConnect() {
    var panel = document.getElementById("any-model");
    if (!panel) return;

    var chips = panel.querySelectorAll(".connect-aside .chip");
    var dots = panel.querySelectorAll(".dots button");
    var label = panel.querySelector("[data-connected-label]");
    var brandName = panel.querySelector("[data-connected-name]");
    var typed = panel.querySelector("[data-typed]");
    var index = 1;
    var timer = null;
    var typer = null;

    function render(next) {
      index = (next + SLIDES.length) % SLIDES.length;
      var slide = SLIDES[index];

      chips.forEach(function (chip, i) {
        chip.setAttribute("aria-pressed", String(i === index));
      });
      dots.forEach(function (dot, i) {
        dot.setAttribute("aria-selected", String(i === index));
      });
      if (label) label.textContent = slide.name + " Connected";
      if (brandName) brandName.textContent = slide.name;
      type(slide.prompt);
    }

    function type(text) {
      if (!typed) return;
      window.clearInterval(typer);

      if (reduceMotion.matches) {
        typed.textContent = text;
        return;
      }

      var i = 0;
      typed.textContent = "";
      typer = window.setInterval(function () {
        typed.textContent = text.slice(0, ++i);
        if (i >= text.length) window.clearInterval(typer);
      }, TYPING_SPEED_MS);
    }
    function play() {
      stop();
      timer = window.setInterval(function () {
        render(index + 1);
      }, SLIDE_INTERVAL_MS);
    }

    function stop() {
      window.clearInterval(timer);
      timer = null;
    }

    chips.forEach(function (chip, i) {
      chip.addEventListener("click", function () {
        render(i);
        play();
      });
    });

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        render(i);
        play();
      });
    });

    panel.addEventListener("pointerenter", stop);
    panel.addEventListener("pointerleave", play);
    panel.addEventListener("focusin", stop);

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
      else play();
    });

    /* Only run while the section is on screen. */
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) play();
            else stop();
          });
        },
        { threshold: CONNECT_INTERSECT_THRESHOLD }
      ).observe(panel);
    } else {
      play();
    }

    render(index);
  }
  /* 4. Nav pills — toggle a model's connection state -------------------- */
  function initPills() {
    document.querySelectorAll(".nav .pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        var on = pill.getAttribute("aria-pressed") === "true";
        pill.setAttribute("aria-pressed", String(!on));
      });
    });
  }

  /* 0. Preloader -------------------------------------------------------- */
  function initPreloader() {
    var preloader = document.getElementById("preloader");
    if (!preloader) return;
    /* The CSS animation hides it after 2.8s; remove from DOM after fade. */
    setTimeout(function () {
      preloader.remove();
    }, PRELOADER_FADE_DELAY_MS);
  }

  /* 5. Boot ------------------------------------------------------------- */
  initPreloader();
  initReveals();
  initNavInvert();
  initConnect();
  initPills();
})();
