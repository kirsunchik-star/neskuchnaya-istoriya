// Главная: меню, примеры из Гатчины, города, викторина.
{
  const $ = (id) => document.getElementById(id);
  const cities = window.CITIES;
  const forms = (n, a, b, c) => n + " " + (n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? b : c);

  /* Города: пока оплаты нет, все 12 открыты */
  $("rail").innerHTML = cities.map((c) => `<li><div class="pic"><img src="assets/img/glavnaya/${c.id}.jpg" width="960" height="640" loading="lazy" alt="${c.alt}"><div><span class="pill">${forms(c.ch, "глава", "главы", "глав")}</span></div></div>
    <h3>${c.name}</h3><p>${c.ask}</p><a class="btn" href="${c.id}/index.html" aria-label="Читать: ${c.name}">Читать</a></li>`).join("");
  document.querySelectorAll(".arrows button").forEach((b) => b.addEventListener("click", () => $("rail").scrollBy({ left: b.dataset.d * 656, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" })));

  /* Меню */
  const menu = $("menu"), nav = $("nav");
  const toggle = (on) => { nav.classList.toggle("open", on); menu.setAttribute("aria-expanded", on); menu.setAttribute("aria-label", on ? "Закрыть меню" : "Меню"); };
  menu.addEventListener("click", () => toggle(!nav.classList.contains("open")));
  nav.addEventListener("click", () => toggle(false));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { toggle(false); menu.focus(); } });

  /* Кнопка «А+» увеличивает всю страницу. Шапка остаётся прежнего размера, иначе на телефоне она не помещается */
  const head = document.querySelector(".head");
  new MutationObserver(() => { const z = parseFloat(document.body.style.zoom); head.style.zoom = z > 1 ? 1 / z : ""; }).observe(document.body, { attributeFilter: ["style"] });

  /* Примеры: настоящие блоки путеводителя про Гатчину. Shadow DOM держит их стили отдельно от стилей этой страницы */
  const G = window.GUIDE, root = $("demo").attachShadow({ mode: "open" });
  root.innerHTML = `<link rel="stylesheet" href="assets/css/glavnaya-primer.css?v=1"><style>
    :host{display:block}.gbody{background:transparent;padding:0}main#chapters>.chapter,main#chapters>.chapter:first-child{padding:0;border:0}
    .block,.block:first-child{padding:0;border:0;opacity:1;transform:none}.block+.block{margin-top:44px}
    @media(max-width:700px){.facts-grid{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:210px;overflow-x:auto;padding-bottom:12px}}
  </style><div class="gbody"></div>`;
  const box = root.querySelector(".gbody");
  const all = (s) => [...box.querySelectorAll(s)];
  const wire = () => {
    all(".flip").forEach((f) => { const go = () => f.classList.toggle("open"); f.addEventListener("click", go);
      f.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } }); });
    all(".fact-card").forEach((f) => f.addEventListener("click", () => f.classList.add("open")));
    all(".sign").forEach((s) => s.addEventListener("click", () => { all(".sign").forEach((x) => x.classList.toggle("on", x === s)); const n = G.names[+s.dataset.k];
      box.querySelector(".sign-panel").innerHTML = `<b style="font-size:20px">${n.name}</b> <span class="tag tag--version">${n.years}</span><p style="margin-top:8px">${n.text}</p>`; }));
    const checks = all(".checklist input");
    const count = () => { const done = checks.filter((x) => x.checked).length; box.querySelector(".quest-progress .lbl").textContent = `${done} / ${checks.length}`;
      box.querySelector(".quest-progress .bar i").style.width = `${(done / checks.length) * 100}%`; box.querySelector(".quest-done").classList.toggle("show", done === checks.length); };
    checks.forEach((x) => x.addEventListener("change", count));
    const years = all(".tl-year"), T = G.timeline;
    if (years.length) {
      let cur = 0; const [prev, next] = all(".tl-nav button"), track = box.querySelector(".tl-track");
      const go = (k) => { cur = k; years.forEach((y, i) => y.classList.toggle("on", i === k));
        track.scrollLeft = years[k].offsetLeft - track.offsetLeft - track.clientWidth / 2 + years[k].offsetWidth / 2;
        box.querySelector(".tl-card .big").textContent = T[k].year; box.querySelector(".tl-card h4").textContent = T[k].title; box.querySelector(".tl-card p").textContent = T[k].text;
        box.querySelector(".tl-line i").style.width = `${(k / (T.length - 1)) * 100}%`; prev.disabled = !k; next.disabled = k === T.length - 1; };
      years.forEach((y, i) => y.addEventListener("click", () => go(i))); prev.addEventListener("click", () => go(cur - 1)); next.addEventListener("click", () => go(cur + 1)); go(0);
    }
  };
  let now = 0;
  $("tabs").innerHTML = ["История простыми словами", "А вы знали?", "Правда или легенда?", "Квесты для прогулок", "Лента времени"].map((t, i) => `<button type="button" role="tab" id="tab${i}" aria-controls="demo">${t}</button>`).join("");
  const tabs = [...$("tabs").children];
  const pick = (i) => {
    now = i; tabs.forEach((t, k) => { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; });
    $("demo").setAttribute("aria-labelledby", "tab" + i); $("demo").classList.toggle("sky", i === 2); box.innerHTML = G.blocks[i]; wire();
    $("tabs").scrollLeft = tabs[i].offsetLeft - $("tabs").offsetLeft - 60;
  };
  pick(0);
  $("tabs").addEventListener("click", (e) => { const i = tabs.indexOf(e.target.closest("button")); if (i >= 0) pick(i); });
  $("tabs").addEventListener("keydown", (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { pick((now + d + tabs.length) % tabs.length); tabs[now].focus({ preventScroll: true }); } });
  const mark = (all, b, right) => { all.forEach((x) => { x.disabled = true; }); all[right].classList.add("yes"); if (b !== all[right]) b.classList.add("no"); return b === all[right]; };

  /* Викторина */
  const quiz = window.QUIZ;
  let n = 0, right = 0;
  const ask = (focus) => {
    const q = quiz[n];
    $("q").innerHTML = `<p class="num">${n + 1} из ${quiz.length}</p><h3 tabindex="-1">${q.q}</h3><div class="ans">${q.options.map((o) => `<button type="button">${o}</button>`).join("")}</div><div class="out"></div>`;
    if (focus) $("q").querySelector("h3").focus({ preventScroll: true });
  };
  $("q").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.again !== undefined) { n = right = 0; return ask(true); }
    if (b.dataset.next !== undefined) {
      if (++n < quiz.length) return ask(true);
      $("q").innerHTML = `<div class="end"><p class="score">${right} из ${quiz.length}</p><h3 tabindex="-1">Верных ответов</h3><button type="button" class="btn" data-again>Сыграть ещё раз</button></div>`;
      return $("q").querySelector("h3").focus({ preventScroll: true });
    }
    const hit = mark([...$("q").querySelectorAll(".ans button")], b, quiz[n].correct); right += hit;
    $("q").querySelector(".out").innerHTML = `<p><b>${hit ? "Верно!" : "Не угадали."}</b> ${quiz[n].explain}</p><button type="button" class="btn" data-next>${n < quiz.length - 1 ? "Следующий вопрос" : "Посмотреть итог"}</button>`;
    $("q").querySelector("[data-next]").focus({ preventScroll: true });
  });
  ask();

  $("credit").innerHTML = 'Викисклад. ' + cities.filter((c) => c.photo).map((c) => `<a href="${c.photo[2]}">${c.name}</a>, ${c.photo[0]}, ${c.photo[1]}`).join("; ") + '; <a href="https://commons.wikimedia.org/wiki/File:741._Гатчина._Монумент_подводной_лодки_С.К._Джевецкого.jpg">памятник подводной лодке</a> (кадрировано), GAlexandrova, CC BY-SA 4.0; <a href="https://commons.wikimedia.org/wiki/File:%D0%9E%D1%82%D1%80%D0%B0%D0%B6%D0%B5%D0%BD%D0%B8%D0%B5._%D0%92%D0%B8%D0%B4_%D0%BD%D0%B0_%D0%9A%D0%B0%D1%80%D0%BF%D0%B8%D0%BD_%D0%BC%D0%BE%D1%81%D1%82_%D0%B8_%D0%91%D0%BE%D0%BB%D1%8C%D1%88%D0%BE%D0%B9_%D0%93%D0%B0%D1%82%D1%87%D0%B8%D0%BD%D1%81%D0%BA%D0%B8%D0%B9_%D0%B4%D0%B2%D0%BE%D1%80%D0%B5%D1%86._%D0%9C%D1%83%D0%B7%D0%B5%D0%B9-%D0%B7%D0%B0%D0%BF%D0%BE%D0%B2%D0%B5%D0%B4%D0%BD%D0%B8%D0%BA_%C2%AB%D0%93%D0%B0%D1%82%D1%87%D0%B8%D0%BD%D0%B0%C2%BB._%D0%93%D0%B0%D1%82%D1%87%D0%B8%D0%BD%D0%B0._%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B3%D1%80%D0%B0%D0%B4%D1%81%D0%BA%D0%B0%D1%8F_%D0%BE%D0%B1%D0%BB._%D0%98%D1%8E%D0%BB_-_panoramio.jpg">Карпин пруд</a>, Vadim Indeikin, CC BY-SA 3.0.';
}
