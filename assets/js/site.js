/* Bilal Real Estate: the same engine as the Concept / Serop demos (tab routing, intro, media
   registry with blur-up, shortlist, WhatsApp forms, lightbox, Arabic ↔ English, schematic map),
   redesigned around his Instagram: Arabic first, poster cards that copy his post layout
   (blue-hour sky, gold rule, place and size), a tap-through "think twice" story, and a night map.
   Everything that shows text is drawn by a render function so a language switch can redraw it. */
{
  const MEDIA = window.BR_MEDIA || {};
  const LISTINGS = window.BR_LISTINGS || [];
  const STORY = window.BR_STORY || [];
  const C = window.BR_CONTACT || {};
  const I18N = window.BR_I18N;
  const tr = (s) => I18N.tr(s);
  const ar = () => I18N.lang === "ar";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduced = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wa = (text) => "https://wa.me/" + C.phone.wa + "?text=" + encodeURIComponent(text);
  const bySlug = (s) => LISTINGS.find((l) => l.slug === s) || null;
  const img = (id) => (id && MEDIA[id]) || null;
  const num = (n) => n.toLocaleString("en-US");
  const REGIONS = [...new Set(LISTINGS.map((l) => l.region))];
  const HELLO = "Hello Bilal, I'd like to know more about your properties.";
  const HOUSE = '<svg aria-hidden="true"><use href="#house"/></svg>';

  /* ---------- Formatting: his posts write sizes as "190 متر" ---------- */
  const area = (l) => num(l.area) + (ar() ? " متر" : " m²");
  const price = (l) => (l.price ? num(l.price) + "$" + (l.deal === "rent" ? " / " + tr("month") : "") : tr("Price on request"));
  const dealLabel = (l) => tr(l.deal === "rent" ? "For rent" : "For sale");

  /* ---------- Saved shortlist (this browser only) ---------- */
  let saved = new Set();
  try { saved = new Set(JSON.parse(localStorage.getItem("br-saved") || "[]")); } catch (e) {}
  const persist = () => { try { localStorage.setItem("br-saved", JSON.stringify([...saved])); } catch (e) {} };
  function syncSaved() {
    $$("[data-saved-count]").forEach((n) => (n.textContent = String(saved.size)));
    $$(".saved-link").forEach((a) => a.classList.toggle("has", saved.size > 0));
    $$("[data-heart]").forEach((b) => {
      const on = saved.has(b.dataset.heart);
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.setAttribute("aria-label", tr(on ? "Remove from saved" : "Save") + ": " + tr((bySlug(b.dataset.heart) || {}).title || ""));
    });
    const chip = $(".chip-saved"); if (chip) chip.textContent = tr("Saved") + " (" + saved.size + ")";
  }
  function heart(slug) {
    const b = el("button", "heart"); b.type = "button"; b.dataset.heart = slug;
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.1A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.8c0 5.5-7.5 10.1-7.5 10.1Z"/></svg>';
    return b;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-heart]"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const s = b.dataset.heart;
    saved.has(s) ? saved.delete(s) : saved.add(s);
    persist(); syncSaved();
    b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
    if (!$("#view-properties").hidden && filter.saved) renderResults();
  });

  /* ---------- Images: tiny blurred preview first, sharp WebP fades in ---------- */
  const warmed = new Set();
  function warm(src) { if (!src || warmed.has(src)) return; warmed.add(src); const i = new Image(); i.decoding = "async"; i.src = src; }
  function blurUp(host, im, m) {
    if (m.lqip) host.style.backgroundImage = 'url("' + m.lqip + '")';
    host.classList.add("blur-up");
    const done = () => host.classList.add("is-loaded");
    if (im.complete && im.naturalWidth) done(); else { im.addEventListener("load", done); im.addEventListener("error", done); }
  }
  function fill(host, id, opts) {
    opts = opts || {};
    const m = img(id); if (!m) return host;
    const im = document.createElement("img");
    im.src = opts.full ? m.src : m.thumb; im.alt = opts.decorative ? "" : tr(m.alt);
    im.width = m.width; im.height = m.height; im.decoding = "async";
    im.loading = opts.eager ? "eager" : "lazy";
    if (opts.eager) im.setAttribute("fetchpriority", "high");
    if (!opts.full && m.thumb) { im.srcset = m.thumb + " 1100w, " + m.src + " " + m.width + "w"; im.sizes = opts.sizes || "(max-width: 600px) 100vw, 50vw"; }
    blurUp(host, im, m);
    host.prepend(im);
    return host;
  }
  const frame = (id, opts) => fill(el("div", "frame"), id, opts);
  $$("[data-img]").forEach((f) => fill(f, f.dataset.img, { eager: f.hasAttribute("data-eager"), full: !f.closest(".pillar"), decorative: true, sizes: "(max-width: 700px) 190vw, 60vw" }));

  /* ---------- Poster cards: his post layout, as a card ---------- */
  // A 4:5 card is taller than a landscape photo, so the photo is scaled by height: ask for ~2x the card width.
  const POSTER_SIZES = "(max-width: 600px) 190vw, (max-width: 1000px) 100vw, 760px";
  const REEL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 8.6v6.8l5.6-3.4z" fill="currentColor"/></svg>';
  function posterText(l, tag) {
    const t = el("div", "poster-text");
    t.appendChild(el(tag || "h3", "poster-title", tr(l.poster)));
    t.appendChild(el("span", "goldline"));
    t.appendChild(el("p", "poster-place", tr(l.location)));
    t.appendChild(el("p", "poster-size", area(l)));
    return t;
  }
  function card(l) {
    const c = el("article", "poster-card");
    const a = el("a", "poster"); a.href = "#" + l.slug; a.dataset.go = l.slug; a.setAttribute("aria-label", tr(l.title));
    a.appendChild(frame(l.coverId, { sizes: POSTER_SIZES }));
    a.appendChild(el("span", "poster-sky"));
    a.appendChild(posterText(l));
    const reel = el("span", "reel"); reel.innerHTML = REEL; a.appendChild(reel);
    const foot = el("span", "poster-foot");
    foot.append(el("span", "", tr(l.highlight)), el("span", "poster-cta", tr("View")));
    a.appendChild(foot);
    c.appendChild(a);
    if (l.sample) c.appendChild(el("span", "sample-tag", tr("Sample")));
    c.appendChild(heart(l.slug));
    return c;
  }

  /* ---------- Home ---------- */
  function renderHome() {
    $("[data-latest]").replaceChildren(...LISTINGS.slice(0, 6).map(card));
    $$("[data-ig]").forEach((a) => (a.href = C.instagram.url));
  }

  /* Hero: three slow cross-fading photos */
  (function heroSlides() {
    const slides = $$(".hero-slide"), dots = $$("[data-hero-dots] i");
    if (slides.length < 2 || reduced()) return;
    let i = 0;
    setInterval(() => {
      if (document.hidden || $("#view-home").hidden) return;
      slides[i].classList.remove("is-on"); dots[i].classList.remove("on");
      i = (i + 1) % slides.length;
      slides[i].classList.add("is-on"); dots[i].classList.add("on");
    }, 6500);
  })();

  /* ---------- Filters (shared by the hero search and the Properties page) ---------- */
  const filter = { type: "all", region: "all", size: "any", sort: "new", saved: false };
  const SIZES = [["any", "Any size"], ["s", "Up to 120 m²"], ["m", "120 to 250 m²"], ["l", "250 m² and more"]];
  const sizeOk = (l, s) => s === "any" || (s === "s" ? l.area <= 120 : s === "m" ? l.area > 120 && l.area <= 250 : l.area > 250);
  const options = (pairs, keep) => pairs.map(([v, t]) => '<option value="' + v + '"' + (v === keep ? " selected" : "") + ">" + esc(tr(t)) + "</option>").join("");
  const regionPairs = () => [["all", "All locations"]].concat(REGIONS.map((r) => [r, r]));
  const TYPE_TABS = [["all", "All"], ["Apartment", "Apartments"], ["Villa", "Villas"], ["Land", "Land"]];

  function matches(l) {
    if (filter.saved) return saved.has(l.slug);
    if (filter.type !== "all" && l.type !== filter.type) return false;
    if (filter.region !== "all" && l.region !== filter.region) return false;
    return sizeOk(l, filter.size);
  }
  function renderFilters() {
    const f = $("[data-filters]");
    f.innerHTML =
      '<div class="seg" role="group" aria-label="' + esc(tr("Property type")) + '">' +
        TYPE_TABS.map(([v, t]) => '<button type="button" data-ftype="' + v + '" aria-pressed="' + (filter.type === v && !filter.saved) + '">' + esc(tr(t)) + "</button>").join("") +
      "</div>" +
      '<select class="fsel" id="f-region" aria-label="' + esc(tr("Location")) + '">' + options(regionPairs(), filter.region) + "</select>" +
      '<select class="fsel" id="f-size" aria-label="' + esc(tr("Size")) + '">' + options(SIZES, filter.size) + "</select>" +
      '<span class="spacer"></span>' +
      '<select class="fsel" id="f-sort" aria-label="' + esc(tr("Sort")) + '">' + options([["new", "Newest first"], ["big", "Largest first"], ["small", "Smallest first"]], filter.sort) + "</select>" +
      '<button type="button" class="chip-saved" aria-pressed="' + filter.saved + '"></button>';
    $$("[data-ftype]", f).forEach((b) => b.addEventListener("click", () => { filter.type = b.dataset.ftype; filter.saved = false; renderResults(); }));
    $("#f-region").addEventListener("change", (e) => { filter.region = e.target.value; filter.saved = false; renderResults(); });
    $("#f-size").addEventListener("change", (e) => { filter.size = e.target.value; filter.saved = false; renderResults(); });
    $("#f-sort").addEventListener("change", (e) => { filter.sort = e.target.value; renderResults(); });
    $(".chip-saved", f).addEventListener("click", () => { filter.saved = !filter.saved; renderResults(); });
  }
  function renderResults() {
    renderFilters();
    let list = LISTINGS.filter(matches);
    if (filter.sort === "big") list = list.slice().sort((a, b) => b.area - a.area);
    if (filter.sort === "small") list = list.slice().sort((a, b) => a.area - b.area);
    const n = list.length;
    $("[data-count]").textContent = ar() ? (n === 1 ? "عقار واحد" : n === 2 ? "عقاران" : n + " عقارات") : (n + " " + (n === 1 ? "property" : "properties"));
    const box = $("[data-results]");
    box.replaceChildren(...list.map(card));
    if (!n) {
      const e = el("div", "empty");
      e.appendChild(el("h2", "title m", tr(filter.saved ? "No saved properties yet" : "No matches right now")));
      e.appendChild(el("p", "muted", tr(filter.saved ? "Tap the heart on any property to keep it here." : "New properties are posted every week. Tell Bilal what you're after and he'll call you first.")));
      const b = el("button", "btn gold", tr(filter.saved ? "Browse properties" : "Ask Bilal on WhatsApp")); b.type = "button";
      b.addEventListener("click", () => { if (filter.saved) { filter.saved = false; renderResults(); } else window.open(wa(tr(HELLO)), "_blank", "noopener"); });
      e.appendChild(b); box.appendChild(e);
    }
    syncSaved();
  }

  /* ---------- Hero search: Buy / Invest / Sell ---------- */
  const search = $("[data-search]");
  let mode = "buy";
  function renderSearch() {
    $$("[data-mode]", search).forEach((b) => b.setAttribute("aria-selected", b.dataset.mode === mode ? "true" : "false"));
    search.classList.toggle("is-sell", mode === "sell");
    const types = mode === "invest" ? [["Land", "Land"], ["all", "All investments"]] : [["all", "All types"], ["Apartment", "Apartments"], ["Villa", "Villas"]];
    $("[data-type-options]").innerHTML = options(types, types[0][0]);
    $("[data-region-options]").innerHTML = options(regionPairs(), $("[data-region-options]").value || "all");
    $("[data-size-options]").innerHTML = options(SIZES, $("[data-size-options]").value || "any");
    $(".search .btn span").textContent = tr(mode === "sell" ? "Tell Bilal about it" : "Search");
  }
  $$("[data-mode]", search).forEach((b) => b.addEventListener("click", () => { mode = b.dataset.mode; renderSearch(); }));
  search.addEventListener("submit", (e) => {
    e.preventDefault();
    if (mode === "sell") { go("sell"); return; }
    Object.assign(filter, { type: search.elements.type.value, region: search.elements.region.value, size: search.elements.size.value, saved: false });
    go("properties");
  });

  /* ---------- Story: the "think twice" carousel, tap through like Instagram ---------- */
  const story = $("[data-story]");
  let sI = 0, sTimer = null, sVisible = false, sHeld = false;
  const SLIDE_MS = 6500;
  function renderStory() {
    const N = STORY.length;
    const bars = $("[data-story-bars]"), slides = $("[data-story-slides]"), idx = $("[data-story-index]");
    bars.replaceChildren(...STORY.map(() => { const b = el("span"); b.appendChild(el("i")); return b; }));
    slides.replaceChildren(...STORY.map((s, i) => {
      const d = el("div", "slide" + (s.kind ? " " + s.kind : ""));
      d.innerHTML = '<div class="slide-brand">' + HOUSE + '<b>BILAL</b><small>REAL ESTATE</small></div>' +
        '<span class="slide-kicker" dir="' + (ar() ? "rtl" : "ltr") + '">' + (i + 1) + (ar() ? " من " : " of ") + N + "</span>" +
        '<h3 class="slide-title">' + esc(tr(s.title)) + (s.big ? "<strong>" + esc(tr(s.big)) + "</strong>" : "") + "</h3>" +
        '<span class="goldline"></span><p class="slide-sub">' + esc(tr(s.sub)) + "</p>" +
        (s.kind === "end" ? '<a class="btn gold small" target="_blank" rel="noopener" href="' + esc(wa(tr("Hello Bilal, can you check a property for me before I buy?"))) + '">' + esc(tr("Send it to Bilal")) + "</a>" : "") +
        (s.kind === "cover" ? '<span class="slide-art">' + HOUSE + '</span><span class="slide-hint">' + esc(tr("Tap to continue")) + "</span>" : "");
      d.setAttribute("aria-hidden", "true");
      return d;
    }));
    idx.replaceChildren(...STORY.slice(1, N - 1).map((s, k) => {
      const li = el("li"); const b = el("button", "", tr(s.title)); b.type = "button";
      b.addEventListener("click", () => storyGo(k + 1, true)); li.appendChild(b); return li;
    }));
    // The tap zones sit on the physical left and right; in Arabic the left one moves forward
    $("[data-story-next]").setAttribute("aria-label", tr(ar() ? "Previous" : "Next"));
    $("[data-story-prev]").setAttribute("aria-label", tr(ar() ? "Next" : "Previous"));
    storyGo(sI, false);
  }
  function storyGo(i, user) {
    const N = STORY.length;
    sI = (i + N) % N;
    $$(".slide", story).forEach((d, k) => { d.classList.toggle("on", k === sI); d.setAttribute("aria-hidden", k === sI ? "false" : "true"); });
    $$("[data-story-bars] span", story).forEach((b, k) => { b.className = k < sI ? "done" : k === sI ? "run" : ""; });
    $$("[data-story-index] button").forEach((b, k) => b.setAttribute("aria-current", k + 1 === sI ? "step" : "false"));
    const bar = $$("[data-story-bars] span i", story)[sI];
    if (bar) { bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = ""; }
    if (user) story.classList.add("touched");
    storyTick();
  }
  function storyTick() {
    clearTimeout(sTimer);
    const auto = sVisible && !sHeld && !reduced() && !document.hidden;
    story.classList.toggle("paused", !auto);
    if (auto) sTimer = setTimeout(() => storyGo(sI + 1 >= STORY.length ? 0 : sI + 1), SLIDE_MS);
  }
  // In Arabic the story reads right to left, so the left side moves forward
  $("[data-story-next]").addEventListener("click", () => storyGo(sI + (ar() ? -1 : 1), true));
  $("[data-story-prev]").addEventListener("click", () => storyGo(sI + (ar() ? 1 : -1), true));
  story.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { sHeld = true; storyTick(); } });
  story.addEventListener("pointerleave", () => { sHeld = false; storyTick(); });
  story.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") storyGo(sI + (ar() ? -1 : 1), true);
    if (e.key === "ArrowLeft") storyGo(sI + (ar() ? 1 : -1), true);
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((en) => { sVisible = en[0].isIntersecting; storyTick(); }, { threshold: 0.5 }).observe(story);
  }
  document.addEventListener("visibilitychange", storyTick);

  /* ---------- Forms ---------- */
  const line = (k, v) => tr(k) + ": " + v;
  function pills(name, list, key, checked) {
    return '<div class="pills">' + list.map((t, i) => '<label><input type="radio" name="' + name + '" id="' + key + "-" + name + "-" + i + '" value="' + t + '"' + (i === (checked || 0) ? " checked" : "") + "><span>" + esc(tr(t)) + "</span></label>").join("") + "</div>";
  }
  function guard(f, send, msg, extra, okText) {
    send.addEventListener("click", (e) => {
      const F = f.elements, miss = [];
      if (!F.fullname.value.trim()) miss.push("your name");
      if (F.phone.value.replace(/\D/g, "").length < 7) miss.push("a phone number we can reach");
      (extra || []).forEach(([n, label]) => { if (!F[n].value.trim()) miss.push(label); });
      if (miss.length) {
        e.preventDefault();
        msg.textContent = ar() ? "أضف " + miss.map(tr).join(" و") + " لإرسال الطلب." : "Add " + miss.join(" and ") + " to send the request.";
        return;
      }
      msg.textContent = tr(okText);
    });
    f.addEventListener("submit", (e) => { e.preventDefault(); send.click(); });
  }
  const optLabel = (l) => tr(l.title) + " · " + area(l);
  function viewingForm(key) {
    const f = el("form", "form"); f.noValidate = true;
    f.innerHTML =
      '<div class="two">' +
        '<div class="field"><label for="' + key + '-name">' + esc(tr("Full name")) + '</label><input id="' + key + '-name" name="fullname" autocomplete="name"></div>' +
        '<div class="field"><label for="' + key + '-phone">' + esc(tr("Phone number")) + '</label><input id="' + key + '-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+961" dir="ltr"></div>' +
      "</div>" +
      '<div class="field"><label for="' + key + '-listing">' + esc(tr("Property")) + '</label><select id="' + key + '-listing" name="listing"><option value="">' + esc(tr("Not sure yet, call me with options")) + "</option>" +
        LISTINGS.filter((l) => !l.sample).map((l) => '<option value="' + l.slug + '">' + esc(optLabel(l)) + "</option>").join("") + "</select></div>" +
      '<fieldset class="field"><legend>' + esc(tr("Preferred day")) + "</legend>" + pills("day", ["Weekday", "Saturday", "Sunday"], key) + "</fieldset>" +
      '<fieldset class="field"><legend>' + esc(tr("Preferred time")) + "</legend>" + pills("time", ["Morning", "Afternoon", "Evening"], key) + "</fieldset>" +
      '<p class="form-msg" role="status"></p>' +
      '<a class="btn gold" target="_blank" rel="noopener">' + esc(tr("Send on WhatsApp")) + "</a>";
    const F = f.elements, send = $("a.btn", f), msg = $(".form-msg", f);
    const text = () => {
      const l = bySlug(F.listing.value);
      return [tr("Hello Bilal, I'd like to book a viewing."), "",
        line("Name", F.fullname.value.trim()), line("Phone", F.phone.value.trim()),
        line("Property", l ? optLabel(l) : tr("Not sure yet")),
        line("Preferred day", tr(f.querySelector("input[name=day]:checked").value)),
        line("Preferred time", tr(f.querySelector("input[name=time]:checked").value))].join("\n");
    };
    const sync = () => (send.href = wa(text()));
    f.addEventListener("input", sync); f.addEventListener("change", sync); sync();
    guard(f, send, msg, [], "WhatsApp opens with your request filled in. Press send there to confirm.");
    f.preselect = (slug) => { F.listing.value = slug && !(bySlug(slug) || {}).sample ? slug : ""; msg.textContent = ""; sync(); };
    return f;
  }
  function sellForm() {
    const f = el("form", "form"); f.noValidate = true;
    f.innerHTML =
      '<fieldset class="field"><legend>' + esc(tr("I want to")) + "</legend>" + pills("aim", ["Sell", "Rent it out"], "sell") + "</fieldset>" +
      '<div class="two">' +
        '<div class="field"><label for="sell-type">' + esc(tr("Property type")) + '</label><select id="sell-type" name="ptype">' + options(["Apartment", "Villa", "Land", "Building", "Shop", "Other"].map((t) => [t, t]), "Apartment") + "</select></div>" +
        '<div class="field"><label for="sell-where">' + esc(tr("Location")) + '</label><input id="sell-where" name="where" placeholder="' + esc(tr("Town or area")) + '"></div>' +
      "</div>" +
      '<div class="two">' +
        '<div class="field"><label for="sell-size">' + esc(tr("Size")) + '</label><input id="sell-size" name="size" inputmode="numeric" placeholder="m²" dir="ltr"></div>' +
        '<div class="field"><label for="sell-price">' + esc(tr("Expected price")) + '</label><input id="sell-price" name="expected" inputmode="numeric" placeholder="$" dir="ltr"></div>' +
      "</div>" +
      '<div class="two">' +
        '<div class="field"><label for="sell-name">' + esc(tr("Full name")) + '</label><input id="sell-name" name="fullname" autocomplete="name"></div>' +
        '<div class="field"><label for="sell-phone">' + esc(tr("Phone number")) + '</label><input id="sell-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+961" dir="ltr"></div>' +
      "</div>" +
      '<p class="form-msg" role="status"></p>' +
      '<a class="btn gold" target="_blank" rel="noopener">' + esc(tr("Send details on WhatsApp")) + "</a>";
    const F = f.elements, send = $("a.btn", f), msg = $(".form-msg", f);
    const text = () => {
      const aim = f.querySelector("input[name=aim]:checked").value;
      const size = F.size.value.trim().replace(/\s*m²?\s*$/i, "");
      return [tr(aim === "Sell" ? "Hello Bilal, I'd like to sell my property." : "Hello Bilal, I'd like to rent out my property."), "",
        line("Name", F.fullname.value.trim()), line("Phone", F.phone.value.trim()),
        line("Property type", tr(F.ptype.value)), line("Location", F.where.value.trim()),
        line("Size", size ? size + " m²" : tr("Not given")),
        line("Expected price", F.expected.value.trim() ? F.expected.value.trim().replace(/\$/g, "") + "$" : tr("Not given"))].join("\n");
    };
    const sync = () => (send.href = wa(text()));
    f.addEventListener("input", sync); f.addEventListener("change", sync); sync();
    guard(f, send, msg, [["where", "the location"]], "WhatsApp opens with your property details filled in. Press send there and Bilal will call you.");
    return f;
  }
  const sheet = $("#viewingSheet");
  let sheetForm = null;
  function renderForms() {
    $('[data-form-slot="contact"]').replaceChildren(viewingForm("contact"));
    sheetForm = viewingForm("sheet");
    $('[data-form-slot="sheet"]').replaceChildren(sheetForm);
    $("[data-sell-slot]").replaceChildren(sellForm());
  }
  function openViewing(slug) {
    sheetForm.preselect(slug);
    if (sheet.showModal) sheet.showModal(); else sheet.setAttribute("open", "");
    setTimeout(() => sheetForm.elements.fullname.focus(), 30);
  }
  const closeViewing = () => (sheet.close ? sheet.close() : sheet.removeAttribute("open"));
  $("[data-close]", sheet).addEventListener("click", closeViewing);
  sheet.addEventListener("click", (e) => { if (e.target === sheet) closeViewing(); });
  document.addEventListener("click", (e) => { const t = e.target.closest("[data-viewing]"); if (t) openViewing(t.dataset.viewing); });

  /* ---------- Contact + footer ---------- */
  async function copy(text, btn) {
    try { await navigator.clipboard.writeText(text); btn.textContent = tr("Copied"); }
    catch (e) { const t = $("[data-phone]"); const r = document.createRange(); r.selectNodeContents(t); const s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = tr("Selected"); }
    setTimeout(() => (btn.textContent = tr("Copy number")), 1600);
  }
  function renderContact() {
    $$("[data-year]").forEach((n) => (n.textContent = new Date().getFullYear()));
    $$("[data-wa-general]").forEach((a) => (a.href = wa(tr(HELLO))));
    const p = $("[data-phone]"); p.textContent = C.phone.display; p.dir = "ltr";
    const acts = $("[data-phone-actions]"); acts.replaceChildren();
    const w = el("a", "btn gold small", tr("WhatsApp")); w.href = wa(tr(HELLO)); w.target = "_blank"; w.rel = "noopener";
    const c = el("button", "btn line small", tr("Copy number")); c.type = "button"; c.addEventListener("click", () => copy(C.phone.display, c));
    acts.append(w, c);
    const so = $("[data-socials]"); so.replaceChildren();
    const li = el("li"); const ig = el("a", "", "@" + C.instagram.handle); ig.dir = "ltr"; ig.href = C.instagram.url; ig.target = "_blank"; ig.rel = "noopener"; li.append(ig, el("span", "", "Instagram")); so.appendChild(li);
    const li2 = el("li"); const fb = el("a", "", "Bilal Real Estate"); fb.href = C.facebook; fb.target = "_blank"; fb.rel = "noopener"; li2.append(fb, el("span", "", "Facebook")); so.appendChild(li2);
    const foot = $("[data-foot-contact]"); foot.replaceChildren();
    const fp = el("a", "", C.phone.display); fp.dir = "ltr"; fp.href = wa(tr(HELLO)); fp.target = "_blank"; fp.rel = "noopener";
    const fi = el("a", "", "@" + C.instagram.handle); fi.dir = "ltr"; fi.href = C.instagram.url; fi.target = "_blank"; fi.rel = "noopener";
    foot.append(fp, fi);
  }

  /* ---------- Listing page ---------- */
  let shots = [], lbTitle = "";
  const PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg>';
  function renderListing(l) {
    shots = (l.galleryIds || []).map(img).filter(Boolean);
    lbTitle = tr(l.title);

    // Poster hero: the cover photo full width with his post layout on top
    const hero = $("[data-listing-hero]"); hero.replaceChildren();
    const ph = el("button", "lh-photo"); ph.type = "button"; ph.setAttribute("aria-label", tr("Open photo") + " 1");
    fill(ph, l.coverId, { eager: true, full: true }); ph.addEventListener("click", () => openLb(0));
    hero.appendChild(ph);
    hero.appendChild(el("span", "poster-sky"));
    const inner = el("div", "shell lh-inner");
    const back = el("a", "back"); back.href = "#properties"; back.dataset.go = "properties";
    back.innerHTML = '<span aria-hidden="true">' + (ar() ? "→" : "←") + "</span> " + esc(tr("All properties"));
    inner.appendChild(back);
    inner.appendChild(posterText(l, "p"));
    hero.appendChild(inner);
    if (l.sample) hero.appendChild(el("span", "sample-tag", tr("Sample")));

    const th = $("[data-thumbs]"); th.replaceChildren();
    if (shots.length > 1) {
      const strip = el("div", "thumbs");
      shots.forEach((m, i) => {
        const b = el("button"); b.type = "button"; b.setAttribute("aria-label", tr("Open photo") + " " + (i + 1));
        fill(b, l.galleryIds[i], { sizes: "(max-width: 700px) 60vw, 360px" });
        b.addEventListener("click", () => openLb(i));
        strip.appendChild(b);
      });
      th.appendChild(strip);
    }

    const box = $("[data-listing]"); box.replaceChildren();
    const main = el("div", "listing-main");
    const where = el("p", "where"); where.innerHTML = PIN + "<span>" + esc(tr(l.location)) + (ar() ? "، " : ", ") + esc(tr(l.region)) + "</span>";
    main.appendChild(where);
    main.appendChild(el("h1", "title xl", tr(l.title)));
    const facts = el("div", "facts");
    [[area(l), "Area"], [tr(l.type), "Type"], [tr(l.location), "Location"], [price(l), "Price"]].forEach(([v, k]) => {
      const d = el("div"); d.append(el("b", "", v), el("span", "", tr(k))); facts.appendChild(d);
    });
    main.appendChild(facts);
    main.appendChild(el("p", "desc", tr(l.description)));
    main.appendChild(el("h2", "feat-title", tr("Highlights")));
    const ul = el("ul", "ticks"); l.features.forEach((t) => ul.appendChild(el("li", "", t.endsWith("m²") ? t.replace(" m²", ar() ? " متر" : " m²") : tr(t)))); main.appendChild(ul);
    main.appendChild(el("p", "note", tr(l.sample ? "Sample listing for this demo. Bilal's own listings and photos replace it." : "Details from Bilal's post. Rooms, floor and price are shared on request.")));
    box.appendChild(main);

    const side = el("aside", "side");
    side.appendChild(el("span", "label", dealLabel(l)));
    const pr = el("p", "side-price", price(l)); if (l.price) pr.dir = "ltr";
    side.appendChild(pr);
    side.appendChild(el("p", "side-sub", tr(l.location) + " · " + area(l)));
    const ask = el("a", "btn gold", tr(l.price ? "Ask on WhatsApp" : "Ask for the price")); ask.target = "_blank"; ask.rel = "noopener";
    ask.href = wa(tr(l.price ? "Hello Bilal, I'm interested in:" : "Hello Bilal, what's the price of:") + " " + tr(l.title) + " (" + area(l) + ")");
    const b = el("button", "btn line", tr("Book a viewing")); b.type = "button"; b.dataset.viewing = l.slug;
    const ig = el("a", "ig-link"); ig.href = C.instagram.url; ig.target = "_blank"; ig.rel = "noopener";
    ig.innerHTML = REEL + "<span>" + esc(tr("Watch the tour on Instagram")) + "</span>";
    side.append(ask, b, ig, el("div", "rule"));
    const ag = el("div", "agent");
    ag.innerHTML = '<span class="agent-mark">' + HOUSE + '</span><div><b>Bilal Real Estate</b><span dir="ltr">' + esc(C.phone.display) + "</span></div>";
    side.appendChild(ag);
    box.appendChild(side);

    const others = LISTINGS.filter((o) => o.slug !== l.slug && !o.sample).sort((a, b2) => (b2.type === l.type) - (a.type === l.type)).slice(0, 3);
    $("[data-similar]").replaceChildren(...others.map(card));
    shots.forEach((m) => warm(m.src));
    syncSaved();
  }

  /* ---------- Lightbox ---------- */
  const lb = $(".lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb);
  let lbI = 0, lastFocus = null;
  function show() {
    const m = shots[lbI];
    lbImg.src = m.thumb; lbImg.alt = tr(m.alt);
    const full = new Image(); full.onload = () => { if (shots[lbI] === m) lbImg.src = m.src; }; full.src = m.src;
    lbCap.textContent = lbTitle + "   " + (lbI + 1) + " / " + shots.length;
    [1, -1].forEach((d) => warm(shots[(lbI + d + shots.length) % shots.length].src));
  }
  function openLb(i) { if (!shots.length) return; lastFocus = document.activeElement; lbI = i; show(); lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); document.body.classList.add("lock"); $("[data-lb-close]", lb).focus(); }
  function closeLb() { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); document.body.classList.remove("lock"); if (lastFocus) lastFocus.focus(); }
  const step = (d) => { lbI = (lbI + d + shots.length) % shots.length; show(); };
  $("[data-lb-close]", lb).addEventListener("click", closeLb);
  $("[data-lb-prev]", lb).addEventListener("click", () => step(-1));
  $("[data-lb-next]", lb).addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowRight") step(ar() ? -1 : 1);
    if (e.key === "ArrowLeft") step(ar() ? 1 : -1);
  });
  let tx = null;
  lb.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); tx = null; });

  /* ---------- Night map: Beirut down the coast to Jiyeh (schematic) ---------- */
  const MAP = { w: 520, h: 600, lon0: 35.34, lon1: 35.64, lat0: 33.635, lat1: 33.935 };
  const px = ([lat, lon]) => [((lon - MAP.lon0) / (MAP.lon1 - MAP.lon0)) * MAP.w, ((MAP.lat1 - lat) / (MAP.lat1 - MAP.lat0)) * MAP.h];
  const COAST = [[33.935, 35.592], [33.922, 35.575], [33.912, 35.556], [33.905, 35.535], [33.903, 35.518], [33.902, 35.500], [33.900, 35.484], [33.897, 35.471], [33.889, 35.467], [33.872, 35.477], [33.856, 35.481], [33.840, 35.482], [33.822, 35.478], [33.800, 35.470], [33.778, 35.462], [33.752, 35.451], [33.728, 35.444], [33.705, 35.437], [33.684, 35.428], [33.660, 35.418], [33.635, 35.405]];
  const LABEL = { "3-beirut-downtown": [14, -10, "start"], "ras-el-nabeh-apartment": [16, 14, "start"], "nweiri-apartment": [-16, 18, "end"], "doha-aramoun-apartment": [-16, 5, "end"], "bchamoun-investment-land": [16, 5, "start"], "jiyeh-apartment": [16, 5, "start"] };
  function renderMap() {
    const pts = COAST.map(px);
    const coast = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
    const sea = coast + " L0 " + MAP.h + " L0 0 Z";
    const hills = [50, 110, 180, 260, 340].map((d, k) => '<path d="' + pts.map((p, i) => (i ? "L" : "M") + (p[0] + d + (i % 4) * 7).toFixed(1) + " " + (p[1] - d * 0.12).toFixed(1)).join(" ") + '" fill="none" stroke="#d6b46a" stroke-opacity="' + (0.16 - k * 0.025) + '" stroke-width="1"/>').join("");
    const zone = (name, lat, lon) => { const [x, y] = px([lat, lon]); return '<text x="' + x + '" y="' + y + '" class="area-label">' + esc(tr(name)) + "</text>"; };
    const pins = LISTINGS.filter((l) => l.pin).map((l, k) => {
      const [x, y] = px(l.pin), [dx, dy, an] = LABEL[l.slug] || [14, 5, "start"];
      return '<a href="#' + l.slug + '" data-go="' + l.slug + '" class="pin" aria-label="' + esc(tr(l.title)) + '">' +
        '<circle class="pulse" cx="' + x + '" cy="' + y + '" r="9" style="animation-delay:' + (k * 0.4) + 's"/>' +
        '<g class="dot"><circle cx="' + x + '" cy="' + y + '" r="8" fill="' + (l.type === "Land" ? "#0a1830" : "#d6b46a") + '" stroke="#d6b46a" stroke-width="2.5"/></g>' +
        '<text x="' + (x + dx) + '" y="' + (y + dy) + '" text-anchor="' + an + '" class="pin-label">' + esc(tr(l.mapName || l.location)) + "</text></a>";
    }).join("");
    $("[data-map]").innerHTML =
      '<svg viewBox="0 0 ' + MAP.w + " " + MAP.h + '" direction="ltr" role="img" aria-label="' + esc(tr("Where we work")) + '">' +
      '<defs><radialGradient id="glow" cx="70%" cy="30%" r="80%"><stop offset="0" stop-color="#1d4274"/><stop offset="1" stop-color="#0f2443"/></radialGradient></defs>' +
      '<rect width="' + MAP.w + '" height="' + MAP.h + '" fill="url(#glow)"/>' + hills +
      zone("Beirut", 33.842, 35.545) + zone("Aley", 33.79, 35.585) + zone("Chouf", 33.68, 35.52) +
      '<path d="' + sea + '" fill="#081427"/><path d="' + coast + '" fill="none" stroke="#d6b46a" stroke-opacity=".75" stroke-width="1.6"/>' +
      '<text x="26" y="300" class="sea-name">' + esc(tr("Mediterranean")) + "</text>" + pins + "</svg>";
    const lg = $("[data-map-legend]"); lg.replaceChildren();
    LISTINGS.filter((l) => l.pin).forEach((l) => {
      const li = el("li"); li.appendChild(el("i", "key " + (l.type === "Land" ? "land" : "")));
      const a = el("a", "", tr(l.title)); a.href = "#" + l.slug; a.dataset.go = l.slug; li.appendChild(a);
      li.appendChild(el("small", "", area(l)));
      lg.appendChild(li);
    });
  }

  /* ---------- Routing: bare #tokens ---------- */
  const VIEWS = { home: "Home", properties: "Properties", about: "About", contact: "Contact" };
  let current = "home";
  function go(t) { if (location.hash.replace("#", "") === t) route(t); else location.hash = t; }
  function route(token, keepScroll) {
    token = (token || "").replace(/^#/, "") || "home";
    current = token;
    const l = bySlug(token);
    if (token === "saved") filter.saved = true;
    if (token.startsWith("t-")) Object.assign(filter, { type: token.slice(2), region: "all", size: "any", saved: false });
    const view = l ? "listing" : token === "saved" || token.startsWith("t-") ? "properties" : token === "sell" ? "home" : (VIEWS[token] ? token : "home");
    $$(".view").forEach((v) => (v.hidden = v.id !== "view-" + view));
    const tab = l ? "properties" : view;
    $$("[data-tab]").forEach((a) => (a.dataset.tab === tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    document.body.classList.toggle("on-home", view === "home");
    document.body.classList.toggle("on-listing", view === "listing");
    if (l) renderListing(l);
    if (view === "properties") renderResults();
    const name = "Bilal Real Estate";
    document.title = l ? tr(l.title) + " | " + name : view === "home" ? name : tr(VIEWS[view]) + " | " + name;
    if (!keepScroll) {
      if (token === "sell") requestAnimationFrame(() => $("#sell").scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }));
      else window.scrollTo(0, 0);
    }
    syncHeader(); syncFab();
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-go]"); if (!a) return;
    e.preventDefault();
    const t = a.dataset.go;
    if (t === "properties") Object.assign(filter, { type: "all", region: "all", size: "any", saved: false });
    go(t);
  });
  window.addEventListener("hashchange", () => route(location.hash));

  /* ---------- Language ---------- */
  const toggle = $("[data-lang-toggle]");
  function renderAll() {
    renderContact(); renderHome(); renderSearch(); renderForms(); renderMap(); renderStory();
    I18N.apply();
    toggle.textContent = ar() ? "English" : "عربي";
    toggle.lang = ar() ? "en" : "ar";
    toggle.setAttribute("aria-label", ar() ? "Switch to English" : "التبديل إلى العربية");
    document.documentElement.classList.remove("i18n-wait");
    syncSaved();
  }
  toggle.addEventListener("click", () => { I18N.set(ar() ? "en" : "ar"); renderAll(); route(current, true); });

  /* ---------- Header over the heroes, floating WhatsApp ---------- */
  const header = $(".site-header");
  function syncHeader() {
    const heroEl = !$("#view-home").hidden ? $(".hero") : !$("#view-listing").hidden ? $(".listing-hero") : null;
    const atHero = !!heroEl && window.scrollY < heroEl.offsetHeight - 90;
    document.body.classList.toggle("at-hero", atHero);
    header.classList.toggle("is-scrolled", window.scrollY > 8 && !atHero);
  }
  window.addEventListener("scroll", syncHeader, { passive: true });
  window.addEventListener("resize", syncHeader);
  const fab = $(".fab"), blocking = new Set();
  function syncFab() { fab.classList.toggle("is-hidden", [...blocking].some((n) => n.offsetParent !== null)); }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? blocking.add(en.target) : blocking.delete(en.target)));
      syncFab();
    }, { threshold: 0.08 });
    $$(".hero, .sell-card, .phone, .form-card, .side, .site-footer").forEach((n) => io.observe(n));
  }

  renderAll();
  route(location.hash);

  /* ---------- Opening intro: once per visit, tap to skip ---------- */
  (function intro() {
    const box = $("#intro"), root = document.documentElement;
    if (!root.classList.contains("show-intro")) { box.remove(); return; }
    try { sessionStorage.setItem("br-intro", "1"); } catch (e) {}
    $(".intro-skip", box).textContent = tr("Tap to skip");
    let gone = false;
    const end = () => { if (gone) return; gone = true; box.remove(); root.classList.remove("show-intro"); };
    box.addEventListener("animationend", (e) => { if (e.animationName === "introLift") end(); });
    box.addEventListener("click", () => {
      box.classList.add("is-leaving");
      $$(".hero-inner > *").forEach((n) => (n.style.animationDelay = "0.35s"));
    });
    setTimeout(end, 4600);
  })();

  window.addEventListener("load", () => {
    const run = () => Object.values(MEDIA).forEach((m) => warm(m.thumb));
    "requestIdleCallback" in window ? requestIdleCallback(run, { timeout: 2500 }) : setTimeout(run, 1200);
  });
}
