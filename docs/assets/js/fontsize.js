/* Кнопки «А− / А+»: увеличить или уменьшить текст. Выбор сохраняется в браузере. */
(function () {
  var STEPS = [0.9, 1, 1.15, 1.3, 1.5], KEY = "ni-font-step";
  var i = 1;
  try { var s = parseInt(localStorage.getItem(KEY), 10); if (s >= 0 && s < STEPS.length) i = s; } catch (e) {}
  var box = document.createElement("div");
  box.className = "font-ctl";
  box.setAttribute("role", "group");
  box.setAttribute("aria-label", "Размер текста");
  box.innerHTML =
    '<button type="button" data-d="-1" aria-label="Уменьшить текст">А<span>−</span></button>' +
    '<button type="button" data-d="1" aria-label="Увеличить текст">А<span>+</span></button>';
  function apply() {
    document.body.style.zoom = STEPS[i] === 1 ? "" : STEPS[i];
    box.style.zoom = STEPS[i] === 1 ? "" : 1 / STEPS[i]; // сами кнопки не растут
    box.querySelector('[data-d="-1"]').disabled = i === 0;
    box.querySelector('[data-d="1"]').disabled = i === STEPS.length - 1;
    try { localStorage.setItem(KEY, i); } catch (e) {}
  }
  box.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b || b.disabled) return;
    i = Math.min(STEPS.length - 1, Math.max(0, i + parseInt(b.dataset.d, 10)));
    apply();
  });
  document.body.appendChild(box);
  apply();
})();
