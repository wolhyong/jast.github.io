/* JAST 진로상담 — main.js
   모바일 메뉴, 목차(TOC), 읽기 진행률, 맨 위로, 표 라벨 */
(function () {
  "use strict";

  /* ── 모바일 메뉴 ───────────────────────────── */
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.getElementById("site-nav");
  var scrim = document.querySelector("[data-nav-scrim]");

  function setNav(open) {
    document.body.classList.toggle("nav-open", open);
    if (scrim) scrim.hidden = !open;
    if (toggle) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    }
    document.documentElement.style.overflow = open ? "hidden" : "";
  }

  function closeNav() { setNav(false); }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(!document.body.classList.contains("nav-open"));
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });

    if (scrim) scrim.addEventListener("click", closeNav);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) closeNav();
    });
  }

  /* ── 목차(TOC) ─────────────────────────────── */
  var content = document.getElementById("post-content");
  var toc = document.getElementById("post-toc");
  var tocList = document.getElementById("post-toc-list");

  if (content && toc && tocList) {
    var headings = content.querySelectorAll("h2, h3");
    if (headings.length >= 2) {
      Array.prototype.forEach.call(headings, function (h, i) {
        if (!h.id) h.id = "section-" + (i + 1);
        var li = document.createElement("li");
        if (h.tagName === "H3") li.className = "toc--h3";
        var a = document.createElement("a");
        a.href = "#" + h.id;
        a.textContent = h.textContent.trim();
        li.appendChild(a);
        tocList.appendChild(li);
      });
      toc.hidden = false;

      var tocTitle = toc.querySelector("[data-toc-toggle]");

      function flip() {
        var collapsed = toc.classList.toggle("is-collapsed");
        if (tocTitle) tocTitle.setAttribute("aria-expanded", collapsed ? "false" : "true");
      }

      if (window.innerWidth <= 900) {
        toc.classList.add("is-collapsed");
        if (tocTitle) tocTitle.setAttribute("aria-expanded", "false");
      }
      if (tocTitle) {
        tocTitle.addEventListener("click", flip);
        tocTitle.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            flip();
          }
        });
      }

      var links = Array.prototype.slice.call(tocList.querySelectorAll("a"));
      var targets = links.map(function (a) {
        return document.getElementById(a.getAttribute("href").slice(1));
      });

      function setActive() {
        var pos = window.scrollY + 130;
        var idx = -1;
        targets.forEach(function (el, i) {
          if (el && el.offsetTop <= pos) idx = i;
        });
        links.forEach(function (a, i) {
          a.classList.toggle("is-active", i === idx);
        });
      }

      var ticking = false;
      window.addEventListener("scroll", function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          setActive();
          ticking = false;
        });
      }, { passive: true });
      setActive();
    }
  }

  /* ── 모바일 표 라벨 ───────────────────────── */
  Array.prototype.forEach.call(document.querySelectorAll(".prose table"), function (table) {
    var heads = Array.prototype.map.call(
      table.querySelectorAll("thead th"),
      function (th) { return th.textContent.trim(); }
    );
    if (!heads.length) return;
    Array.prototype.forEach.call(table.querySelectorAll("tbody tr"), function (row) {
      Array.prototype.forEach.call(row.children, function (cell, i) {
        if (heads[i]) cell.setAttribute("data-label", heads[i]);
      });
    });
  });

  /* ── 읽기 진행률 + 맨 위로 ─────────────────── */
  var bar = document.querySelector("[data-progress-bar]");
  var toTop = document.querySelector("[data-to-top]");

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (bar) bar.style.width = (ratio * 100).toFixed(2) + "%";
    if (toTop) toTop.hidden = window.scrollY < 700;
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
