/*
  app.js
  ------
  Builds the page from content.js and handles the interactions:
  navigation, filters, scroll reveals and the project view.
  You should not need to edit this file to change text or add media.
*/
(function () {
  "use strict";

  var site = window.SITE;
  if (!site) {
    console.error("content.js did not load, so the site has no content.");
    return;
  }

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var labelFor = {};
  site.filters.forEach(function (f) { labelFor[f.key] = f.label; });

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------
     Generated artwork. Each key matches a ".art--key" block in styles.css.
  ------------------------------------------------------------------ */
  var DATAVIZ_BARS = [38, 52, 30, 64, 47, 80, 41, 58, 72, 35, 90, 54, 44, 68, 33, 76, 50, 62];

  function artMarkup(key, extraClass) {
    var cls = "art art--" + key + (extraClass ? " " + extraClass : "");
    switch (key) {
      case "tandra":
        return '<div class="' + cls + '" aria-hidden="true">' +
          '<div class="t-beam"></div><div class="t-floor"></div>' +
          '<div class="t-ribbon"></div><div class="t-ribbon t-ribbon--2"></div><div class="t-ribbon t-ribbon--3"></div>' +
          '<div class="t-dust"></div><span class="art__label">Tandra</span></div>';
      case "pisfcc":
        return '<div class="' + cls + '" aria-hidden="true">' +
          '<div class="p-sun"></div><div class="p-sea"></div>' +
          '<div class="p-wave p-wave--1"></div><div class="p-wave p-wave--2"></div><div class="p-wave p-wave--3"></div>' +
          '<div class="p-mark"></div><span class="art__label">PISFCC</span></div>';
      case "yumi":
        return '<div class="' + cls + '" aria-hidden="true">' +
          '<div class="y-arcs"></div><div class="y-ground"></div>' +
          '<span class="art__label">YUMI</span></div>';
      case "dataviz":
        var bars = DATAVIZ_BARS.map(function (h) { return '<i style="height:' + h + '%"></i>'; }).join("");
        return '<div class="' + cls + '" aria-hidden="true">' +
          '<div class="d-rain"></div><div class="d-bars">' + bars + '</div><div class="d-base"></div>' +
          '<div class="d-ticks"><span>1980</span><span>2002</span><span>2024</span></div>' +
          '<span class="art__label">Nadi</span></div>';
      case "personal":
        return '<div class="' + cls + '" aria-hidden="true">' +
          '<div class="pp-cross"></div><div class="pp-circle"></div><div class="pp-letter">R</div>' +
          '<div class="pp-square"></div><span class="art__label">Studio</span></div>';
      default:
        return '<div class="' + cls + '" aria-hidden="true"></div>';
    }
  }

  function visualFor(project, extraClass) {
    if (project.cover) {
      return '<img class="cover" src="' + esc(project.cover) + '" alt="" loading="lazy">';
    }
    return artMarkup(project.art, extraClass);
  }

  /* ------------------------------------------------------------------
     Fill in simple text
  ------------------------------------------------------------------ */
  function fillText() {
    var map = {
      location: site.location,
      intro: site.intro,
      name: site.name,
      "contact-note": site.contact.note
    };
    $$("[data-site]").forEach(function (el) {
      var key = el.getAttribute("data-site");
      if (map[key] != null) el.textContent = map[key];
    });

    $("#about-text").innerHTML = site.about.map(function (p) {
      return '<p class="reveal">' + esc(p) + "</p>";
    }).join("");

    var email = $("#contact-email");
    email.href = "mailto:" + site.contact.email;
    email.textContent = site.contact.email;

    var phone = $("#contact-phone");
    phone.href = "tel:" + site.contact.phone.replace(/[^\d+]/g, "");
    phone.textContent = site.contact.phone;

    $("#year").textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------
     Project cards
  ------------------------------------------------------------------ */
  function renderCards() {
    var grid = $("#project-grid");
    grid.innerHTML = site.projects.map(function (p) {
      var cats = p.categories.map(function (c) { return labelFor[c] || c; }).join(" / ");
      return '<li class="reveal" data-categories="' + esc(p.categories.join(" ")) + '">' +
        '<button class="card" type="button" data-project="' + esc(p.id) + '" aria-haspopup="dialog" aria-label="Open ' + esc(p.title) + '">' +
          '<div class="card__media">' + visualFor(p) +
            '<span class="card__view" aria-hidden="true">View project ' + arrowSvg() + '</span>' +
          '</div>' +
          '<div class="card__meta"><span>' + esc(cats) + '</span><span>' + esc(p.year || "") + '</span></div>' +
          '<h3 class="card__title"><span>' + esc(p.shortTitle || p.title) + '</span></h3>' +
          '<p class="card__summary">' + esc(p.summary) + '</p>' +
        '</button></li>';
    }).join("");
  }

  function arrowSvg() {
    return '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" stroke-width="1.3"/></svg>';
  }

  /* ------------------------------------------------------------------
     Filters
  ------------------------------------------------------------------ */
  var activeFilter = "all";

  function renderFilters() {
    $("#filters").innerHTML = site.filters.map(function (f) {
      return '<button class="filter" type="button" data-filter="' + esc(f.key) + '" aria-pressed="' + (f.key === "all") + '">' + esc(f.label) + "</button>";
    }).join("");

    $("#filters").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]");
      if (btn) applyFilter(btn.getAttribute("data-filter"));
    });
    updateStatus();
  }

  function applyFilter(key) {
    if (key === activeFilter) return;
    activeFilter = key;

    $$(".filter").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === key));
    });

    var grid = $("#project-grid");
    var items = $$("#project-grid > li");

    var swap = function () {
      grid.classList.toggle("is-filtered", key !== "all");
      items.forEach(function (li) {
        var match = key === "all" || li.getAttribute("data-categories").split(" ").indexOf(key) !== -1;
        li.classList.toggle("is-hidden", !match);
        li.classList.add("is-visible");
        if (match) li.classList.add("is-leaving");
      });
      // Let the browser lay out, then fade the matching cards back in
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          items.forEach(function (li) { li.classList.remove("is-leaving"); });
        });
      });
      updateStatus();
    };

    if (reduceMotion) { swap(); return; }
    items.forEach(function (li) { if (!li.classList.contains("is-hidden")) li.classList.add("is-leaving"); });
    setTimeout(swap, 260);
  }

  function updateStatus() {
    var count = $$("#project-grid > li:not(.is-hidden)").length;
    var label = activeFilter === "all" ? "all categories" : labelFor[activeFilter];
    $("#filter-status").textContent = "Showing " + count + " of " + site.projects.length + " projects, " + label + ".";
  }

  /* ------------------------------------------------------------------
     Project view
  ------------------------------------------------------------------ */
  var modal = $("#project-modal");
  var panel = $(".modal__panel", modal);
  var lastFocus = null;
  var instagramLoaded = false;

  function mediaMarkup(item) {
    var cap = item.caption ? "<figcaption>" + esc(item.caption) + "</figcaption>" : "";
    switch (item.type) {
      case "image":
        return '<figure class="media-item"><img src="' + esc(item.src) + '" alt="' + esc(item.alt || item.caption || "") + '" loading="lazy">' + cap + "</figure>";
      case "video":
        return '<figure class="media-item media-item--wide"><video src="' + esc(item.src) + '" controls playsinline preload="metadata"></video>' + cap + "</figure>";
      case "youtube":
        return '<figure class="media-item media-item--wide"><div class="media-embed"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(item.id) +
          '" title="' + esc(item.caption || "Video") + '" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>' + cap + "</figure>";
      case "vimeo":
        return '<figure class="media-item media-item--wide"><div class="media-embed"><iframe src="https://player.vimeo.com/video/' + esc(item.id) +
          '" title="' + esc(item.caption || "Video") + '" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>' + cap + "</figure>";
      case "instagram":
        return '<figure class="media-item media-item--instagram"><blockquote class="instagram-media" data-instgrm-permalink="' + esc(item.url) +
          '" data-instgrm-version="14"><a href="' + esc(item.url) + '" target="_blank" rel="noopener">View this post on Instagram</a></blockquote></figure>';
      default:
        return "";
    }
  }

  function placeholderMedia(project) {
    var frames = ["art--frame-a", "art--frame-b", "art--frame-c"].map(function (c) {
      return '<div class="placeholder-frame">' + artMarkup(project.art, c) + "</div>";
    }).join("");
    return '<div class="media-grid">' + frames + "</div>" +
      '<p class="placeholder-note">Photographs, video and posts from this project will appear here.</p>';
  }

  function loadInstagram() {
    if (window.instgrm && window.instgrm.Embeds) { window.instgrm.Embeds.process(); return; }
    if (instagramLoaded) return;
    instagramLoaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.instagram.com/embed.js";
    document.body.appendChild(s);
  }

  function openProject(id, fromHash) {
    var p = site.projects.filter(function (x) { return x.id === id; })[0];
    if (!p) return;

    var tags = p.categories.map(function (c) { return "<li>" + esc(labelFor[c] || c) + "</li>"; }).join("");
    var facts = "";
    if (p.role) facts += "<div><dt>Role</dt><dd>" + esc(p.role) + "</dd></div>";
    if (p.year) facts += "<div><dt>Year</dt><dd>" + esc(p.year) + "</dd></div>";

    var link = p.link && p.link.url
      ? '<a class="pv__link" href="' + esc(p.link.url) + '" target="_blank" rel="noopener">' + esc(p.link.label || "Visit") + " " + arrowSvg() + "</a>"
      : "";

    var hasMedia = p.media && p.media.length;
    var media = hasMedia
      ? '<div class="media-grid">' + p.media.map(mediaMarkup).join("") + "</div>"
      : placeholderMedia(p);

    $("#modal-content").innerHTML =
      '<div class="pv__hero">' + visualFor(p) + "</div>" +
      '<div class="pv__body">' +
        '<ul class="pv__tags">' + tags + "</ul>" +
        '<h2 class="pv__title" id="modal-title">' + esc(p.title) + "</h2>" +
        '<div class="pv__layout">' +
          '<dl class="pv__facts">' + facts + "</dl>" +
          '<div class="pv__text">' + p.body.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + link + "</div>" +
        "</div>" +
        '<section class="pv__media" aria-label="Project media"><h3 class="pv__media-title">From the project</h3>' + media + "</section>" +
      "</div>";

    if (hasMedia && p.media.some(function (m) { return m.type === "instagram"; })) loadInstagram();

    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("is-locked");
    panel.scrollTop = 0;
    requestAnimationFrame(function () {
      modal.classList.add("is-open");
      panel.focus({ preventScroll: true });
    });

    if (!fromHash) history.pushState({ project: id }, "", "#project/" + id);
  }

  function closeProject(fromHash) {
    if (modal.hidden) return;
    modal.classList.remove("is-open");
    document.body.classList.remove("is-locked");
    var done = function () {
      modal.hidden = true;
      $("#modal-content").innerHTML = "";
    };
    if (reduceMotion) done(); else setTimeout(done, 400);

    if (!fromHash && location.hash.indexOf("#project/") === 0) {
      history.pushState(null, "", "#work");
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function bindProjects() {
    $("#project-grid").addEventListener("click", function (e) {
      var card = e.target.closest("[data-project]");
      if (card) openProject(card.getAttribute("data-project"));
    });

    modal.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]")) closeProject();
    });

    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      if (e.key === "Escape") { closeProject(); return; }
      if (e.key === "Tab") trapFocus(e);
    });

    // Back button and shared links (e.g. yoursite/#project/dataviz)
    window.addEventListener("popstate", syncHash);
    syncHash();
  }

  function syncHash() {
    var m = location.hash.match(/^#project\/([\w-]+)/);
    if (m) openProject(m[1], true);
    else closeProject(true);
  }

  function trapFocus(e) {
    var focusables = $$('a[href], button:not([disabled]), iframe, video[controls], [tabindex]:not([tabindex="-1"])', modal);
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }

  /* ------------------------------------------------------------------
     Navigation: smooth scroll, mobile menu, header state, active link
  ------------------------------------------------------------------ */
  function bindNav() {
    var header = $(".site-header");
    var toggle = $(".menu-toggle");
    var nav = $("#site-nav");

    function setMenu(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.querySelector(".menu-toggle__label").textContent = open ? "Close" : "Menu";
      nav.classList.toggle("is-open", open);
      header.classList.toggle("menu-open", open);
    }

    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    $$("[data-nav]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href").slice(1);
        var target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        setMenu(false);
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        history.replaceState(null, "", id === "home" ? location.pathname + location.search : "#" + id);
      });
    });

    document.addEventListener("click", function (e) {
      if (nav.classList.contains("is-open") && !e.target.closest(".site-header")) setMenu(false);
    });

    function onScroll() {
      header.classList.toggle("is-solid", window.scrollY > window.innerHeight * 0.75);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if ("IntersectionObserver" in window) {
      var links = $$(".site-nav a");
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (l) {
            l.classList.toggle("is-active", l.getAttribute("href") === "#" + entry.target.id);
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      ["home", "work", "about", "contact"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) spy.observe(el);
      });
    }
  }

  /* ------------------------------------------------------------------
     Scroll reveal
  ------------------------------------------------------------------ */
  function bindReveal() {
    var els = $$(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var t = entry.target;
          t.classList.add("is-visible");
          io.unobserve(t);
          setTimeout(function () { t.style.transitionDelay = ""; }, 1200);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    els.forEach(function (el, i) {
      // Small stagger for elements that enter together
      if (el.parentElement && el.parentElement.id === "project-grid") {
        el.style.transitionDelay = (Array.prototype.indexOf.call(el.parentElement.children, el) % 2) * 120 + "ms";
      }
      io.observe(el);
    });
  }

  /* ------------------------------------------------------------------ */
  fillText();
  renderCards();
  renderFilters();
  bindNav();
  bindProjects();
  bindReveal();
})();
