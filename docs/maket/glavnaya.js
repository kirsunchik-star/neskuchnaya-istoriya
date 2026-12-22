// Главная: меню, список городов, викторина, форма покупки, вход и нижняя панель на телефоне.
{
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const { towns, quiz } = window.MAKET;
  const wide = matchMedia("(min-width:901px)");

  /* События для будущей аналитики. Почту сюда не передаём. */
  const track = (event, block) => (window.dataLayer = window.dataLayer || []).push(block ? { event, block } : { event });
  track("view");
  document.addEventListener("click", (e) => { const a = e.target.closest("[data-buy]"); if (a) track("to_price", a.dataset.buy); });

  /* Меню на телефоне */
  const menu = $("menu"), nav = $("nav");
  const openMenu = (on) => { nav.classList.toggle("open", on); menu.setAttribute("aria-expanded", on); menu.textContent = on ? "Закрыть" : "Меню"; };
  menu.addEventListener("click", () => openMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) openMenu(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { openMenu(false); menu.focus(); } });

  /* Города: на широком экране фотография справа, на телефоне строка раскрывается на месте */
  const list = $("towns");
  list.innerHTML = towns.map((t) => `<li><button type="button" class="town" id="b-${t.id}" aria-expanded="false" aria-controls="p-${t.id}">${esc(t.name)}</button>
    <div class="panel" id="p-${t.id}" role="region" aria-labelledby="b-${t.id}" hidden>
      <img data-src="img/${t.id}.jpg" width="960" height="640" alt="${esc(t.alt)}">
      <p class="ask">${esc(t.ask)}</p>
      <button type="button" class="link" data-chapters="${t.id}" aria-expanded="false" aria-controls="h-${t.id}">Посмотреть главы</button>
      <ol id="h-${t.id}" hidden></ol>
    </div></li>`).join("");
  const panels = [...list.querySelectorAll(".panel")], rows = [...list.querySelectorAll(".town")];
  const show = (i) => panels.forEach((p, k) => {
    const on = k === i, img = p.querySelector("img");
    if (on && !img.src) img.src = img.dataset.src;
    p.hidden = !on; rows[k].setAttribute("aria-expanded", on);
  });
  // Главы берём из данных города: каждый файл записывает свой город в window.CITY
  const city = {};
  const load = (id) => city[id] ||= new Promise((ok, no) => {
    const s = document.createElement("script");
    s.src = `${list.dataset.src}${id}.js`; s.onload = () => ok(window.CITY.chapters.map((c) => c.title)); s.onerror = () => { delete city[id]; no(); };
    document.head.append(s);
  });
  list.addEventListener("click", async (e) => {
    const row = e.target.closest(".town"), more = e.target.closest("[data-chapters]");
    if (row) { const i = rows.indexOf(row), open = row.getAttribute("aria-expanded") === "true"; show(open && !wide.matches ? -1 : i); }
    if (more) {
      const box = $("h-" + more.dataset.chapters), on = box.hidden;
      if (on && !box.children.length) {
        try { box.innerHTML = (await load(more.dataset.chapters)).map((c) => `<li>${esc(c)}</li>`).join(""); }
        catch { more.textContent = "Главы не загрузились. Попробовать ещё раз"; return; }
      }
      box.hidden = !on; more.setAttribute("aria-expanded", on); more.textContent = on ? "Скрыть главы" : "Посмотреть главы";
    }
  });
  show(0);
  wide.addEventListener("change", () => { if (wide.matches && panels.every((p) => p.hidden)) show(0); });

  /* Викторина: один вопрос на экране, объяснение после любого ответа */
  let n = 0, right = 0;
  const ask = (focus) => {
    const q = quiz[n];
    $("q").innerHTML = `<p class="num">${n + 1} из ${quiz.length}</p><h3 tabindex="-1">${esc(q.q)}</h3>
      <div class="opts">${q.options.map((o) => `<button type="button">${esc(o)}</button>`).join("")}</div><div class="exp" hidden></div>`;
    if (focus) $("q").querySelector("h3").focus({ preventScroll: true });
  };
  $("q").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.next !== undefined) {
      if (++n < quiz.length) return ask(true);
      $("q").innerHTML = `<h3 tabindex="-1">Верных ответов: ${right} из ${quiz.length}</h3><p>Остальные истории ждут в путеводителе.</p><a class="btn" href="#price" data-buy="quiz">Открыть все города за 990 ₽</a>`;
      return $("q").querySelector("h3").focus({ preventScroll: true });
    }
    const q = quiz[n], all = [...$("q").querySelectorAll(".opts button")], i = all.indexOf(b), hit = i === q.correct;
    if (i < 0) return;
    right += hit; all.forEach((x) => { x.disabled = true; });
    all[q.correct].classList.add("yes"); all[q.correct].insertAdjacentHTML("beforeend", "<span>правильный ответ</span>");
    if (!hit) { b.classList.add("no"); b.insertAdjacentHTML("beforeend", "<span>ваш ответ</span>"); }
    const x = $("q").querySelector(".exp");
    x.innerHTML = `<p><b>${hit ? "Верно." : "Не совсем."}</b> ${esc(q.explain)}</p><button type="button" class="btn ghost" data-next>${n < quiz.length - 1 ? "Следующий вопрос" : "Посмотреть итог"}</button>`;
    x.hidden = false; x.querySelector("button").focus({ preventScroll: true });
  });
  ask();

  /* Почта: ошибку пишем словами, введённый адрес не стираем */
  const check = (input, note) => {
    const bad = !input.value.trim() ? "Введите адрес электронной почты." : !input.validity.valid ? "Проверьте адрес. Он должен выглядеть так: name@mail.ru" : "";
    input.setAttribute("aria-invalid", !!bad); note.classList.toggle("bad", !!bad);
    if (bad) { note.textContent = bad; input.focus(); }
    return !bad;
  };
  $("buy").addEventListener("submit", (e) => {
    e.preventDefault(); if (!check($("mail"), $("mail-note"))) return;
    track("payment_start"); $("mail-note").textContent = "Это макет: оплата ещё не подключена, деньги не списываются.";
  });
  const dlg = $("login");
  document.querySelectorAll("[data-login]").forEach((b) => b.addEventListener("click", () => { $("login-note").textContent = ""; $("login-note").classList.remove("bad"); $("login-mail").removeAttribute("aria-invalid"); dlg.showModal(); }));
  $("login-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  $("login-form").addEventListener("submit", (e) => { e.preventDefault(); if (check($("login-mail"), $("login-note"))) $("login-note").textContent = "Это макет: вход заработает вместе с оплатой."; });

  /* Панель покупки на телефоне: прячется у главной кнопки, у формы и при открытой клавиатуре */
  const seen = { main: true, form: false }, bar = $("bar");
  const update = () => bar.classList.toggle("on", !seen.main && !seen.form && !document.activeElement?.matches("input"));
  const watch = (el, key) => new IntersectionObserver((es) => { seen[key] = es.at(-1).isIntersecting; update(); }).observe(el);
  watch($("main-buy"), "main"); watch($("price"), "form");
  document.addEventListener("focusin", update); document.addEventListener("focusout", () => setTimeout(update));

  $("credit").innerHTML = 'Викисклад. Обложка: <a href="https://commons.wikimedia.org/wiki/File:Vyborg_06-2012_Castle_06.jpg">Выборгский замок</a>, А.Савин, Википедия, лицензия Free Art, кадрировано. Города: ' + towns.filter((t) => t.photo).map((t) => `<a href="${esc(t.photo[2])}">${esc(t.name)}</a>, ${esc(t.photo[0])}, ${esc(t.photo[1])}`).join("; ") + ".";
}
