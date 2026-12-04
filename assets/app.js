/* Kampagnenfeuerwerk · Portal-Pilot · Interaktionen (Demo, ohne Server) */
(function () {
  "use strict";

  /* ---------- Mobile Navigation ---------- */
  var burger = document.querySelector(".nav-burger");
  var links = document.querySelector(".nav-links");
  if (burger && links) {
    burger.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- Countdown bis Kampagnenstart ---------- */
  var cd = document.querySelector("[data-countdown]");
  if (cd) {
    var target = new Date(cd.getAttribute("data-countdown") + "T09:00:00");
    var cells = {
      d: cd.querySelector("[data-cd=d]"),
      h: cd.querySelector("[data-cd=h]"),
      m: cd.querySelector("[data-cd=m]")
    };
    var tick = function () {
      var diff = target - new Date();
      if (diff < 0) diff = 0;
      var d = Math.floor(diff / 864e5);
      var h = Math.floor(diff % 864e5 / 36e5);
      var m = Math.floor(diff % 36e5 / 6e4);
      if (cells.d) cells.d.textContent = d;
      if (cells.h) cells.h.textContent = h;
      if (cells.m) cells.m.textContent = m;
    };
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- Staffel-Auswahl (Kampagnenseite) ---------- */
  var tiers = document.querySelectorAll(".tier");
  tiers.forEach(function (t) {
    t.addEventListener("click", function () {
      tiers.forEach(function (x) { x.classList.remove("selected"); });
      t.classList.add("selected");
      var r = t.querySelector("input[type=radio]");
      if (r) r.checked = true;
      var chosen = document.querySelector("[data-chosen-tier]");
      if (chosen) chosen.textContent = t.getAttribute("data-tier-label") || "";
    });
  });

  /* ---------- Buchungs-Dialog ---------- */
  var modalBack = document.getElementById("buchung-modal");
  var openBtns = document.querySelectorAll("[data-open-booking]");
  openBtns.forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.preventDefault();
      if (modalBack) {
        modalBack.classList.add("open");
        var first = modalBack.querySelector("input");
        if (first) first.focus();
      }
    });
  });
  if (modalBack) {
    modalBack.addEventListener("click", function (e) {
      if (e.target === modalBack) modalBack.classList.remove("open");
    });
    var closeX = modalBack.querySelector(".close-x");
    if (closeX) closeX.addEventListener("click", function () { modalBack.classList.remove("open"); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") modalBack.classList.remove("open");
    });
    var form = modalBack.querySelector("form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        form.style.display = "none";
        var ok = modalBack.querySelector(".success");
        if (ok) ok.style.display = "block";
      });
    }
  }

  /* ---------- Schulungs-Fortschritt (localStorage-Demo) ---------- */
  var MODS = ["m1", "m2", "m3", "m4"];
  var store = {
    get: function () {
      try { return JSON.parse(localStorage.getItem("kw-schulung") || "{}"); }
      catch (e) { return {}; }
    },
    set: function (v) { localStorage.setItem("kw-schulung", JSON.stringify(v)); }
  };

  function renderSchulung() {
    var state = store.get();
    var done = 0;
    MODS.forEach(function (id) {
      var el = document.querySelector('[data-module="' + id + '"]');
      if (!el) return;
      var isDone = !!state[id];
      if (isDone) done++;
      var status = el.querySelector(".m-status");
      var btn = el.querySelector("[data-toggle-module]");
      if (status) {
        status.textContent = isDone ? "Abgeschlossen" : "Offen";
        status.className = "m-status " + (isDone ? "done" : "open");
      }
      if (btn) btn.textContent = isDone ? "Zurücksetzen" : "Als absolviert markieren";
    });
    var pct = Math.round(done / MODS.length * 100);
    var pctEl = document.querySelector("[data-own-pct]");
    var barEl = document.querySelector("[data-own-bar]");
    if (pctEl) pctEl.textContent = pct + " %";
    if (barEl) barEl.style.width = pct + "%";
    var state2 = document.querySelector("[data-own-state]");
    if (state2) {
      state2.textContent = pct === 100
        ? "Schulung vollständig. Dein Kampagnenplatz ist gesichert."
        : "Noch " + (MODS.length - done) + " von " + MODS.length + " Modulen bis zur Kampagnenfreigabe.";
    }
  }

  document.querySelectorAll("[data-toggle-module]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.closest("[data-module]").getAttribute("data-module");
      var state = store.get();
      state[id] = !state[id];
      store.set(state);
      renderSchulung();
    });
  });
  if (document.querySelector("[data-module]")) renderSchulung();

  /* ---------- Dashboard: Posting-Demo ---------- */
  document.querySelectorAll("[data-post-now]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      btn.textContent = "Geplant ✓";
      btn.disabled = true;
      btn.classList.remove("btn-primary");
      btn.classList.add("btn-ghost");
    });
  });
})();
