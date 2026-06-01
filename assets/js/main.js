/* ============================================================
   Dhruvi Shah — Portfolio interactions
   ============================================================ */
(function () {
  "use strict";

  /* ---------- year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- nav: scrolled state ---------- */
  var nav = document.getElementById("nav");
  function onScroll() {
    if (window.scrollY > 24) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("mobile-open");
      toggle.classList.toggle("open", open);
      document.body.classList.toggle("no-scroll", open);
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("mobile-open");
        toggle.classList.remove("open");
        document.body.classList.remove("no-scroll");
      });
    });
  }

  /* ---------- duplicate marquee track for seamless loop ---------- */
  var track = document.getElementById("stripTrack");
  if (track) track.innerHTML += track.innerHTML;

  /* ---------- project filtering ---------- */
  var filterBar = document.getElementById("filters");
  var projects = Array.prototype.slice.call(
    document.querySelectorAll("#projectsGrid .project")
  );
  if (filterBar) {
    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter");
      if (!btn) return;
      filterBar.querySelectorAll(".filter").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      projects.forEach(function (card) {
        var tags = card.getAttribute("data-tags") || "";
        var show = f === "all" || tags.split(" ").indexOf(f) !== -1;
        card.classList.toggle("hide", !show);
      });
    });
  }

  /* ---------- project cursor-glow ---------- */
  projects.forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- active section in nav (scrollspy) ---------- */
  var navAnchors = Array.prototype.slice.call(
    document.querySelectorAll('.nav-links a[href^="#"]')
  );
  var sections = navAnchors
    .map(function (a) {
      var id = a.getAttribute("href").slice(1);
      var el = document.getElementById(id);
      return el ? { id: id, el: el, link: a } : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            navAnchors.forEach(function (a) { a.classList.remove("active"); });
            var match = sections.find(function (s) { return s.el === entry.target; });
            if (match && !match.link.classList.contains("nav-cta")) {
              match.link.classList.add("active");
            }
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(function (s) { spy.observe(s.el); });
  }
})();
