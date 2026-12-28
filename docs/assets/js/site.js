/* =========================================================
   Нескучная история городов — движок страницы города
   Читает window.CITY (data/<город>.js) и строит страницу.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Иконки ---------- */
  const ICONS = {
    crown: '<path d="M8 34h32M9 34 6 14l10 9 8-13 8 13 10-9-3 20"/>',
    sub: '<path d="M6 28c0-5 7-8 18-8s18 3 18 8-7 8-18 8-18-3-18-8zM20 20v-5h8v5M24 15v-4h4M13 28h1M19 28h1M25 28h1M31 28h1M4 41c4-2 6 2 10 0s6 2 10 0 6 2 10 0 6 2 10 0"/>',
    plane: '<path d="M6 30l8 2 22-16c3-2 7-1 6 2-1 2-4 4-6 5L14 36l-6-1zM20 22 12 16l4-2 12 3M26 30l2 9 3-2-1-11"/>',
    pin: '<path d="M24 44S10 30 10 20a14 14 0 0 1 28 0c0 10-14 24-14 24zM24 25a5 5 0 1 0 0-10 5 5 0 0 0 0 10z"/>',
    arrow: '<path d="M4 24h38M32 14l10 10-10 10"/>',
    palace: '<path d="M2 38h92M6 38V18h22v20M68 38V18h22v20M28 38V12h40v26M38 12V7h20v5M48 7V1l7 2-7 2M10 23h4v5h-4zM20 23h4v5h-4zM72 23h4v5h-4zM82 23h4v5h-4zM33 18h4v6h-4zM46 18h4v6h-4zM59 18h4v6h-4zM44 28h8v10h-8z"/>',
    bulb: '<path d="M18 34h12M19 39h10M24 6a12 12 0 0 0-7 22c1 1 2 3 2 5h10c0-2 1-4 2-5A12 12 0 0 0 24 6z"/>',
    flash: '<path d="M8 36l10-10 4 4-10 10c-1 1-3 1-4 0s-1-3 0-4zM18 26l8-12 8 8-12 8M30 8l2-5M38 14l6-3M36 6l4-4"/>',
    bino: '<path d="M14 38a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM34 38a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM22 25h4M9 21l3-11h6l2 10M39 21l-3-11h-6l-2 10"/>',
    clock: '<path d="M24 42a18 18 0 1 0 0-36 18 18 0 0 0 0 36zM24 14v10l7 5M6 10l6-4M42 10l-6-4"/>',
    brain: '<path d="M24 40V10M24 10c-3-4-12-4-13 3-5 1-6 8-2 11-3 4 0 10 5 10 1 4 7 6 10 6M24 10c3-4 12-4 13 3 5 1 6 8 2 11 3 4 0 10-5 10-1 4-7 6-10 6"/>',
    question: '<path d="M18 18a6 6 0 1 1 9 5c-2 1-3 3-3 5v2M24 36v1M24 44a20 20 0 1 0 0-40 20 20 0 0 0 0 40z"/>',
    mask: '<path d="M8 14c10-4 22-4 32 0 0 14-6 24-16 26C14 38 8 28 8 14zM16 22h5M27 22h5M18 31c4 3 8 3 12 0"/>',
    leaf: '<path d="M10 38C8 22 18 10 38 8c2 18-8 30-24 30zM10 38l18-18"/>',
    scroll: '<path d="M14 8h22v28a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4v-2h20v2a4 4 0 0 0 4 4M14 8a4 4 0 0 0-4 4v4h4M19 16h11M19 22h11M19 28h7"/>',
    echo: '<path d="M10 24h4M18 16v16M24 10v28M30 16v16M36 20v8"/>',
    flower: '<path d="M24 22a5 5 0 1 0 0-.1M24 17c-2-6 2-10 0-12M24 17c2-6-2-10 0-12M24 27v15M24 34c-4-4-9-3-11-1 3 3 8 3 11 1zM24 30c4-4 9-3 11-1-3 3-8 3-11 1zM19 22c-6-2-10 2-12 0 2-2 6-6 12-2M29 22c6-2 10 2 12 0-2-2-6-6-12-2"/>',
    star: '<path d="M24 5l5.5 12 13 1.4-9.8 8.8 2.8 12.8L24 33.5 12.5 40l2.8-12.8L5.5 18.4l13-1.4z"/>',
    bolt: '<path d="M27 4 10 27h12l-3 17 18-24H25z"/>',
    sign: '<path d="M8 10h32v16H8zM24 26v16M16 42h16M13 18h22"/>',
    obelisk: '<path d="M20 42 22 8l2-4 2 4 2 34M14 42h20M16 38h16"/>',
    train: '<path d="M14 6h20a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6zM8 22h32M16 30h1M31 30h1M16 36l-6 8M32 36l6 8M18 14h12"/>',
    book: '<path d="M24 12c-5-4-12-4-18-2v28c6-2 13-2 18 2 5-4 12-4 18-2V10c-6-2-13-2-18 2zM24 12v28"/>',
    gem: '<path d="M14 8h20l8 10-18 24L6 18zM6 18h36M18 8l-4 10 10 24 10-24-4-10"/>',
    dog: '<path d="M10 12l4 10v14h4v-8h12v8h4V22l6-4-4-6h-6l-4 6H18l-2-8zM38 15h.5"/>',
    drop: '<path d="M24 6S12 20 12 29a12 12 0 0 0 24 0C36 20 24 6 24 6zM18 30a6 6 0 0 0 6 6"/>',
    trees: '<path d="M12 40V30M24 40V28M36 40V30M12 30H6l6-10H8l4-8 4 8h-4l6 10zM24 28h-7l7-12h-4l4-9 4 9h-4l7 12zM4 40h40"/>'
  };
  const ico = (name, cls = "ico", vb = "0 0 48 48") =>
    `<svg class="${cls}" viewBox="${name === "palace" ? "0 0 96 40" : vb}" aria-hidden="true">${ICONS[name] || ICONS.star}</svg>`;

  const VERDICT = {
    true: "Правда", partly: "Отчасти правда", legend: "Легенда", unknown: "Не доказано",
    version: "Версия", myth: "Выдумка"
  };
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const C = window.CITY;
  if (!C) return;
  const KEY = (k) => `nih:${C.slug}:${k}`;
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(KEY(k))) ?? d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(KEY(k), JSON.stringify(v)); } catch (e) {} };

  /* ---------- Счётчик раскрытых секретов ---------- */
  const secrets = new Set(load("secrets", []));
  let secretsTotal = 0;
  function reveal(id) {
    if (!id || secrets.has(id)) return;
    secrets.add(id); save("secrets", [...secrets]); updateCounter();
  }
  function updateCounter() {
    const el = $("#secrets-count");
    if (el) el.textContent = `${[...secrets].filter((s) => document.querySelector(`[data-secret="${s}"]`)).length} / ${secretsTotal}`;
  }

  /* ---------- Рубрики ---------- */
  function extras(b, id) {
    const out = [];
    if (b.fact) out.push(`<div class="rub rub--fact"><div class="rt">${ico("flash")}Вот это факт!</div>${storyText(b.fact)}</div>`);
    if (b.legend) out.push(`<div class="rub rub--legend" data-secret="${id}-lg"><div class="rt">${ico("mask")}Легенда или правда?</div>
        <div>${esc(b.legend.q)}</div>
        <div class="reveal"><button class="reveal-btn" type="button">Узнать ответ ${ico("arrow", "ico", "0 0 48 48").replace('class="ico"', 'class="ico" style="width:18px;height:18px"')}</button></div>
        <div class="answer"><span class="tag tag--${b.legend.verdict}">${VERDICT[b.legend.verdict]}</span><p style="margin-top:8px">${esc(b.legend.a)}</p></div></div>`);
    if (b.timeMachine) out.push(`<div class="rub rub--time${b.timeMachineMuted ? " rub--muted" : ""}"><div class="rt">${ico("clock")}Машина времени</div>${storyText(b.timeMachine)}</div>`);
    if (b.findSelf) out.push(`<div class="rub rub--find"><div class="rt">${ico("bino")}Найди сам</div>${storyText(b.findSelf)}</div>`);
    if (b.remember) out.push(`<div class="rub rub--remember"><div class="rt"><span class="rem-mark">!</span>Запомни за 10 секунд</div>${storyText(b.remember)}</div>`);
    if (b.think) out.push(`<div class="rub rub--think"><div class="rt">${ico("question")}А ты как думаешь?</div>${storyText(b.think)}</div>`);
    return out.length ? `<div class="extras">${out.join("")}</div>` : "";
  }

  const head = (b) => `<h3 class="title">${esc(b.title)}</h3>${b.hook ? `<p class="hook">${esc(b.hook)}</p>` : ""}`;
  // Allow escaped inline emphasis in editorial text for edited city guides.
  const storyText = (p) => ["gatchina", "pushkin", "novgorod", "peterhof", "kronstadt", "vyborg", "staraya-ladoga", "shlisselburg", "tikhvin"].includes(C.slug) ? esc(p).replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>") : esc(p);
  const paras = (arr) => `<div class="text">${(arr || []).map((p) => `<p>${storyText(p)}</p>`).join("")}</div>`;
  const media = (b) => b.img ? `<figure class="media ${b.imgShape || ""}"><img src="${esc(b.img)}" alt="${esc(b.imgAlt || "")}"></figure>` : "";

  /* ---------- Блоки ---------- */
  const R = {
    story(b, id, i) {
      if (b.img) return `<article class="block block--split ${i % 2 ? "rev" : ""}" id="${id}">${media(b)}<div>${head(b)}${paras(b.text)}</div><div class="full">${extras(b, id)}</div></article>`;
      return `<article class="block" id="${id}">${head(b)}${paras(b.text)}${extras(b, id)}</article>`;
    },

    versions(b, id) {
      const hook = esc(b.hook).replace(/«([^»]+)»\.?\s*/, '</p><p class="manuscript">«$1»</p><p class="hook">');
      return `<article class="block" id="${id}"><h3 class="title">${esc(b.title)}</h3><p class="hook">${hook}</p>
        <p class="note">${esc(b.note)}</p>
        <div class="versions" role="tablist">${b.items.map((v, k) => `<button type="button" role="tab" data-k="${k}" data-secret="${id}-v${k}">${esc(v.label)}</button>`).join("")}</div>
        <div class="version-panel" aria-live="polite"><p class="note">Выбери версию, чтобы узнать подробности.</p></div>
        ${extras(b, id)}</article>`;
    },

    legends(b, id) {
      const cards = b.ids.map((lid) => {
        const L = C.legends[lid]; if (!L) return "";
        return `<div class="flip" data-secret="${lid}" tabindex="0" role="button" aria-label="${esc(L.q)} Нажми, чтобы узнать ответ">
          <div class="flip-inner">
            <div class="flip-face flip-front"><span class="qmark">?</span><div class="q">${esc(L.q)}</div><div class="hint">Нажми, чтобы проверить</div></div>
            <div class="flip-face flip-back"><span class="tag tag--${L.verdict}">${VERDICT[L.verdict]}</span><p>${esc(L.a)}</p></div>
          </div></div>`;
      }).join("");
      const top = b.img
        ? `<div class="block--split" style="display:grid">${media(b)}<div>${head(b)}<p class="note">${esc(b.note)}</p></div></div>`
        : `${head(b)}<p class="note">${esc(b.note)}</p>`;
      return `<article class="block" id="${id}">${top}<div class="legend-grid${b.compact ? " legend-grid--compact" : ""}">${cards}</div>${extras(b, id)}</article>`;
    },

    flips(b, id) {
      const cards = b.items.map((it, k) => `<div class="flip flip--card" data-secret="${id}-f${k}" tabindex="0" role="button" aria-label="${esc(it.title)}. Нажми, чтобы узнать больше">
          <div class="flip-inner">
            <div class="flip-face flip-front"><div><div class="q">${esc(it.title)}</div>${it.years ? `<div class="yrs">${esc(it.years)}</div>` : ""}</div><div class="hint">Нажми, чтобы перевернуть</div></div>
            <div class="flip-face flip-back"><p>${esc(it.text)}</p></div>
          </div></div>`).join("");
      return `<article class="block" id="${id}">${head(b)}${b.note ? `<p class="note">${esc(b.note)}</p>` : ""}<div class="legend-grid">${cards}</div>${extras(b, id)}</article>`;
    },

    gallery(b, id) {
      if (b.view === "circles") return R.circles(b, id);
      const pic = (it) => {
        const fallback = ico(it.icon || "trees", "ico");
        if (!it.img) return `<span class="ph noimg">${fallback}</span>`;
        return `<span class="ph"><img src="${esc(it.img)}" alt="${esc(it.title)}" loading="lazy" onerror="this.parentNode.classList.add('noimg');this.style.display='none'">${fallback}</span>`;
      };
      return `<article class="block" id="${id}">${head(b)}${b.text ? paras(b.text) : ""}${b.note ? `<p class="note">${esc(b.note)}</p>` : ""}
        <div class="facts-grid park-grid">${b.items.map((it, k) => `<button type="button" class="fact-card park-card" data-secret="${id}-g${k}">
          ${pic(it)}<h4>${esc(it.title)}</h4>${it.teaser ? `<span class="teaser">${esc(it.teaser)}</span>` : ""}<p>${esc(it.text)}</p><span class="tap">${esc(b.tap || "Раскрыть секрет →")}</span></button>`).join("")}</div>${b.links?.length ? `<p class="note">${b.links.filter(l => /^(https:\/\/|\.\/)/.test(l.url)).map(l => `<a href="${esc(l.url)}"${l.url.startsWith("https://") ? ' target="_blank" rel="noopener noreferrer"' : ""}>${esc(l.label)}</a>`).join(" · ")}</p>` : ""}${extras(b, id)}</article>`;
    },

    // галерея с view: "circles" — фото-кружочки, секрет открывается под ними
    circles(b, id) {
      return `<article class="block" id="${id}">${head(b)}${b.text ? paras(b.text) : ""}${b.note ? `<p class="note">${esc(b.note)}</p>` : ""}
        <div class="spots${b.items.length === 5 ? " spots--5" : ""}" style="--n:${b.items.length > 8 ? Math.ceil(b.items.length / 2) : b.items.length}">${b.items.map((it, k) => `<button type="button" class="spot" data-k="${k}" data-secret="${id}-g${k}" aria-expanded="false" aria-controls="${id}-spot">
          <span class="spot-pic"><span class="spot-img">${it.img ? `<img src="${esc(it.img)}" alt="" loading="lazy"${it.focus ? ` style="--pos:${esc(it.focus.pos)};--zoom:${+it.focus.zoom || 1}"` : ""}>` : ico(it.icon || "trees")}</span><span class="spot-n">${k + 1}</span></span>
          <span class="spot-name${/[^\s-]{11,}/.test(it.title) ? " spot-name--long" : ""}">${esc(it.title)}</span></button>`).join("")}</div>
        <div class="spot-panel" id="${id}-spot" aria-live="polite" hidden></div>${extras(b, id)}</article>`;
    },

    people(b, id) {
      return `<article class="block" id="${id}">${head(b)}<div class="people">${b.items.map((p) => `
        <div class="person">${p.img
          ? `<div class="avatar avatar--img"><img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy" onerror="this.parentNode.style.display='none'"></div>`
          : b.initials === false ? "" : `<div class="avatar">${esc(p.name.split(" ").map((w) => w[0]).join(""))}</div>`}
        <div><h4>${esc(p.name)}</h4><div class="yrs">${esc(p.years)}</div><p>${esc(p.text)}</p></div></div>`).join("")}</div>${extras(b, id)}</article>`;
    },

    names(b, id) {
      return `<article class="block" id="${id}">${head(b)}
        <div class="signs">${b.items.map((n, k) => `<button type="button" class="sign" data-k="${k}" data-secret="${id}-n${k}">${esc(n.name)}<small>${esc(n.years)}</small></button>`).join("")}</div>
        <div class="sign-panel" aria-live="polite"><p class="note">Нажми на табличку.</p></div>${extras(b, id)}</article>`;
    },

    facts(b, id) {
      return `<article class="block" id="${id}"><h3 class="title">${esc(b.title)}</h3><p class="hook">Открывай карточки по одной — и проверь, сколько ты уже знал.</p>
        <div class="facts-grid">${C.facts.map((f, k) => `<button type="button" class="fact-card" data-secret="${id}-f${k}"><span class="n">${k + 1}</span>
          <div class="ico-bubble" style="width:46px;height:46px">${ico(f.icon, "ico")}</div><h4>${esc(f.title)}</h4><p>${esc(f.text)}</p><span class="tap">Открыть →</span></button>`).join("")}</div></article>`;
    },

    timeline(b, id) {
      return `<article class="block" id="${id}"><h3 class="title">${esc(b.title)}</h3><p class="hook">Листай годы стрелками или нажимай на даты.</p>
        <div class="timeline"><div class="tl-track">${C.timeline.map((t, k) => `<button type="button" class="tl-year" data-k="${k}">${esc(t.year)}</button>`).join("")}</div>
        <div class="tl-line"><i></i></div>
        <div class="tl-card" aria-live="polite"><div class="big"></div><div><h4></h4><p></p></div>
        <div class="tl-nav"><button type="button" data-d="-1" aria-label="Назад">←</button><button type="button" data-d="1" aria-label="Вперёд">→</button></div></div></div></article>`;
    },

    quest(b, id) {
      const Q = C.quest;
      return `<article class="block" id="${id}"><h3 class="title">${esc(b.title)}</h3><p class="hook">${esc(Q.intro)}</p>
        <div class="quest"><div><div class="pic"><img src="${esc(Q.image)}" alt="Парк и дворец"></div>
          <div class="hint"><b>Подсказка</b>${esc(Q.hint)}</div></div>
          <div><ul class="checklist">${Q.tasks.map((t, k) => `<li><label><input type="checkbox" data-k="${k}"><span><span class="t">${esc(t.title)}</span><span class="tip">${esc(t.tip)}</span></span></label></li>`).join("")}</ul>
          <div class="quest-progress"><span class="lbl">0 / ${Q.tasks.length}</span><div class="bar"><i></i></div></div>
          <div class="quest-done">${esc(C.questDone || "Квест пройден! Теперь ты настоящий исследователь города.")}</div></div></div></article>`;
    },

    quiz(b, id) {
      return `<article class="block" id="${id}"><h3 class="title">${esc(b.title)}</h3><p class="hook">${C.quiz.length} вопросов. Ответы — сразу после выбора.</p><div class="quiz"></div></article>`;
    }
  };

  /* ---------- Сборка страницы ---------- */
  function build() {
    document.title = `${C.name}. ${C.tagline} — Нескучная история городов`;
    $("#hero-img").src = C.heroImage;
    $("#hero-img").alt = C.name;
    $("#city-issue").textContent = C.region || "";
    $("#city-name").textContent = C.name;
    $("#city-tagline").textContent = C.tagline;
    $("#city-badge").innerHTML = ico("palace") + esc(C.heroBadge);
    $("#city-intro").innerHTML = C.intro.map((p) => `<p>${esc(p)}</p>`).join("");
    $("#city-reasons").innerHTML = C.reasons.map((r) => `<li><div class="ico-bubble">${ico(r.icon)}</div><div><b>${esc(r.title)}</b><span>${esc(r.text)}</span></div></li>`).join("");

    $("#chapters-nav-list").innerHTML = C.chapters.map((ch) => `<a href="#${ch.id}"><span class="n">${ch.num}</span>${esc(ch.title)}</a>`).join("");

    $("#chapters").innerHTML = C.chapters.map((ch) => {
      let storyIdx = 0;
      const blocks = ch.blocks.map((b, k) => {
        const id = `${ch.id}-b${k}`;
        const fn = R[b.type] || R.story;
        return fn(b, id, b.img ? storyIdx++ : 0);
      }).join("");
      return `<section class="chapter wrap" id="${ch.id}">
        <header class="chapter-head"><span class="num" aria-label="Часть ${ch.num}">${ch.num}</span><h2>${esc(ch.title)}</h2></header>
        ${blocks}</section>`;
    }).join("");

    // фон блоков: в «голубых» главах блок может стоять на белой полосе (band: "white") или жёлтой (band: "sun")
    $$("main#chapters>.chapter").forEach((sec, ci) => {
      const own = C.chapters[ci].blocks;
      $$(":scope > .block", sec).forEach((el, k) => {
        const white = own[k] && own[k].band === "white";
        if (white) el.classList.add("band-white");
        if (own[k] && own[k].band === "sun") el.classList.add("band-sun");
        el.classList.add(ci % 2 && !white ? "on-blue" : "on-white");
      });
    });

    const pc = $("#photo-credits");
    if (pc && C.photoCredits) pc.innerHTML = C.photoCredits.map((p) => `<li>${esc(p.what)} — ${esc(p.author)}, <a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.license)}</a> (Wikimedia Commons)</li>`).join("");
    $("#sources").innerHTML = C.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a></li>`).join("");
    secretsTotal = $$("[data-secret]").length;
    updateCounter();
  }

  /* ---------- Интерактив ---------- */
  function wire() {
    // легенда в рубрике
    $$(".rub--legend .reveal-btn").forEach((btn) => btn.addEventListener("click", () => {
      const box = btn.closest(".rub--legend"); box.classList.add("open"); reveal(box.dataset.secret);
    }));

    // версии названия
    $$(".block").forEach((blk) => {
      const btns = $$(".versions button", blk); if (!btns.length) return;
      const ch = C.chapters.flatMap((c) => c.blocks).find((b) => b.type === "versions" && blk.id && b.items);
      const items = ch.items;
      btns.forEach((btn) => btn.addEventListener("click", () => {
        btns.forEach((x) => x.classList.toggle("on", x === btn));
        const v = items[+btn.dataset.k];
        $(".version-panel", blk).innerHTML = `<span class="tag tag--${v.verdict}">${VERDICT[v.verdict]}</span><p>${esc(v.text)}</p>`;
        reveal(btn.dataset.secret);
      }));
    });

    // карточки-перевёртыши
    $$(".flip").forEach((card) => {
      const go = () => { card.classList.toggle("open"); reveal(card.dataset.secret); };
      card.addEventListener("click", go);
      card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });

    // таблички
    $$(".block").forEach((blk) => {
      const signs = $$(".sign", blk); if (!signs.length) return;
      const m = /^(.*)-b(\d+)$/.exec(blk.id || "");
      const own = m && (C.chapters.find((c) => c.id === m[1]) || {}).blocks;
      const ownBlock = own && own[+m[2]];
      const data = (ownBlock && ownBlock.type === "names" ? ownBlock : C.chapters.flatMap((c) => c.blocks).find((b) => b.type === "names")).items;
      signs.forEach((s) => s.addEventListener("click", () => {
        signs.forEach((x) => x.classList.toggle("on", x === s));
        const n = data[+s.dataset.k];
        $(".sign-panel", blk).innerHTML = `<b style="font-size:20px">${esc(n.name)}</b> <span class="tag tag--version">${esc(n.years)}</span><p style="margin-top:8px">${esc(n.text)}</p>`;
        reveal(s.dataset.secret);
      }));
    });

    // кружочки: нажатие открывает секрет, повторное — закрывает
    $$(".spots").forEach((box) => {
      const blk = box.closest(".block"), panel = $(".spot-panel", blk), spots = $$(".spot", box);
      const [, chId, n] = /^(.*)-b(\d+)$/.exec(blk.id);
      const items = C.chapters.find((c) => c.id === chId).blocks[+n].items;
      spots.forEach((s) => {
        if (secrets.has(s.dataset.secret)) s.classList.add("seen");
        s.addEventListener("click", () => {
          const open = !s.classList.contains("on");
          spots.forEach((x) => { const on = open && x === s; x.classList.toggle("on", on); x.setAttribute("aria-expanded", on); });
          panel.hidden = !open;
          if (!open) return;
          const it = items[+s.dataset.k];
          panel.innerHTML = `${it.img ? `<img src="${esc(it.img)}" alt="${esc(it.title)}">` : ""}<div><h4>${esc(it.title)}</h4>${it.teaser ? `<p class="spot-teaser">${esc(it.teaser)}</p>` : ""}<p>${esc(it.text)}</p></div>`;
          s.classList.add("seen"); reveal(s.dataset.secret);
          panel.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        });
      });
    });

    // 10 фактов
    $$(".fact-card").forEach((c) => c.addEventListener("click", () => { c.classList.add("open"); reveal(c.dataset.secret); }));

    // шкала
    const tl = $(".timeline");
    if (tl) {
      let cur = 0; const years = $$(".tl-year", tl); const T = C.timeline;
      const show = (k) => {
        cur = Math.max(0, Math.min(T.length - 1, k));
        years.forEach((y, j) => y.classList.toggle("on", j === cur));
        years[cur].scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
        $(".tl-card .big", tl).textContent = T[cur].year;
        $(".tl-card h4", tl).textContent = T[cur].title;
        $(".tl-card p", tl).textContent = T[cur].text;
        $(".tl-line i", tl).style.width = `${(cur / (T.length - 1)) * 100}%`;
        const [prev, next] = $$(".tl-nav button", tl); prev.disabled = cur === 0; next.disabled = cur === T.length - 1;
      };
      years.forEach((y) => y.addEventListener("click", () => show(+y.dataset.k)));
      $$(".tl-nav button", tl).forEach((b) => b.addEventListener("click", () => show(cur + +b.dataset.d)));
      // первая отрисовка без прокрутки страницы
      cur = 0; years[0].classList.add("on");
      $(".tl-card .big", tl).textContent = T[0].year; $(".tl-card h4", tl).textContent = T[0].title; $(".tl-card p", tl).textContent = T[0].text;
      $$(".tl-nav button", tl)[0].disabled = true;
    }

    // квест
    const boxes = $$(".checklist input");
    if (boxes.length) {
      const state = load("quest", []);
      const upd = () => {
        const done = boxes.filter((b) => b.checked).length;
        $(".quest-progress .lbl").textContent = `${done} / ${boxes.length}`;
        $(".quest-progress .bar i").style.width = `${(done / boxes.length) * 100}%`;
        $(".quest-done").classList.toggle("show", done === boxes.length);
        save("quest", boxes.map((b) => b.checked));
      };
      boxes.forEach((b, k) => { b.checked = !!state[k]; b.addEventListener("change", upd); });
      upd();
    }

    // викторина
    const qz = $(".quiz");
    if (qz) {
      let i = 0, score = 0;
      const render = () => {
        if (i >= C.quiz.length) {
          const best = Math.max(score, load("quizBest", 0)); save("quizBest", best);
          const msg = score === C.quiz.length ? "Идеально! Ты знаешь все секреты." : score >= C.quiz.length / 2 ? "Отлично! Ещё немного — и ты эксперт." : "Неплохое начало. Загляни в главы ещё раз!";
          qz.innerHTML = `<div class="quiz-result"><div class="score">${score} / ${C.quiz.length}</div><p class="hook" style="margin-top:12px">${msg}</p><button class="btn" type="button" id="quiz-again">Пройти ещё раз</button></div>`;
          $("#quiz-again").onclick = () => { i = 0; score = 0; render(); };
          return;
        }
        const Q = C.quiz[i];
        qz.innerHTML = `<div class="quiz-top"><span>Вопрос ${i + 1} из ${C.quiz.length}</span><span>Верно: ${score}</span></div>
          <div class="quiz-q">${esc(Q.q)}</div>
          <div class="quiz-opts">${Q.options.map((o, k) => `<button type="button" data-k="${k}">${esc(o)}</button>`).join("")}</div>
          <div class="quiz-explain"></div>`;
        $$(".quiz-opts button", qz).forEach((btn) => btn.addEventListener("click", () => {
          const k = +btn.dataset.k, ok = k === Q.correct;
          if (ok) score++;
          $$(".quiz-opts button", qz).forEach((x, j) => { x.disabled = true; if (j === Q.correct) x.classList.add("right"); });
          if (!ok) btn.classList.add("wrong");
          const ex = $(".quiz-explain", qz);
          ex.innerHTML = `<b>${ok ? "Верно!" : "Не совсем."}</b> ${esc(Q.explain)}`; ex.classList.add("show");
          const nx = document.createElement("button"); nx.className = "btn quiz-next"; nx.type = "button";
          nx.textContent = i + 1 < C.quiz.length ? "Следующий вопрос →" : "Узнать результат";
          nx.onclick = () => { i++; render(); }; qz.appendChild(nx);
        }));
      };
      render();
    }

    // сброс прогресса
    const rs = $("#reset-progress");
    if (rs) rs.addEventListener("click", (e) => {
      e.preventDefault(); try { ["secrets", "quest", "quizBest"].forEach((k) => localStorage.removeItem(KEY(k))); } catch (err) {} location.reload();
    });

    // появление блоков, активная глава, прогресс чтения
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".block").forEach((b) => io.observe(b));
    const links = $$("#chapters-nav-list a");
    const chio = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${e.target.id}`));
    }), { rootMargin: "-40% 0px -55% 0px" });
    $$(".chapter").forEach((c) => chio.observe(c));
    const bar = $(".progress");
    const onScroll = () => { const h = document.documentElement; bar.style.width = `${(h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100}%`; };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  build();
  wire();
})();
