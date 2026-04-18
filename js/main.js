(function () {
  "use strict";

  /** Слайдеры дресс-кода */
  function initSlider(root) {
    const track = root.querySelector("[data-slider-track]");
    const slides = track ? track.querySelectorAll("li") : [];
    const prev = root.querySelector("[data-prev]");
    const next = root.querySelector("[data-next]");
    const curEl = root.querySelector("[data-slider-current]");
    const totalEl = root.querySelector("[data-slider-total]");

    if (!track || slides.length === 0) return;

    let index = 0;
    const total = slides.length;

    if (totalEl) totalEl.textContent = String(total);

    function setTransform() {
      track.style.transform = "translateX(" + -index * 100 + "%)";
      if (curEl) curEl.textContent = String(index + 1);
    }

    function go(delta) {
      index = (index + delta + total) % total;
      setTransform();
    }

    if (prev) prev.addEventListener("click", function () { go(-1); });
    if (next) next.addEventListener("click", function () { go(1); });

    let startX = 0;
    let dragging = false;

    track.addEventListener(
      "touchstart",
      function (e) {
        if (!e.touches[0]) return;
        dragging = true;
        startX = e.touches[0].clientX;
      },
      { passive: true }
    );

    track.addEventListener(
      "touchend",
      function (e) {
        if (!dragging) return;
        dragging = false;
        const endX = e.changedTouches[0] ? e.changedTouches[0].clientX : startX;
        const dx = endX - startX;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      },
      { passive: true }
    );

    setTransform();
  }

  document.querySelectorAll("[data-slider]").forEach(initSlider);

  /** Таймер */
  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function initCountdown() {
    const el = document.querySelector(".timer[data-deadline]");
    if (!el) return;

    const deadlineStr = el.dataset.deadline;
    const deadline = deadlineStr ? new Date(deadlineStr).getTime() : NaN;
    if (Number.isNaN(deadline)) return;

    const daysEl = el.querySelector("[data-days]");
    const hoursEl = el.querySelector("[data-hours]");
    const minutesEl = el.querySelector("[data-minutes]");
    const secondsEl = el.querySelector("[data-seconds]");

    function tick() {
      const now = Date.now();
      let diff = deadline - now;
      if (diff < 0) diff = 0;

      const s = Math.floor(diff / 1000);
      const days = Math.floor(s / 86400);
      const hours = Math.floor((s % 86400) / 3600);
      const minutes = Math.floor((s % 3600) / 60);
      const seconds = s % 60;

      if (daysEl) daysEl.textContent = String(days);
      if (hoursEl) hoursEl.textContent = pad(hours);
      if (minutesEl) minutesEl.textContent = pad(minutes);
      if (secondsEl) secondsEl.textContent = pad(seconds);
    }

    tick();
    setInterval(tick, 1000);
  }

  initCountdown();

  /** Пожелания — несколько текстов */
  var wishesQuotes = [
    "Мы будем благодарны, если вы воздержитесь от традиционного «Горько!» — поцелуй не заказывают, он случается сам собой.",
    "Ваши тёплые слова в открытке или при встрече для нас ценнее любого подарка.",
    "Будем рады, если в этот день вы отложите телефоны и будете с нами здесь и сейчас.",
  ];

  function initWishes() {
    const block = document.querySelector("[data-wishes]");
    if (!block) return;

    const textEl = block.querySelector("[data-wishes-text]");
    const curEl = block.querySelector("[data-wishes-current]");
    const totalEl = block.querySelector("[data-wishes-total]");
    const prev = block.querySelector("[data-wishes-prev]");
    const next = block.querySelector("[data-wishes-next]");

    if (!textEl) return;

    var idx = 0;
    if (totalEl) totalEl.textContent = String(wishesQuotes.length);

    function render() {
      textEl.textContent = wishesQuotes[idx];
      if (curEl) curEl.textContent = String(idx + 1);
    }

    if (prev)
      prev.addEventListener("click", function () {
        idx = (idx - 1 + wishesQuotes.length) % wishesQuotes.length;
        render();
      });
    if (next)
      next.addEventListener("click", function () {
        idx = (idx + 1) % wishesQuotes.length;
        render();
      });

    render();
  }

  initWishes();

  /** Музыка */
  function initAudio() {
    const audio = document.getElementById("bg-audio");
    const btn = document.getElementById("music-toggle");
    if (!audio || !btn) return;

    btn.addEventListener("click", function () {
      if (audio.paused) {
        audio.play().then(function () {
          btn.setAttribute("aria-pressed", "true");
          btn.setAttribute("aria-label", "Выключить музыку");
        }).catch(function () {
          /* Нет файла или автозапрет — пользователь может положить трек в audio/music.mp3 */
        });
      } else {
        audio.pause();
        btn.setAttribute("aria-pressed", "false");
        btn.setAttribute("aria-label", "Включить музыку");
      }
    });
  }

  initAudio();

  /** RSVP — заглушка отправки (подключите бэкенд или Formspree) */
  var form = document.getElementById("guest-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = data.get("fullname");
      alert(
        "Спасибо, " + (name || "гость") + "! Ваш ответ принят.\n\n" +
          "Подключите отправку формы на сервер или сервис (Formspree, Google Forms и т.д.)."
      );
      form.reset();
    });
  }
})();
