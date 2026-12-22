// Новая главная: истории на первом экране, выбор города, интерактив, вход и покупка.
// Тексты городов лежат в cities.js и взяты из docs/data.
{
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const { towns, legends, quiz, timeline, quest } = window.MAKET;

  /* Первый экран: следующая история */
  let at = towns.findIndex((t) => t.id === "peterhof");
  $("st-next").addEventListener("click", () => {
    at = (at + 5) % towns.length; // шаг 5 обходит все 12 городов вразнобой
    const t = towns[at], img = $("st-img");
    img.classList.remove("in"); void img.offsetWidth; img.classList.add("in");
    img.src = `img/${t.id}.jpg`; img.alt = t.name;
    $("st-city").textContent = t.name; $("st-hook").textContent = t.hook; $("st-more").textContent = t.more;
    new Image().src = `img/${towns[(at + 5) % towns.length].id}.jpg`;
  });

  /* Города */
  const lock = '<svg class="ico" viewBox="0 0 48 48" aria-hidden="true"><path d="M12 22h24v18H12zM17 22v-6a7 7 0 0 1 14 0v6M24 29v5"/></svg>';
  const names = $("names");
  names.innerHTML = towns.map((t) => `<button type="button" role="tab" id="c-${t.id}" aria-controls="city">${esc(t.name)}</button>`).join("");
  const showTown = (i) => {
    const t = towns[i], open = t.id === "gatchina";
    [...names.children].forEach((b, k) => { b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1; });
    $("city").setAttribute("aria-labelledby", "c-" + t.id);
    $("city").innerHTML = `<div class="pic"><img src="img/${t.id}.jpg" alt="${esc(t.name)}">${open ? "" : `<span class="state">${lock}Откроется после покупки</span>`}</div>
      <div class="body"><div><h3>${esc(t.name)}</h3><p class="motto">${esc(t.tag)}</p>
        <div class="hook"><b>${esc(t.hook)}</b>${esc(t.more)}</div>
        <a class="btn" href="${open ? "../gatchina/index.html" : "#price"}">${open ? "Читать Гатчину" : "Открыть все города"}</a></div>
      <div><ol>${t.parts.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>
        <p class="nums">Фактов: ${t.facts}. Легенд: ${t.legends}. Заданий: ${t.quest}. Вопросов: ${t.quiz}.</p></div></div>`;
  };
  // Стрелки на клавиатуре для вкладок и списка городов
  const keys = (box, go) => box.addEventListener("keydown", (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
    e.preventDefault(); const all = [...box.children], i = (all.indexOf(document.activeElement) + d + all.length) % all.length;
    go(i); all[i].focus();
  });
  names.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    showTown([...names.children].indexOf(b));
    names.scrollTo({ left: b.offsetLeft - names.offsetLeft - 40, behavior: "smooth" });
  });
  keys(names, showTown); showTown(0);

  /* Вкладки интерактива */
  const tabs = document.querySelector(".tabs");
  const showTab = (i) => {
    [...tabs.children].forEach((b, k) => { b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1; $("p-" + b.dataset.t).hidden = k !== i; });
    $("play").dataset.tab = tabs.children[i].dataset.t;
  };
  tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { showTab([...tabs.children].indexOf(b)); tabs.scrollTo({ left: b.offsetLeft - tabs.offsetLeft - 20, behavior: "smooth" }); } });
  keys(tabs, showTab);

  /* Легенда или правда? */
  let ln = 0, lok = 0;
  const askLegend = () => {
    const l = legends[ln];
    $("lg-city").textContent = l.city; $("lg-n").textContent = `${ln + 1} из ${legends.length}`; $("lg-q").textContent = l.q;
    $("lg-opts").hidden = false; $("lg-a").hidden = $("lg-next").hidden = true;
  };
  $("lg-opts").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const l = legends[ln], hit = +b.dataset.v === l.v; lok += hit;
    $("lg-a").textContent = `${hit ? "Верно!" : "А вот и нет!"} Это ${l.v ? "правда" : "легенда"}. ${l.a}`;
    $("lg-opts").hidden = true; $("lg-a").hidden = $("lg-next").hidden = false;
    $("lg-next").textContent = ln < legends.length - 1 ? "Дальше" : "Узнать результат"; $("lg-next").focus({ preventScroll: true });
  });
  $("lg-next").addEventListener("click", () => {
    if (ln >= legends.length) { ln = lok = 0; return askLegend(); }
    if (++ln < legends.length) return askLegend();
    $("lg-city").textContent = "Результат"; $("lg-n").textContent = ""; $("lg-q").textContent = `Угадано ${lok} из ${legends.length}`;
    $("lg-a").textContent = "А в коллекции таких историй 67."; $("lg-next").textContent = "Сыграть ещё раз";
  });
  askLegend();

  /* Викторина */
  let qn = 0, qok = 0;
  const askQuiz = () => {
    const q = quiz[qn];
    $("qz-city").textContent = q.city; $("qz-n").textContent = `${qn + 1} из ${quiz.length}`; $("qz-q").textContent = q.q;
    $("qz-opts").innerHTML = q.options.map((o) => `<button type="button">${esc(o)}</button>`).join("");
    $("qz-opts").hidden = false; $("qz-a").hidden = $("qz-next").hidden = true;
  };
  $("qz-opts").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || b.disabled) return;
    const q = quiz[qn], all = [...$("qz-opts").children], i = all.indexOf(b);
    qok += i === q.correct; all.forEach((x) => { x.disabled = true; });
    if (i !== q.correct) b.classList.add("no"); all[q.correct].classList.add("yes");
    $("qz-a").style.marginTop = "18px"; $("qz-a").textContent = q.explain; $("qz-a").hidden = $("qz-next").hidden = false;
    $("qz-next").textContent = qn < quiz.length - 1 ? "Дальше" : "Узнать результат"; $("qz-next").focus({ preventScroll: true });
  });
  $("qz-next").addEventListener("click", () => {
    if (qn >= quiz.length) { qn = qok = 0; return askQuiz(); }
    if (++qn < quiz.length) return askQuiz();
    $("qz-city").textContent = "Результат"; $("qz-n").textContent = ""; $("qz-q").textContent = `Верных ответов: ${qok} из ${quiz.length}`;
    $("qz-opts").hidden = true; $("qz-a").textContent = "В коллекции 134 вопроса, своя викторина есть у каждого города."; $("qz-next").textContent = "Пройти ещё раз";
  });
  askQuiz();

  /* Лента времени */
  const tm = $("tm"); tm.max = timeline.length - 1;
  const showYear = () => { const t = timeline[+tm.value]; $("tm-year").textContent = t.year; $("tm-title").textContent = t.title; $("tm-text").textContent = t.text; tm.setAttribute("aria-valuetext", `${t.year}, ${t.title}`); };
  $("tm-from").textContent = timeline[0].year; $("tm-to").textContent = timeline.at(-1).year;
  tm.addEventListener("input", showYear); tm.value = 10; showYear();

  /* Квест */
  $("qs").innerHTML = quest.map((q, i) => `<label for="qs-${i}"><input type="checkbox" id="qs-${i}">${esc(q)}</label>`).join("");
  const countQuest = () => { $("qs-n").textContent = `Найдено ${$("qs").querySelectorAll(":checked").length} из ${quest.length}`; };
  $("qs").addEventListener("change", countQuest); countQuest();

  /* Макет: оплата и вход ещё не подключены */
  $("buy").addEventListener("submit", (e) => { e.preventDefault(); $("buy-note").textContent = "Это макет. Здесь откроется страница оплаты ЮKassa."; });
  const dlg = $("login");
  document.querySelectorAll("[data-login]").forEach((b) => b.addEventListener("click", () => { $("login-note").textContent = ""; dlg.showModal(); }));
  $("login-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  $("login-form").addEventListener("submit", (e) => { e.preventDefault(); $("login-note").textContent = "Это макет. Когда подключим доступ, ссылка придёт на почту."; });

  /* Кнопка покупки внизу экрана телефона */
  const moved = () => document.body.classList.toggle("moved", scrollY > 700);
  addEventListener("scroll", moved, { passive: true }); moved();
  const atPrice = new IntersectionObserver((es) => document.body.classList.toggle("at-price", es[0].isIntersecting));
  atPrice.observe($("price"));

  $("credit").innerHTML = "Wikimedia Commons: " + towns.filter((t) => t.photo).map((t) => `<a href="${esc(t.photo[2])}">${esc(t.name)}</a>, ${esc(t.photo[0])}, ${esc(t.photo[1])}`).join("; ") + ".";
}
