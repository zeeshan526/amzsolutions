/* AMZ Website Admin prototype: every screen, list and control is interactive, but nothing
   is saved anywhere. Edits update the page in place and raise the "unsaved changes" bar;
   Save & Publish just confirms with a toast. */
(function () {
  "use strict";
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var initials = function (name) { return (name || "?").replace(/[^A-Za-z ]/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0].toUpperCase(); }).join("") || "?"; };

  /* ---------- airflow lines into every blueprint block ---------- */
  var tpl = $("#flow-tpl");
  function decorate(root) { $$(".bp", root).forEach(function (b) { if (!b.querySelector("svg")) b.appendChild(tpl.content.cloneNode(true)); }); }
  decorate(document);

  /* ---------- greeting ---------- */
  var h = new Date().getHours();
  $("#greet").textContent = h < 12 ? "Good Morning" : h < 18 ? "Good Afternoon" : "Good Evening";

  /* ---------- toasts (with optional Undo) ---------- */
  function toast(title, text, undo) {
    var el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = '<span class="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><div><b></b><span></span></div>';
    // Scope to the text block: a bare "div span" would also match the icon span.
    el.querySelector(":scope > div > b").textContent = title;
    el.querySelector(":scope > div > span").textContent = text;
    if (undo) {
      var u = document.createElement("button");
      u.className = "undo"; u.type = "button"; u.textContent = "Undo";
      u.addEventListener("click", function () { undo(); el.remove(); toast("Restored", "The item is back where it was."); });
      el.appendChild(u);
    }
    $("#toasts").appendChild(el);
    setTimeout(function () { el.classList.add("out"); setTimeout(function () { el.remove(); }, 300); }, undo ? 6000 : 3600);
  }

  /* ---------- unsaved-changes bar ---------- */
  function dirty() { if (document.body.dataset.screen === "app") $("#savebar").classList.add("show"); }
  function hideSave() { $("#savebar").classList.remove("show"); }
  $(".content").addEventListener("input", dirty);
  $("#save").addEventListener("click", function () { hideSave(); toast("Saved and published", "Live on amzenergysystems.com in about a minute."); });
  $("#discard").addEventListener("click", function () { hideSave(); toast("Changes discarded", "Everything is back to the last saved version."); });

  /* ---------- router ---------- */
  var SCREENS = ["overview", "text", "testimonials", "partners", "photos", "sections", "linecard", "footer"];
  function route() {
    var k = (location.hash || "").replace("#", "") || "login";
    document.body.classList.remove("nav-open");
    closeOverlay();
    if (SCREENS.indexOf(k) < 0) { document.body.dataset.screen = "login"; hideSave(); return; }
    document.body.dataset.screen = "app";
    $$(".screen").forEach(function (s) { s.classList.toggle("is-active", s.id === "screen-" + k); });
    $$("[data-nav]").forEach(function (a) { if (a.dataset.nav === k) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    window.scrollTo(0, 0);
  }
  function go(k) { if (location.hash !== "#" + k) location.hash = "#" + k; else route(); }
  window.addEventListener("hashchange", route);

  /* ---------- sign in ---------- */
  $("#login-form").addEventListener("submit", function (e) { e.preventDefault(); go("overview"); toast("Signed in", "Welcome back to the website admin."); });
  $("#pw-toggle").addEventListener("click", function () { var i = $("#pw"), s = i.type === "password"; i.type = s ? "text" : "password"; this.setAttribute("aria-label", s ? "Hide password" : "Show password"); });
  $("#menu-btn").addEventListener("click", function () { document.body.classList.toggle("nav-open"); });

  /* ---------- live bindings + counters (for static fields) ---------- */
  function bindOutputs(root) {
    $$("[data-bind]", root).forEach(function (inp) {
      if (inp._bound) return; inp._bound = true;
      inp.addEventListener("input", function () { syncBind(inp); });
    });
  }
  function syncBind(inp) {
    // Optional footer rows (phone, email) only show once filled in, as on the site.
    var row = document.querySelector('[data-row="' + inp.dataset.bind + '"]');
    if (row) row.hidden = !inp.value.trim();
    $$('[data-out="' + inp.dataset.bind + '"]').forEach(function (o) {
      var v = inp.value.trim();
      if (!v && o.dataset.empty) { o.textContent = o.dataset.empty; o.classList.add("empty"); }
      else { o.textContent = v; o.classList.remove("empty"); }
    });
  }
  function bindCounters(root) {
    $$("[data-count]", root).forEach(function (c) {
      var f = document.getElementById(c.dataset.count); if (!f) return;
      var max = +c.dataset.max;
      var upd = function () { var n = f.value.length; c.textContent = n + " / " + max; c.className = "counter" + (n > max ? " over" : n > max * 0.85 ? " warn" : ""); };
      if (!f._counted) { f.addEventListener("input", upd); f._counted = true; }
      f._upd = upd; upd();
    });
  }
  bindOutputs(document); bindCounters(document);

  /* ============================== PAGE TEXT ============================== */
  var SECTIONS = [
    { id: "hero", name: "Hero", anchor: "", tone: "light", fields: [], items: { label: "Video Scenes", kind: "scene", list: [
      { eyebrow: "", title: "Making Buildings and Communities Better", text: "High-efficiency HVAC solutions that reduce the carbon footprint of the built environment across Eastern Pennsylvania, South Jersey, and Delaware." },
      { eyebrow: "High-Rise Commercial Offices", title: "Chiller Plants", text: "High-efficiency chilled water plants for commercial office towers, selected for part-load efficiency, reliability and a long service life." },
      { eyebrow: "Healthcare", title: "Custom Air Handlers", text: "We design and support air handling unit installations, from catalogue to fully custom, to deliver consistent airflow, comfort, and indoor air quality." },
      { eyebrow: "Data Centers", title: "Mission-Critical Cooling", text: "A wide range of solutions for mission-critical and hyperscale cooling, built to reduce energy use and achieve the lowest power usage effectiveness (PUE)." },
      { eyebrow: "Education", title: "Cooling Towers", text: "Efficient, reliable cooling towers, with installation services and utility incentive support that help schools invest in energy-saving upgrades." } ] } },
    { id: "services", name: "Technologies & Services", anchor: "#services", tone: "light", fields: [
      { k: "eyebrow", label: "Small Label Above the Heading", v: "Technologies & Services" },
      { k: "title", label: "Heading", v: "Better Systems. Support at Every Step.", max: 70 } ], items: { label: "Service Cards", list: [
      { title: "Products by System Type", text: "Find efficient heating, cooling, ventilation and heat recovery equipment for your building’s system requirements." },
      { title: "Products by Manufacturer", text: "Explore our manufacturer partners and the HVAC technologies they bring to commercial and industrial projects." },
      { title: "Installation Services", text: "Bring your project from specification to operation with coordinated installation, clear communication and start-up support." },
      { title: "Utility Incentive Management", text: "Identify eligible utility incentives and coordinate assessments, applications and documentation alongside your equipment upgrade." } ] } },
    { id: "work", name: "How We Work", anchor: "#positioning", tone: "light", fields: [
      { k: "eyebrow", label: "Small Label Above the Heading", v: "How We Work" },
      { k: "title", label: "Heading", v: "From Spec Sheet to Start-Up", max: 70 } ], items: { label: "The Three Steps", kind: "steps", list: [
      { title: "Send Drawings", sub: "Share the Load", text: "Send drawings, specs or a rough scope. Our engineering sales associates review it same-week." },
      { title: "Receive Selection", sub: "Get the Selection", text: "We match the right manufacturer and equipment to the application, budget and schedule." },
      { title: "Install & Startup Support", sub: "Build with Support", text: "Submittals, start-up coordination and post-install support from a rep who stays on the job." } ] } },
    { id: "industries", name: "Industries", anchor: "#verticals", tone: "light", fields: [
      { k: "eyebrow", label: "Small Label Above the Heading", v: "Markets We Serve" },
      { k: "title", label: "Heading", v: "Many Industries, Many Solutions", max: 60 },
      { k: "lede", label: "Intro Line", v: "The equipment overlaps. The constraints do not, and the constraint is what decides the selection.", max: 140, area: true } ], items: { label: "Industry Tiles", list: [
      { title: "Data Centers", text: "Efficiency at partial load, honest redundancy and rack densities that keep climbing." },
      { title: "Hospitals", text: "Pressure control, filtration and infection control on floors that can’t shut down." },
      { title: "High-Rise Office & Residential", text: "Staged replacement without emptying the building." },
      { title: "Schools", text: "Healthy air, quiet classrooms and a hard summer-shutdown window." },
      { title: "Industrial & Manufacturing", text: "Electrification, high-bay heating and heat recovery, planned around production." } ] } },
    { id: "why", name: "AMZ Specifier", anchor: "#engineers", tone: "dark", note: "The button opens the AMZ Specifier in a new tab. The same link is used by “AMZ Specifier” in the site menu.", fields: [
      { k: "eyebrow", label: "Small Label Above the Heading", v: "For the Design Community" },
      { k: "title", label: "Heading", v: "AMZ Specifier – Design & Select HVAC Equipment", max: 60 },
      { k: "btn", label: "Button Label", v: "Open the AMZ Specifier", max: 30 },
      { k: "link", label: "Button Link (Specifier Address)", v: "https://amz-staging-web.onrender.com/login" } ] },
    { id: "linecard", name: "Our Line Card", anchor: "#partners", tone: "light", note: "The manufacturers themselves are edited in Manufacturers. They show A to Z automatically.", fields: [
      { k: "eyebrow", label: "Small Label Above the Heading", v: "Premier Partners" },
      { k: "title", label: "Heading", v: "Our Line Card", max: 40 },
      { k: "lede", label: "Intro Line", v: "The manufacturers we represent most often, and what we specify them for. Every line links straight to the product pages and selection data.", max: 180, area: true } ] },
    { id: "words", name: "In Their Words", anchor: "#testimonials", tone: "light", note: "The quotes themselves are edited in Testimonials.", fields: [
      { k: "eyebrow", label: "Small Label Above the Heading", v: "In Their Words" },
      { k: "title", label: "Heading", v: "Every Side of the Work", max: 50 } ] },
    { id: "impact", name: "Social Impact", anchor: "#impact", tone: "light", note: "The photos and captions are edited in Community Photos.", fields: [
      { k: "eyebrow", label: "Small Label Above the Heading", v: "Social Impact" },
      { k: "title", label: "Heading", v: "Commitment to Community Outreach", max: 70 } ] },
    { id: "contact", name: "Contact", anchor: "#contact", tone: "blue", fields: [
      { k: "title", label: "Heading", v: "Tell Us What the Building Is Doing", max: 50 },
      { k: "lede", label: "Intro Line", v: "We’ll come and measure.", max: 80 } ], items: { label: "The Three Steps", numbered: true, list: [
      { title: "You Describe the Symptom", text: "The system, the space and roughly when it started." },
      { title: "We Reply by Email", text: "With the questions we need answered before a visit." },
      { title: "We Come and Measure", text: "On site, with the readings shared back to you." } ] } }
  ];
  var current = "work";
  var edited = {};

  function renderNav() {
    var q = $("#text-filter").value.trim().toLowerCase();
    $("#text-nav").innerHTML = SECTIONS.filter(function (s) { return !q || s.name.toLowerCase().indexOf(q) > -1; }).map(function (s) {
      return '<a href="#text" data-sec="' + s.id + '"' + (s.id === current ? ' aria-current="true"' : "") + ">" + esc(s.name) + (edited[s.id] ? ' <span class="chip amber">Edited</span>' : "") + "</a>";
    }).join("") || '<p class="hint" style="padding:8px 12px">No section matches.</p>';
  }
  $("#text-filter").addEventListener("input", renderNav);
  $("#text-nav").addEventListener("click", function (e) {
    var a = e.target.closest("[data-sec]"); if (!a) return;
    e.preventDefault(); current = a.dataset.sec; renderNav(); renderEditor(); renderPreview();
  });

  function field(id, label, value, opts) {
    opts = opts || {};
    var counter = opts.max ? ' <span class="counter" data-count="' + id + '" data-max="' + opts.max + '"></span>' : "";
    var ctl = opts.area
      ? '<textarea class="textarea" id="' + id + '" rows="' + (opts.rows || 2) + '" style="min-height:70px">' + esc(value) + "</textarea>"
      : '<input class="input" id="' + id + '" value="' + esc(value) + '">';
    return '<div class="field"><label class="label" for="' + id + '">' + esc(label) + counter + "</label>" + ctl + (opts.hint ? '<span class="hint">' + opts.hint + "</span>" : "") + "</div>";
  }

  function renderEditor() {
    var s = SECTIONS.find(function (x) { return x.id === current; });
    var html = "";
    if (s.fields.length) {
      html += '<div class="card card-pad"><div class="cardhead"><div><h2>Section Heading</h2><p class="sub">Shown at the top of the ' + esc(s.name) + " section.</p></div></div><div class=\"stack\" style=\"gap:14px\">";
      s.fields.forEach(function (f) {
        html += field("f-" + f.k, f.label, f.v, { max: f.max, area: f.area, hint: f.k === "title" ? "Titles follow APA style: short words like “by”, “for” and “the” stay lowercase." + (f.area ? " Press Enter for a line break." : "") : "" });
      });
      html += "</div></div>";
    }
    if (s.items) {
      html += '<div class="card card-pad"><div class="cardhead"><div><h2>' + esc(s.items.label) + '</h2><p class="sub">Keep descriptions short so the cards stay even.</p></div></div><div class="steps-edit">';
      s.items.list.forEach(function (it, i) {
        html += '<details class="step-edit"' + (i === 0 ? " open" : "") + '><summary><span><span class="n">' + (i + 1) + '</span><span data-sum="' + i + '">' + esc(it.title) + '</span></span><svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></summary><div class="body">' +
          (s.items.kind === "scene" ? field("i" + i + "-eyebrow", "Small Label", it.eyebrow) : "") +
          field("i" + i + "-title", s.items.kind === "scene" ? "Heading" : "Title", it.title) +
          (it.sub !== undefined ? field("i" + i + "-sub", "Subtitle", it.sub) : "") +
          field("i" + i + "-text", "Description", it.text, { area: true, rows: 3, max: s.items.kind === "scene" ? 170 : 140 }) + "</div></details>";
      });
      html += "</div></div>";
    }
    if (s.note) html += '<p class="hint" style="margin:0">' + esc(s.note) + "</p>";
    $("#text-editor").innerHTML = html;
    $("#text-seeon").href = "https://www.amzenergysystems.com/" + s.anchor;
    bindCounters($("#text-editor"));
    $$("#text-editor input, #text-editor textarea").forEach(function (el) {
      el.addEventListener("input", function () {
        var m = el.id.match(/^i(\d+)-(\w+)$/);
        if (m) { s.items.list[+m[1]][m[2]] = el.value; if (m[2] === "title") { var sum = $('[data-sum="' + m[1] + '"]'); if (sum) sum.textContent = el.value; } }
        else { var k = el.id.replace("f-", ""); s.fields.forEach(function (f) { if (f.k === k) f.v = el.value; }); }
        if (!edited[s.id]) { edited[s.id] = true; renderNav(); }
        renderPreview();
      });
    });
  }

  function renderPreview() {
    var s = SECTIONS.find(function (x) { return x.id === current; });
    var get = function (k) { var f = s.fields.find(function (x) { return x.k === k; }); return f ? f.v : ""; };
    var box = $("#site-prev");
    box.classList.remove("dark", "blue");
    if (s.tone !== "light") box.classList.add(s.tone);
    var html = "";
    if (s.id === "hero") {
      html = '<p class="eyebrow">Hero Video · ' + s.items.list.length + " Scenes</p>" + s.items.list.map(function (it) {
        return '<div class="hero-prev">' + (it.eyebrow ? "<small>" + esc(it.eyebrow.toUpperCase()) + "</small>" : "") + "<strong>" + esc(it.title) + "</strong><span>" + esc(it.text) + "</span></div>";
      }).join("");
    } else {
      if (get("eyebrow")) html += '<p class="eyebrow">' + esc(get("eyebrow")) + "</p>";
      html += "<h3>" + esc(get("title")) + "</h3>";
      if (get("lede")) html += '<p class="lede">' + esc(get("lede")) + "</p>";
      if (get("btn")) html += '<span class="pbtn">' + esc(get("btn")) + "<i>↗</i></span>";
      if (s.items) {
        html += '<div class="cards' + (s.items.kind === "steps" ? " cards--steps" : "") + '">' + s.items.list.map(function (it, i) {
          return '<div class="scard">' + (s.items.numbered ? "<b>" + String(i + 1).padStart(2, "0") + "</b>" : "") + "<strong>" + esc(it.title) + "</strong>" + (it.sub ? "<em>" + esc(it.sub) + "</em>" : "") + "<span>" + esc(it.text) + "</span></div>";
        }).join("") + "</div>";
      }
    }
    box.innerHTML = html;
  }
  $$("[data-size]").forEach(function (b) { b.addEventListener("click", function () {
    $$("[data-size]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    $("#site-prev").classList.toggle("mobile", b.dataset.size === "mobile");
  }); });
  renderNav(); renderEditor(); renderPreview();

  /* ============================== SWITCHES ============================== */
  document.addEventListener("click", function (e) {
    var sw = e.target.closest(".switch"); if (!sw) return;
    var on = sw.getAttribute("aria-checked") !== "true";
    sw.setAttribute("aria-checked", on);
    var item = sw.closest(".sitem");
    if (item) {
      item.classList.toggle("is-off", !on);
      var ch = item.querySelector(".chip.amber");
      if (on && ch) ch.remove();
      if (!on && !ch && item.closest("#order")) { var c = document.createElement("span"); c.className = "chip amber"; c.textContent = "Hidden"; sw.before(c); }
    }
    if (sw.id === "sec-switch") setSectionVisible(on);
    if (sw.closest("#order")) { drawWire(); if (item && item.dataset.key === "In Their Words") setSectionVisible(on, true); }
    dirty();
  });
  // The "In Their Words" switch on Testimonials and its row in Section Order stay in step.
  function setSectionVisible(on, fromOrder) {
    var sw = $("#sec-switch"); sw.setAttribute("aria-checked", on);
    $("#sec-text").textContent = on ? "Visible on the homepage. Switch off to hide it without deleting anything." : "Hidden right now. Your quotes are kept here until you switch it on.";
    var c = $("#sec-chip"); c.className = "chip " + (on ? "green" : "amber"); c.innerHTML = '<span class="d"></span>' + (on ? "Visible" : "Hidden");
    var alert = $('[data-nav="testimonials"] .alert'); if (alert) alert.style.display = on ? "none" : "";
    if (!fromOrder) {
      var row = $('#order [data-key="In Their Words"]');
      if (row) { var rs = row.querySelector(".switch"); rs.setAttribute("aria-checked", on); row.classList.toggle("is-off", !on); var ch = row.querySelector(".chip.amber"); if (on && ch) ch.remove(); if (!on && !ch) { var nc = document.createElement("span"); nc.className = "chip amber"; nc.textContent = "Hidden"; rs.before(nc); } drawWire(); }
    }
  }

  /* choice chips */
  document.addEventListener("click", function (e) { var c = e.target.closest(".choice"); if (c) c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") !== "true"); });

  /* ============================== DRAG & DROP ============================== */
  $$("[data-sortable]").forEach(function (list) {
    var dragged = null;
    list.addEventListener("dragstart", function (e) { dragged = e.target.closest("[draggable]"); if (!dragged) return; dragged.classList.add("dragging"); e.dataTransfer.effectAllowed = "move"; try { e.dataTransfer.setData("text/plain", ""); } catch (x) {} });
    list.addEventListener("dragend", function () { if (dragged) dragged.classList.remove("dragging"); $$(".drop-target", list).forEach(function (x) { x.classList.remove("drop-target"); }); dragged = null; renumber(list); if (list.id === "order") drawWire(); dirty(); });
    list.addEventListener("dragover", function (e) { e.preventDefault(); var t = e.target.closest("[draggable]"); $$(".drop-target", list).forEach(function (x) { x.classList.remove("drop-target"); }); if (t && t !== dragged) t.classList.add("drop-target"); });
    list.addEventListener("drop", function (e) { e.preventDefault(); var t = e.target.closest("[draggable]"); if (t && dragged && t !== dragged) { var items = $$("[draggable]", list); if (items.indexOf(dragged) < items.indexOf(t)) t.after(dragged); else t.before(dragged); } });
  });
  function renumber(list) { $$("[draggable]", list).forEach(function (it, i) { var p = it.querySelector(".pos,.badge"); if (p) p.textContent = i + 1; }); }

  /* generic delete with Undo */
  function removeWithUndo(el, label) {
    var parent = el.parentNode, next = el.nextSibling;
    el.remove(); renumberAll(); dirty();
    toast(label + " removed", "It will be gone from the site when you save.", function () { parent.insertBefore(el, next); renumberAll(); });
  }
  function renumberAll() { $$("[data-sortable]").forEach(renumber); countPhotos(); countPartners(); drawWire(); }

  /* ============================== OVERLAYS ============================== */
  var scrim = $("#scrim"), openEl = null, back = null;
  function openOverlay(id) {
    closeOverlay();
    openEl = document.getElementById(id); back = document.activeElement;
    openEl.classList.add("open"); scrim.classList.add("open");
    setTimeout(function () { var f = openEl.querySelector("input:not([type=file]),textarea"); if (f) f.focus(); }, 250);
  }
  function closeOverlay() { if (!openEl) return; openEl.classList.remove("open"); scrim.classList.remove("open"); openEl = null; if (back && back.focus) back.focus(); }
  document.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeOverlay(); });
  scrim.addEventListener("click", closeOverlay);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeOverlay(); hideResults(); } });

  /* ============================== TESTIMONIALS ============================== */
  var qEditing = null;
  function quoteRow(d) {
    var li = document.createElement("li");
    li.className = "sitem"; li.draggable = true;
    li.innerHTML = '<span class="grip" aria-hidden="true">⋮⋮</span><span class="pos"></span><span class="sthumb"></span><span class="stitle"><b></b><span></span></span><span class="sacts"><span class="chip grey"></span><button class="switch" role="switch" aria-checked="true" aria-label="Show this quote"></button><button class="icon-btn" data-edit-quote aria-label="Edit"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/></svg></button></span>';
    fillQuoteRow(li, d); return li;
  }
  function fillQuoteRow(li, d) {
    li.dataset.quote = d.quote; li.dataset.role = d.role; li.dataset.photo = d.photo || "";
    li.querySelector(".stitle b").textContent = d.name;
    li.querySelector(".stitle span").textContent = "“" + d.quote + "”";
    li.querySelector(".chip.grey").textContent = d.role.split("·").pop().trim();
    var th = li.querySelector(".sthumb"); th.innerHTML = d.photo ? '<img src="' + d.photo + '" alt="">' : esc(initials(d.name));
  }
  // Seed full quotes onto the existing rows.
  var QUOTES = [
    ["They caught a pump-head error in our submittal review before it went to the field. That call saved us a week of rework.", "Project manager · office tower retrofit"],
    ["I get the selection with the part-load data and the sound power attached, and a straight answer on what was modelled.", "Consulting engineer · healthcare practice"],
    ["We replaced the plant over two summers without closing a floor, and I was handed the commissioning readings rather than a promise.", "Director of facilities · multi-tenant portfolio"],
    ["They scoped the whole job around our summer window and hit it. The classrooms were quieter than the units we took out.", "K-12 district · four campuses"],
    ["They showed us the worst-hour case before we signed, not after. The redundancy we bought is the redundancy we have.", "Data centre operator"],
    ["Pressure relationships held through the phasing, and every reading was documented for the inspection.", "Hospital campus"]
  ];
  $$("#quotes .sitem").forEach(function (li, i) {
    li.dataset.quote = QUOTES[i][0]; li.dataset.role = QUOTES[i][1];
    var btn = li.querySelector("[data-open]"); btn.removeAttribute("data-open"); btn.setAttribute("data-edit-quote", "");
  });
  function openQuote(li) {
    qEditing = li || null;
    var d = li ? { name: li.querySelector(".stitle b").textContent, quote: li.dataset.quote, role: li.dataset.role, photo: li.dataset.photo } : { name: "", quote: "", role: "", photo: "" };
    $("#dq-h").textContent = li ? "Edit Testimonial" : "Add Testimonial";
    $("#q-delete").style.visibility = li ? "visible" : "hidden";
    $("#q-save").textContent = li ? "Save Testimonial" : "Add Testimonial";
    $("#q-text").value = d.quote; $("#q-name").value = d.name; $("#q-role").value = d.role; $("#q-video").value = "";
    $("#q-photo").value = ""; $("#q-photo")._url = d.photo || "";
    ["#q-text", "#q-name", "#q-role"].forEach(function (s) { syncBind($(s)); });
    $("#q-text")._upd && $("#q-text")._upd();
    paintQuoteThumbs();
    openOverlay("drawer-quote");
  }
  function paintQuoteThumbs() {
    var url = $("#q-photo")._url, ini = esc(initials($("#q-name").value));
    ["#q-thumb", "#q-thumb-sm"].forEach(function (s) { $(s).innerHTML = url ? '<img src="' + url + '" alt="">' : ini; });
  }
  $("#q-name").addEventListener("input", paintQuoteThumbs);
  $("#q-photo").addEventListener("change", function () { var f = this.files[0]; if (f) { this._url = URL.createObjectURL(f); paintQuoteThumbs(); } });
  document.addEventListener("click", function (e) {
    var ed = e.target.closest("[data-edit-quote]"); if (ed) { e.preventDefault(); openQuote(ed.closest(".sitem")); }
    if (e.target.closest("[data-new]")) { e.preventDefault(); openQuote(null); }
  });
  $("#q-save").addEventListener("click", function () {
    var d = { name: $("#q-name").value.trim(), quote: $("#q-text").value.trim(), role: $("#q-role").value.trim(), photo: $("#q-photo")._url };
    if (!d.name || !d.quote) { toast("Add a quote and a name", "Both are needed before the testimonial can be saved."); return; }
    if (qEditing) fillQuoteRow(qEditing, d); else { $("#quotes").appendChild(quoteRow(d)); }
    renumber($("#quotes")); closeOverlay(); dirty();
    toast(qEditing ? "Testimonial updated" : "Testimonial added", "Press Save & Publish to put it live.");
  });
  $("#q-delete").addEventListener("click", function () { if (!qEditing) return; var li = qEditing; closeOverlay(); removeWithUndo(li, "Testimonial"); });

  /* ============================== MANUFACTURERS ============================== */
  // Every manufacturer on the site (from app/_lib/manufacturers.ts). Always shown A to Z,
  // as on the homepage ticker and Products by Manufacturer, so there is no manual ordering.
  var MFRS = [{"n": "ACE Heaters", "c": "Chillers & Boilers", "l": "/images/partners/ace-heaters.png", "w": "https://aceheaters.com/"}, {"n": "Aermec", "c": "Chillers & Boilers", "l": "/images/partners/aermec.png", "w": "https://aermec-na.com/"}, {"n": "American Cooling Tower", "c": "Heat Rejection & Heat Exchangers", "l": "/images/partners/american-cooling-tower.png", "w": "https://www.americancoolingtower.com/"}, {"n": "Blue Frontier", "c": "Humidity Control", "l": "/images/partners/blue-frontier.png", "w": "https://bluefrontierac.com/"}, {"n": "Compu-Aire", "c": "DX & Heat Recovery", "l": "/images/partners/compu-aire.png", "w": "https://www.compu-aire.com/"}, {"n": "Direct Coil", "c": "Coils, Dampers & Fans", "l": "/images/partners/direct-coil.png", "w": "https://directcoil.com/"}, {"n": "Dunham-Bush", "c": "Chillers & Boilers", "l": "/images/partners/dunham-bush.png", "w": "https://dbamericas.com/"}, {"n": "EB Air Control", "c": "Coils, Dampers & Fans", "l": "/images/partners/eb-air-control.png", "w": "https://ebaircontrol.com/"}, {"n": "Enertech", "c": "Heat Pumps", "l": "/images/partners/enertech.png", "w": "https://enertechusa.com/"}, {"n": "Engineered Air", "c": "Air Handlers & Fan Coils", "l": "/images/partners/engineered-air.png", "w": "https://www.engineeredair.com/"}, {"n": "Floaire", "c": "Coils, Dampers & Fans", "l": "/images/partners/floaire.png", "w": "https://www.floaire.com/"}, {"n": "Galletti", "c": "Heat Pumps", "l": "/images/partners/galletti.png", "w": "https://www.galletti-na.com/"}, {"n": "General Water Systems", "c": "Air and Water Treatment", "l": "/images/partners/general-water-systems.png", "w": ""}, {"n": "Go Fog", "c": "Air and Water Treatment", "l": "/images/partners/go-fog.png", "w": "https://www.gofoginc.com/"}, {"n": "Hisense VRF", "c": "VRF, Splits & VTACs", "l": "/images/partners/hisense.png", "w": "https://hisensecomfort.com/"}, {"n": "Innovative Air", "c": "Humidity Control", "l": "/images/partners/innovative-air.png", "w": "https://www.dehumidifiers.com/"}, {"n": "Kelvion", "c": "Heat Rejection & Heat Exchangers", "l": "/images/partners/kelvion.svg", "w": "https://www.kelvion.com/"}, {"n": "King Electric", "c": "Terminal Heating & Cooling", "l": "/images/partners/king-electric.png", "w": "https://king-electric.com/"}, {"n": "Mainstream Fans", "c": "Coils, Dampers & Fans", "l": "/images/partners/mainstream.svg", "w": "https://mainstream-corp.com/"}, {"n": "NEXGEN DOAS", "c": "DX & Heat Recovery", "l": "/images/partners/nexgen-doas.png", "w": "https://www.nexgendoas.com/"}, {"n": "Nu-Air", "c": "DX & Heat Recovery", "l": "/images/partners/nu-air.svg", "w": "https://nu-airventilation.com/"}, {"n": "Rosemex", "c": "Air Handlers & Fan Coils", "l": "/images/partners/rosemex.png", "w": "https://www.rosemex.com/"}, {"n": "S&P Fans", "c": "Coils, Dampers & Fans", "l": "/images/partners/sp-fans.svg", "w": "https://www.solerpalau-usa.com/"}, {"n": "Schwank", "c": "Terminal Heating & Cooling", "l": "/images/partners/schwank.svg", "w": "https://www.schwankgroup.com/"}, {"n": "Steamovap", "c": "Humidity Control", "l": "/images/partners/steamovap.svg", "w": "https://steamovap.com/"}, {"n": "Sterling HVAC", "c": "Terminal Heating & Cooling", "l": "/images/partners/sterling.svg", "w": "https://www.sterlinghvac.com/"}, {"n": "Superior Rex", "c": "Air Handlers & Fan Coils", "l": "/images/partners/superior-rex.png", "w": "https://www.superiorrex.com/"}, {"n": "Thermo2000", "c": "Chillers & Boilers", "l": "/images/partners/thermo2000.png", "w": "https://www.thermo2000.com/en/"}, {"n": "Thermoplus", "c": "DX & Heat Recovery", "l": "/images/partners/thermoplus.png", "w": "https://thermoplus.com/"}, {"n": "Unilux HVAC", "c": "Air Handlers & Fan Coils", "l": "/images/partners/unilux.png", "w": "https://uniluxhvac.com/"}, {"n": "Vents-US", "c": "Coils, Dampers & Fans", "l": "/images/partners/vents-us.svg", "w": "https://vents-us.com/"}, {"n": "Warren HVAC", "c": "Terminal Heating & Cooling", "l": "/images/partners/warren.png", "w": "https://www.warrenhvac.com/"}, {"n": "Wilo Pumps", "c": "Pumps", "l": "/images/partners/wilo.png", "w": "https://wilo.com/us/en_us/"}, {"n": "XNRGY", "c": "Air Handlers & Fan Coils", "l": "/images/partners/xnrgy.png", "w": "https://www.xnrgy.com/"}, {"n": "ZAMBA HVAC", "c": "Terminal Heating & Cooling", "l": "/images/partners/zamba.svg", "w": "https://www.zambahvac.com/"}];
  var EDIT_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/></svg>';
  function siteLabel(url) { return url ? url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "") + " \u2197" : "Add website"; }
  function mfrCard(m) {
    var li = document.createElement("li"); li.className = "lcard";
    li.innerHTML = '<div class="logo"></div><div class="info"><b></b><div class="chips"><span class="chip"></span></div><div class="acts"><a target="_blank" rel="noopener"></a><span><button class="icon-btn" data-open="modal-partner">' + EDIT_SVG + "</button></span></div></div>";
    fillCard(li, m.n, m.c, m.w, m.l ? "../../public" + m.l : "");
    return li;
  }
  function fillCard(li, name, cat, site, logo) {
    li.querySelector(".info b").textContent = name;
    li.querySelector(".chip").textContent = cat;
    var a = li.querySelector(".acts a"); a.dataset.href = site || ""; a.href = site || "#"; a.textContent = siteLabel(site);
    li.querySelector(".icon-btn").setAttribute("aria-label", "Edit " + name);
    var box = li.querySelector(".logo");
    box.innerHTML = logo ? '<img src="' + logo + '" alt="' + esc(name) + ' logo">' : '<span class="sthumb">' + esc(initials(name)) + "</span>";
  }
  function sortMfrs() {
    var ul = $("#partners");
    $$(".lcard", ul).sort(function (x, y) { return x.querySelector(".info b").textContent.localeCompare(y.querySelector(".info b").textContent); }).forEach(function (li) { ul.appendChild(li); });
  }
  function countPartners() {
    var n = $$("#partners .lcard").length;
    $$('[data-nav="partners"] .count').forEach(function (c) { c.textContent = n; });
    filterMfrs();
  }
  function filterMfrs() {
    var q = ($("#mfr-filter").value || "").trim().toLowerCase(), shown = 0, cards = $$("#partners .lcard");
    cards.forEach(function (li) {
      var hit = !q || li.textContent.toLowerCase().indexOf(q) > -1; li.hidden = !hit; if (hit) shown++;
    });
    $("#mfr-count").textContent = q ? shown + " of " + cards.length + " manufacturers" : cards.length + " manufacturers";
    $("#mfr-empty").hidden = shown > 0;
  }
  MFRS.forEach(function (m) { $("#partners").appendChild(mfrCard(m)); });
  $("#mfr-filter").addEventListener("input", filterMfrs);

  var pEditing = null;
  function logoPreview(src) { $("#m-logo-prev").innerHTML = src ? '<img src="' + src + '" alt="">' : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 16V4M7 9l5-5 5 5M4 20h16"/></svg>'; }
  function openPartner(card) {
    pEditing = card || null;
    $("#mp-h").textContent = card ? "Edit Manufacturer" : "Add a Manufacturer";
    $("#m-save").textContent = card ? "Save Changes" : "Add Manufacturer";
    $("#m-delete").style.display = card ? "" : "none";
    $("#m-hint").style.display = card ? "none" : "";
    $("#m-logo").value = "";
    if (card) {
      $("#m-name").value = card.querySelector(".info b").textContent;
      $("#m-site").value = card.querySelector(".acts a").dataset.href || "";
      $("#m-cat").value = card.querySelector(".chip").textContent;
      $("#m-logo")._url = card.querySelector(".logo img") ? card.querySelector(".logo img").getAttribute("src") : "";
    } else { $("#m-name").value = ""; $("#m-site").value = ""; $("#m-cat").selectedIndex = 0; $("#m-logo")._url = ""; }
    logoPreview($("#m-logo")._url);
    openOverlay("modal-partner");
  }
  $("#m-logo").addEventListener("change", function () { var f = this.files[0]; if (f) { this._url = URL.createObjectURL(f); logoPreview(this._url); } });
  document.addEventListener("click", function (e) {
    var b = e.target.closest('[data-open="modal-partner"]'); if (!b) return;
    e.preventDefault(); openPartner(b.closest(".lcard"));
  });
  $("#m-save").addEventListener("click", function () {
    var name = $("#m-name").value.trim(), site = $("#m-site").value.trim();
    if (!name) { toast("Add the manufacturer\u2019s name", "The name is shown under the logo."); return; }
    var card = pEditing || mfrCard({ n: name, c: "", w: "", l: "" });
    if (!pEditing) $("#partners").appendChild(card);
    fillCard(card, name, $("#m-cat").value, site, $("#m-logo")._url);
    sortMfrs(); countPartners(); closeOverlay(); dirty();
    toast(pEditing ? "Manufacturer updated" : "Manufacturer added", "Placed in A to Z order. Press Save & Publish to put it live.");
  });
  $("#m-delete").addEventListener("click", function () { if (!pEditing) return; var c = pEditing; closeOverlay(); removeWithUndo(c, c.querySelector(".info b").textContent); });

  /* ============================== PHOTOS ============================== */
  var phEditing = null, whereTab = "home";
  function countPhotos() {
    ["home", "about"].forEach(function (w) { var n = $$('#photos .pcard').filter(function (p) { return (p.dataset.where || "").split(" ").indexOf(w) > -1; }).length; $$('[data-count-where="' + w + '"]').forEach(function (c) { c.textContent = n; }); });
    $$('[data-nav="photos"] .count').forEach(function (c) { c.textContent = $$("#photos .pcard").length; });
  }
  function showTab(w) {
    whereTab = w;
    $$('.tabs [data-where]').forEach(function (t) { t.setAttribute("aria-selected", t.dataset.where === w); });
    $$("#photos .pcard").forEach(function (p) { p.hidden = (p.dataset.where || "").split(" ").indexOf(w) < 0; });
  }
  $$('.tabs [data-where]').forEach(function (t) { t.addEventListener("click", function () { showTab(t.dataset.where); }); });
  function photoCard(src, title) {
    var li = document.createElement("li"); li.className = "pcard"; li.draggable = true; li.dataset.where = whereTab === "about" ? "home about" : "home";
    li.innerHTML = '<div class="ph"><img alt=""><span class="chip amber alt-missing"><span class="d"></span>Needs Alt Text</span><div class="ov"><span class="grip" aria-hidden="true">⋮⋮</span><span class="row"><button class="icon-btn" data-edit-photo aria-label="Edit"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/></svg></button><button class="icon-btn danger" data-del-photo aria-label="Delete"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg></button></span></div></div><div class="cap"><b></b><span>Add a caption</span></div>';
    li.querySelector("img").src = src; li.querySelector(".cap b").textContent = title; return li;
  }
  // Wire the existing photo buttons to edit/delete.
  $$("#photos .pcard").forEach(function (p) {
    var e = p.querySelector("[data-open]"); if (e) { e.removeAttribute("data-open"); e.setAttribute("data-edit-photo", ""); }
    var d = p.querySelector(".icon-btn.danger"); if (d) d.setAttribute("data-del-photo", "");
  });
  $("#screen-photos .dropzone input").addEventListener("change", function () {
    [].slice.call(this.files).forEach(function (f) { $("#photos").prepend(photoCard(URL.createObjectURL(f), f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "))); });
    if (this.files.length) { renumberAll(); showTab(whereTab); dirty(); toast(this.files.length + " photo" + (this.files.length > 1 ? "s" : "") + " added", "Add a caption and alt text to each one."); }
    this.value = "";
  });
  function openPhoto(card) {
    phEditing = card; var img = card.querySelector(".ph img");
    $("#p-img").src = img.getAttribute("src"); $("#p-img").alt = img.alt;
    $("#p-replace").value = ""; $("#p-replace")._url = "";
    var fp = (card.dataset.focus || "50 50").split(" ");
    setFocus(+fp[0], +fp[1]);
    $("#p-title").value = card.querySelector(".cap b").textContent;
    var cap = card.querySelector(".cap span").textContent; $("#p-cap").value = cap === "Add a caption" ? "" : cap;
    $("#p-alt").value = img.getAttribute("alt") || "";
    $$("#drawer-photo [data-place]").forEach(function (c) { c.setAttribute("aria-pressed", (card.dataset.where || "").split(" ").indexOf(c.dataset.place) > -1); });
    $("#p-cap")._upd && $("#p-cap")._upd();
    openOverlay("drawer-photo");
  }
  document.addEventListener("click", function (e) {
    var ed = e.target.closest("[data-edit-photo]"); if (ed) { e.preventDefault(); openPhoto(ed.closest(".pcard")); return; }
    var del = e.target.closest("[data-del-photo]"); if (del) { e.preventDefault(); removeWithUndo(del.closest(".pcard"), "Photo"); return; }
    var card = e.target.closest(".pcard"); if (card && !e.target.closest("button")) openPhoto(card);
  });
  $("#p-save").addEventListener("click", function () {
    var c = phEditing; if (!c) return;
    c.querySelector(".cap b").textContent = $("#p-title").value.trim() || "Untitled photo";
    c.querySelector(".cap span").textContent = $("#p-cap").value.trim() || "Add a caption";
    var alt = $("#p-alt").value.trim(), img = c.querySelector(".ph img"); img.alt = alt;
    if ($("#p-replace")._url) img.src = $("#p-replace")._url;
    c.dataset.focus = focus.x + " " + focus.y;
    img.style.objectPosition = focus.x + "% " + focus.y + "%";
    var warn = c.querySelector(".alt-missing");
    if (alt && warn) warn.remove();
    if (!alt && !warn) { var w = document.createElement("span"); w.className = "chip amber alt-missing"; w.innerHTML = '<span class="d"></span>Needs Alt Text'; c.querySelector(".ph").appendChild(w); }
    var where = $$('#drawer-photo [data-place][aria-pressed="true"]').map(function (x) { return x.dataset.place; });
    c.dataset.where = where.join(" ");
    closeOverlay(); countPhotos(); showTab(whereTab); updateAltTodo(); dirty();
    toast("Photo updated", "Press Save & Publish to put it live.");
  });
  // Focus point: where the photo stays centred when the site crops it.
  var focus = { x: 50, y: 50 };
  function setFocus(x, y) {
    focus = { x: Math.round(x), y: Math.round(y) };
    var dot = $("#p-focus"); dot.style.left = focus.x + "%"; dot.style.top = focus.y + "%";
    var src = $("#p-img").getAttribute("src"), pos = focus.x + "% " + focus.y + "%";
    ["#p-img", "#p-crop-sq", "#p-crop-wide", "#p-crop-tall"].forEach(function (s) { var im = $(s); if (s !== "#p-img") im.src = src; im.style.objectPosition = pos; });
  }
  $("#p-stage").addEventListener("click", function (e) {
    if (e.target.closest(".pedit__bar")) return;
    var r = $("#p-img").getBoundingClientRect();
    setFocus((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100); dirty();
  });
  $("#p-center").addEventListener("click", function () { setFocus(50, 50); dirty(); });
  $("#p-replace").addEventListener("change", function () {
    var f = this.files[0]; if (!f) return;
    this._url = URL.createObjectURL(f); $("#p-img").src = this._url; setFocus(50, 50); dirty();
    toast("Photo replaced", "Set the focus point, then press Save Photo.");
  });
  $("#p-delete").addEventListener("click", function () { var c = phEditing; closeOverlay(); removeWithUndo(c, "Photo"); updateAltTodo(); });
  function updateAltTodo() {
    var n = $$("#photos .alt-missing").length, li = $('.todo a[href="#photos"]');
    if (!li) return; li = li.closest("li");
    if (!n) { li.style.display = "none"; return; }
    li.style.display = ""; li.querySelector("div").firstChild.textContent = n === 1 ? "1 photo needs alt text" : n + " photos need alt text";
  }

  /* ============================== SECTION ORDER ============================== */
  var DEFAULT_ORDER = $$("#order .sitem").map(function (li) { return li.dataset.key; });
  function drawWire() {
    var w = $("#wire"); if (!w) return;
    w.innerHTML = '<span class="hero">Hero Video</span>';
    $$("#order .sitem").forEach(function (it) { if (it.classList.contains("is-off")) return; var s = document.createElement("span"); s.textContent = it.dataset.key; if (it.dataset.tone === "dark") s.className = "dark"; w.appendChild(s); });
    var c = document.createElement("span"); c.className = "blue"; c.textContent = "Contact Form"; w.appendChild(c);
  }
  $("#reset-order").addEventListener("click", function () {
    var list = $("#order");
    DEFAULT_ORDER.forEach(function (k) { list.appendChild(list.querySelector('[data-key="' + k + '"]')); });
    renumber(list); drawWire(); dirty(); toast("Order reset", "Sections are back in the default order.");
  });
  drawWire();

  /* ============================== LINE CARD ============================== */
  var lcFile = $("#lc-file"), drop = $("#lc-drop"), prog = $("#lc-progress");
  ["dragenter", "dragover"].forEach(function (t) { drop.addEventListener(t, function () { drop.classList.add("over"); }); });
  ["dragleave", "drop"].forEach(function (t) { drop.addEventListener(t, function () { drop.classList.remove("over"); }); });
  function setLive(row) {
    var tb = $("#lc-history tbody");
    $$("tr", tb).forEach(function (tr) {
      var live = tr === row;
      tr.children[1].innerHTML = live ? '<span class="chip green"><span class="d"></span>Live</span>' : '<span class="chip grey">Previous</span>';
      tr.children[2].innerHTML = live ? "" : '<button class="btn btn-ghost btn-sm" data-restore>Restore</button>';
    });
    var name = row.querySelector(".hint").textContent, ver = row.querySelector("b").textContent;
    $("#screen-linecard h2[style]").textContent = "AMZ Line Card – " + ver;
    var meta = $$("#screen-linecard .meta b"); meta[0].textContent = name; meta[1].textContent = ver;
    $$(".stat b")[1].textContent = ver;
  }
  lcFile.addEventListener("change", function () {
    var f = lcFile.files[0]; if (!f) return;
    if (!/\.pdf$/i.test(f.name)) { toast("That isn’t a PDF", "Choose the line card as a PDF file."); lcFile.value = ""; return; }
    prog.style.display = "block"; var bar = prog.firstElementChild, p = 0;
    var t = setInterval(function () {
      p += 8 + Math.random() * 14; bar.style.width = Math.min(p, 100) + "%";
      if (p >= 100) { clearInterval(t); setTimeout(function () {
        prog.style.display = "none"; bar.style.width = "0";
        var d = new Date(), ver = d.toLocaleString("en-US", { month: "short" }) + ". " + d.getFullYear();
        var tr = document.createElement("tr"); tr.innerHTML = "<td><b></b><br><span class=\"hint\"></span></td><td></td><td style=\"text-align:right\"></td>";
        tr.querySelector("b").textContent = ver; tr.querySelector(".hint").textContent = f.name;
        $("#lc-history tbody").prepend(tr); setLive(tr);
        toast("Line card replaced", "Every download button now serves " + f.name + ".");
      }, 300); }
    }, 160);
    lcFile.value = "";
  });
  document.addEventListener("click", function (e) {
    var r = e.target.closest("[data-restore]"); if (!r) return;
    var row = r.closest("tr"); setLive(row); toast("Version restored", row.querySelector("b").textContent + " is the live line card again.");
  });
  $("#copy-link").addEventListener("click", function () {
    var t = $("#pub-link").textContent, b = this;
    if (navigator.clipboard) navigator.clipboard.writeText(t).catch(function () {});
    b.textContent = "Copied ✓"; setTimeout(function () { b.textContent = "Copy Link"; }, 1800);
  });

  /* ============================== FOOTER ============================== */
  $("#f-phone").addEventListener("input", function () {
    var li = $('.todo a[href="#footer"]'); if (li) li.closest("li").style.display = this.value.trim() ? "none" : "";
    var dot = $('[data-nav="footer"] .alert'); if (dot) dot.style.display = this.value.trim() ? "none" : "";
  });

  /* ============================== SEARCH ============================== */
  var results = $("#results"), sIn = $("#search"), active = -1;
  function index() {
    var out = [
      { t: "Overview", s: "Screen", go: "overview" }, { t: "Page Text", s: "Screen", go: "text" }, { t: "Testimonials", s: "Screen", go: "testimonials" },
      { t: "Manufacturers", s: "Screen", go: "partners" }, { t: "Community Photos", s: "Screen", go: "photos" }, { t: "Section Order", s: "Screen", go: "sections" },
      { t: "Line Card", s: "Screen", go: "linecard" }, { t: "Footer Details", s: "Screen", go: "footer" }, { t: "Phone Number", s: "Footer Details", go: "footer" }, { t: "Office Address", s: "Footer Details", go: "footer" }
    ];
    SECTIONS.forEach(function (x) { out.push({ t: x.name, s: "Page Text", go: "text", sec: x.id }); });
    $$("#partners .lcard .info b").forEach(function (b) { out.push({ t: b.textContent, s: "Manufacturer", go: "partners" }); });
    $$("#photos .pcard .cap b").forEach(function (b) { out.push({ t: b.textContent, s: "Community Photo", go: "photos" }); });
    $$("#quotes .stitle b").forEach(function (b) { out.push({ t: b.textContent, s: "Testimonial", go: "testimonials" }); });
    return out;
  }
  function hideResults() { results.hidden = true; active = -1; }
  function showResults() {
    var q = sIn.value.trim().toLowerCase(); if (!q) { hideResults(); return; }
    var hits = index().filter(function (x) { return x.t.toLowerCase().indexOf(q) > -1 || x.s.toLowerCase().indexOf(q) > -1; }).slice(0, 8);
    var r = sIn.getBoundingClientRect();
    results.style.left = r.left + "px"; results.style.top = r.bottom + 6 + "px"; results.style.width = r.width + "px";
    results.innerHTML = hits.length ? hits.map(function (x, i) { return '<a href="#' + x.go + '" data-i="' + i + '"' + (x.sec ? ' data-sec-go="' + x.sec + '"' : "") + ">" + esc(x.t) + "<small>" + esc(x.s) + "</small></a>"; }).join("") : "<p>No matches for “" + esc(sIn.value) + "”.</p>";
    results.hidden = false; active = -1;
  }
  sIn.addEventListener("input", showResults);
  sIn.addEventListener("focus", showResults);
  sIn.addEventListener("keydown", function (e) {
    var links = $$("a", results); if (!links.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); active = (active + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length; links.forEach(function (l, i) { l.classList.toggle("is-active", i === active); }); }
    if (e.key === "Enter") { e.preventDefault(); (links[active] || links[0]).click(); }
  });
  results.addEventListener("click", function (e) {
    var a = e.target.closest("a"); if (!a) return;
    if (a.dataset.secGo) { current = a.dataset.secGo; renderNav(); renderEditor(); renderPreview(); }
    sIn.value = ""; hideResults();
  });
  document.addEventListener("click", function (e) { if (!e.target.closest("#results") && e.target !== sIn) hideResults(); });
  document.addEventListener("keydown", function (e) { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); sIn.focus(); } });

  /* ---------- start ---------- */
  showTab("home"); countPhotos(); updateAltTodo();
  route();
})();
