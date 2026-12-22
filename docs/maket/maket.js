// Главная: игра «Правда или легенда», квест и викторина в сценарии поездки, выбор города, вход и покупка.
// Данные лежат в cities.js и взяты из docs/data.
{
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const { towns, legends, quiz, quest } = window.MAKET;

  /* Правда или легенда */
  if ($("lg-opts")) {
  let ln = 0;
  const picture = (id, alt) => { const img = $("lg-img"); if (img.getAttribute("src") === `img/${id}.jpg`) return; img.classList.remove("in"); void img.offsetWidth; img.classList.add("in"); img.src = `img/${id}.jpg`; img.alt = alt; };
  const askLegend = () => {
    const l = legends[ln];
    $("lg-city").textContent = l.city; $("lg-q").textContent = l.q; picture(l.img, l.city);
    $("lg-opts").hidden = false; $("lg-a").hidden = true;
    new Image().src = `img/${l.after}.jpg`;
  };
  $("lg-opts").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const l = legends[ln];
    $("lg-v").textContent = `${+b.dataset.v === l.v ? "Верно!" : "А вот и нет!"} Это ${l.v ? "правда" : "легенда"}.`;
    $("lg-t").textContent = l.a; $("lg-task").textContent = l.task; $("lg-tip").textContent = l.tip;
    picture(l.after, l.after === "grotto" ? "Грот «Эхо» в Гатчинском парке" : l.city);
    $("lg-next").textContent = ln < legends.length - 1 ? "Следующая загадка" : "Сыграть ещё раз";
    $("lg-opts").hidden = true; $("lg-a").hidden = $("pitch").hidden = false; $("lg-next").focus({ preventScroll: true });
  });
  $("lg-next").addEventListener("click", () => {
    ln = (ln + 1) % legends.length; askLegend();
    $("lg-opts").firstElementChild.focus({ preventScroll: true });
  });
  askLegend();

  }
  /* Города */
  const lock = '<svg class="ico" viewBox="0 0 48 48" aria-hidden="true"><path d="M12 22h24v18H12zM17 22v-6a7 7 0 0 1 14 0v6M24 29v5"/></svg>';
  const names = $("names");
  names.innerHTML = towns.map((t) => `<button type="button" role="tab" id="c-${t.id}" aria-controls="city">${esc(t.name)}</button>`).join("");
  const showTown = (i) => {
    const t = towns[i], open = t.id === "gatchina";
    [...names.children].forEach((b, k) => { b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1; });
    $("city").setAttribute("aria-labelledby", "c-" + t.id);
    $("city").innerHTML = `<img src="img/${t.id}.jpg" alt="${esc(t.name)}">
      <div class="body"><p class="city-name">${esc(t.name)}</p><h3>${esc(t.ask)}</h3>
        <details><summary>Исторические разделы</summary><ol>${t.parts.map((p) => `<li>${esc(p)}</li>`).join("")}</ol></details>
        <p class="sum">Заданий для прогулки: ${t.quest}. Легенд: ${t.legends}.</p>
        <a class="btn" href="${open ? "gatchina.html" : "#price"}">${open ? "" : lock}${open ? "Узнать ответ" : "Открыть все города"}</a></div>`;
  };
  names.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    showTown([...names.children].indexOf(b));
    names.scrollTo({ left: b.offsetLeft - names.offsetLeft - 40, behavior: "smooth" });
  });
  names.addEventListener("keydown", (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
    e.preventDefault(); const all = [...names.children], i = (all.indexOf(document.activeElement) + d + all.length) % all.length;
    showTown(i); all[i].focus();
  });
  showTown(towns.findIndex((t) => t.id === "gatchina"));

  /* Викторина */
  if ($("qz-opts")) {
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
    $("qz-a").textContent = q.explain; $("qz-a").hidden = $("qz-next").hidden = false;
    $("qz-next").textContent = qn < quiz.length - 1 ? "Дальше" : "Узнать результат"; $("qz-next").focus({ preventScroll: true });
  });
  $("qz-next").addEventListener("click", () => {
    if (qn >= quiz.length) { qn = qok = 0; return askQuiz(); }
    if (++qn < quiz.length) return askQuiz();
    $("qz-city").textContent = "Результат"; $("qz-n").textContent = ""; $("qz-q").textContent = `Верных ответов: ${qok} из ${quiz.length}`;
    $("qz-opts").hidden = true; $("qz-a").textContent = "Своя викторина есть у каждого города."; $("qz-next").textContent = "Пройти ещё раз";
  });
  askQuiz();

  }
  /* Квест */
  if ($("qs")) {
  $("qs").innerHTML = quest.map((q, i) => `<label for="qs-${i}"><input type="checkbox" id="qs-${i}">${esc(q)}</label>`).join("");
  const countQuest = () => { $("qs-n").textContent = `Найдено ${$("qs").querySelectorAll(":checked").length} из ${quest.length}`; };
  $("qs").addEventListener("change", countQuest); countQuest();

  }
  /* Оплата и вход ещё не подключены */
  $("buy").addEventListener("submit", (e) => { e.preventDefault(); $("buy-note").innerHTML = 'Оплата скоро заработает. А пока <a href="gatchina.html">откройте Гатчину бесплатно</a>.'; });
  const dlg = $("login");
  document.querySelectorAll("[data-login]").forEach((b) => b.addEventListener("click", () => { $("login-note").textContent = ""; dlg.showModal(); }));
  $("login-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  $("login-form").addEventListener("submit", (e) => { e.preventDefault(); $("login-note").textContent = "Вход заработает вместе с оплатой."; });

  /* Кнопка покупки внизу экрана телефона */
  const moved = () => document.body.classList.toggle("moved", scrollY > 600);
  addEventListener("scroll", moved, { passive: true }); moved();
  new IntersectionObserver((es) => document.body.classList.toggle("at-price", es[0].isIntersecting)).observe($("price"));

  $("credit").innerHTML = "Wikimedia Commons: " + towns.filter((t) => t.photo).map((t) => `<a href="${esc(t.photo[2])}">${esc(t.name)}</a>, ${esc(t.photo[0])}, ${esc(t.photo[1])}`).join("; ") + ".";
}
