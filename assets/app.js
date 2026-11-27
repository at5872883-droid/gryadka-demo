/* Грядка — общий скрипт для всех страниц */
(function () {
  "use strict";

  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  const page = document.body.dataset.page || "";
  const solidHeader = !document.querySelector(".hero, .page-head");
  const rub = n => new Intl.NumberFormat("ru-RU").format(Math.round(n)) + " ₽";
  const WM_NAME = "Григорьев Евгений Павлович";

  /* ---------------- данные ---------------- */
  const CATS = {
    veg: "Овощи и фрукты",
    dairy: "Молочное",
    bread: "Пекарня",
    pantry: "Кладовая",
    sub: "Подписка"
  };

  const PRODUCTS = {
    tomato: {
      name: "Помидоры на ветке", price: 390, unit: "1 кг", short: "/ кг", cat: "veg",
      img: "assets/tomato.jpg", badge: "Хит", meta: "1 кг · ферма «Сосновка»",
      desc: "Мясистые и сладкие, с тонкой кожицей. Снимаем с ветки в день отправки — поэтому помидоры пахнут теплицей, а не холодильником.",
      farm: "Ферма «Сосновка», 40 км от города", shelf: "5 дней при комнатной температуре",
      origin: "Россия, Ленинградская область", related: ["basil", "avocado", "onion"]
    },
    avocado: {
      name: "Авокадо Хасс", price: 240, unit: "2 шт", short: "/ 2 шт", cat: "veg",
      img: "assets/avocado.jpg", badge: "Спелое", meta: "2 шт · готово к ужину",
      desc: "Спелые, но не перезрелые: проверяем каждую партию нажатием у плодоножки. Идеальны для тоста и салата.",
      farm: "Плантация Valle Verde", shelf: "3 дня в холодильнике",
      origin: "Перу", related: ["tomato", "basil", "eggs"]
    },
    basil: {
      name: "Базилик зелёный", price: 120, unit: "пучок", short: "/ пучок", cat: "veg",
      img: "assets/basil.jpg", badge: "", meta: "пучок · 40 г",
      desc: "Выращен в грунте, а не в горшке. Держит аромат, если поставить стебель в стакан с водой.",
      farm: "Теплица «Зелёный двор»", shelf: "4 дня в стакане воды",
      origin: "Россия, Новгородская область", related: ["tomato", "avocado", "oil"]
    },
    onion: {
      name: "Лук красный", price: 90, unit: "1 кг", short: "/ кг", cat: "veg",
      img: "assets/onion.jpg", badge: "", meta: "1 кг · сладкий сорт",
      desc: "Сладкий сорт без резкой горечи: хорош в салат, на гриль и в маринад.",
      farm: "Ферма «Сосновка»", shelf: "до 3 недель в сухом месте",
      origin: "Россия, Ленинградская область", related: ["tomato", "basil", "oil"]
    },
    bread: {
      name: "Хлеб на закваске", price: 280, unit: "750 г", short: "/ буханка", cat: "bread",
      img: "assets/bread.jpg", badge: "Из печи", meta: "750 г · печём в 5:00",
      desc: "Три закваски, восемь часов брожения, чугунная печь. Корка хрустит, а мякиш остаётся влажным до вечера.",
      farm: "Пекарня «Грядка»", shelf: "2 дня в бумажном пакете",
      origin: "Печём сами", related: ["milk", "eggs", "oil"]
    },
    milk: {
      name: "Молоко цельное", price: 160, unit: "1 л", short: "/ л", cat: "dairy",
      img: "assets/milk.jpg", badge: "", meta: "1 л · 3,6%",
      desc: "Пастеризованное, без гомогенизации: сливки поднимаются к горлышку. Из хозяйства, где сорок коров.",
      farm: "Хозяйство «Луговое»", shelf: "5 дней в холодильнике",
      origin: "Россия, Псковская область", related: ["bread", "eggs", "oil"]
    },
    eggs: {
      name: "Яйца деревенские", price: 220, unit: "10 шт", short: "/ 10 шт", cat: "dairy",
      img: "assets/eggs.jpg", badge: "", meta: "10 шт · категория С0",
      desc: "Свободный выгул, зерновой корм. Желток яркий, белок плотный — держит форму на сковороде.",
      farm: "Хозяйство «Луговое»", shelf: "25 дней в холодильнике",
      origin: "Россия, Псковская область", related: ["milk", "bread", "tomato"]
    },
    oil: {
      name: "Оливковое масло", price: 890, unit: "500 мл", short: "/ 500 мл", cat: "pantry",
      img: "assets/oil.jpg", badge: "Новинка", meta: "500 мл · extra virgin",
      desc: "Первый холодный отжим, кислотность 0,3%. Перечная горчинка в финале — признак свежести.",
      farm: "Finca del Olivar", shelf: "18 месяцев в тёмном месте",
      origin: "Испания, Андалусия", related: ["basil", "tomato", "bread"]
    },
    box: {
      name: "Корзина на неделю", price: 2490, unit: "12–14 позиций", short: "/ неделя", cat: "sub",
      img: "assets/bread.jpg", badge: "", meta: "12–14 позиций · доставка включена",
      desc: "Сезонный набор: овощи, зелень, молочное и хлеб. Состав меняется каждый вторник, пауза — в один клик.",
      farm: "Собираем сами", shelf: "привозим раз в неделю",
      origin: "Город и область", related: ["bread", "milk", "tomato"]
    }
  };

  /* ---------------- разметка каркаса ---------------- */
  const NAV = [
    ["index.html", "Главная", "home"],
    ["catalog.html", "Витрина", "catalog"],
    ["delivery.html", "Доставка", "delivery"],
    ["subscription.html", "Подписка", "subscription"],
    ["about.html", "О нас", "about"]
  ];

  const activeKey = page === "product" ? "catalog" : page;
  const navHTML = NAV.map(([href, label, key]) =>
    '<a href="' + href + '"' + (key === activeKey ? ' aria-current="page"' : "") + ">" + label + "</a>"
  ).join("");

  const headerHTML =
    '<header class="header' + (solidHeader ? " is-scrolled" : "") + '" id="header">' +
      '<div class="wrap header__in">' +
        '<a class="logo" href="index.html" aria-label="Грядка — на главную">' +
          '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 5v22M5 16h22M8.2 8.2l15.6 15.6M23.8 8.2L8.2 23.8" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>' +
          "<span>ГРЯДКА<em>.</em></span>" +
        "</a>" +
        '<nav class="nav" aria-label="Основная навигация">' + navHTML + "</nav>" +
        '<button class="cart-btn" id="cartOpen" aria-label="Открыть корзину">' +
          '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 7h12l-1.2 12.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Z"/><path d="M9 7V6a3 3 0 0 1 6 0v1"/></svg>' +
          "<span>Корзина</span>" +
          '<span class="cart-btn__count" id="cartCount">0</span>' +
        "</button>" +
      "</div>" +
    "</header>";

  const footerHTML =
    '<footer class="footer" id="footer">' +
      '<div class="wm-tiles" aria-hidden="true" data-wm></div>' +
      '<div class="wrap">' +
        '<div class="footer__top">' +
          '<div class="footer__brand">' +
            '<div class="logo" style="font-size:20px">' +
              '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 5v22M5 16h22M8.2 8.2l15.6 15.6M23.8 8.2L8.2 23.8" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>' +
              "<span>ГРЯДКА<em>.</em></span>" +
            "</div>" +
            "<p>Продуктовая лавка с доставкой за 60 минут. Работаем с небольшими хозяйствами рядом с городом.</p>" +
          "</div>" +
          "<div><h4>Каталог</h4><ul>" +
            '<li><a href="catalog.html?cat=veg">Овощи и фрукты</a></li>' +
            '<li><a href="catalog.html?cat=dairy">Молочное</a></li>' +
            '<li><a href="catalog.html?cat=bread">Пекарня</a></li>' +
            '<li><a href="catalog.html?cat=pantry">Кладовая</a></li>' +
          "</ul></div>" +
          "<div><h4>Доставка</h4><ul>" +
            '<li><a href="delivery.html">Окна и тарифы</a></li>' +
            '<li><a href="delivery.html#zones">Зоны доставки</a></li>' +
            '<li><a href="subscription.html">Подписка</a></li>' +
            '<li><a href="index.html#how">Как это работает</a></li>' +
          "</ul></div>" +
          "<div><h4>Связаться</h4><ul>" +
            '<li><a href="mailto:privet@gryadka.example">privet@gryadka.example</a></li>' +
            '<li><a href="tel:+79000000000">+7 900 000-00-00</a></li>' +
            "<li>Ежедневно, 9:00–21:00</li>" +
          "</ul></div>" +
        "</div>" +
        '<div class="footer__logo" aria-hidden="true">ГРЯДКА</div>' +
        '<div class="footer__bottom">' +
          "<span>© 2026 «Грядка» — демо-кейс для портфолио. Цены, цифры и отзывы иллюстративные.</span>" +
          '<span class="footer__credit">Дизайн и вёрстка — <b>' + WM_NAME + "</b></span>" +
          '<a class="to-top" href="#top">Наверх <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></a>' +
        "</div>" +
      "</div>" +
    "</footer>";

  const cartHTML =
    '<div class="backdrop" id="backdrop" aria-hidden="true"></div>' +
    '<aside class="cart" id="cart" role="dialog" aria-modal="true" aria-label="Корзина" aria-hidden="true">' +
      '<div class="cart__head"><div><h3>Корзина</h3><span id="cartSub">пока пусто</span></div>' +
        '<button class="cart__close" id="cartClose" aria-label="Закрыть корзину"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      "</div>" +
      '<div class="cart__items" id="cartItems"></div>' +
      '<div class="cart__foot">' +
        '<div class="ship"><span id="shipText">До бесплатной доставки — 1 500 ₽</span><b id="shipLeft">1 500 ₽</b></div>' +
        '<div class="shipbar" aria-hidden="true"><i id="shipBar"></i></div>' +
        '<div class="total"><span>Итого</span><b id="cartTotal">0 ₽</b></div>' +
        '<button class="btn btn--dark" id="checkout">Оформить заказ</button>' +
        '<p class="cart__note">Демо-режим: оплата и отправка заказа не подключены.</p>' +
      "</div>" +
    "</aside>";

  const chromeHTML =
    '<div class="progress" aria-hidden="true"><i id="progressBar"></i></div>' +
    '<div class="grain" aria-hidden="true"></div>' +
    '<div class="wm-fixed" aria-hidden="true"><i></i><span>' + WM_NAME + "</span></div>" +
    '<div class="cursor-dot" aria-hidden="true"></div>' +
    '<div class="cursor-ring" aria-hidden="true"></div>' +
    '<div class="toast" id="toast" role="status" aria-live="polite"><i></i><span></span></div>';

  const preloaderHTML =
    '<div class="preloader" aria-hidden="true"><div class="preloader__in">' +
      '<svg class="preloader__mark" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4v24M4 16h24M7.5 7.5l17 17M24.5 7.5l-17 17" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>' +
      '<div class="preloader__name">Грядка</div><div class="preloader__bar"><i></i></div>' +
    "</div></div>";

  document.body.insertAdjacentHTML("afterbegin", headerHTML);
  document.body.insertAdjacentHTML("beforeend", footerHTML + cartHTML + chromeHTML + preloaderHTML);

  $$("[data-wm]").forEach(el => {
    el.innerHTML = new Array(16).fill("<span>" + WM_NAME + "</span>").join("");
  });

  /* ---------------- загрузка и переходы ---------------- */
  const veil = $(".veil");
  const header = $("#header");
  let seenThisSession = false;
  try {
    seenThisSession = !!sessionStorage.getItem("gryadka-seen");
    sessionStorage.setItem("gryadka-seen", "1");
  } catch (e) {}
  const ready = () => {
    document.body.classList.add("is-ready");
    if (veil) veil.classList.remove("is-covering");
  };
  const preloader = $(".preloader");
  const showIntro = page === "home" && !seenThisSession && !reduce;
  if (!showIntro) {
    if (preloader) preloader.remove();
    ready();
  } else {
    window.addEventListener("load", () => setTimeout(ready, 420));
    setTimeout(ready, 2200);
  }

  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a) return;
    const href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#" || /^(mailto|tel):/.test(href)) return;
    if (a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.host !== location.host) return;
    if (!/\.html(\?|$)/.test(href)) return;
    if (reduce) return;
    e.preventDefault();
    if (veil) veil.classList.add("is-covering");
    setTimeout(() => { location.href = a.href; }, 320);
  });

  /* ---------------- шапка и прогресс ---------------- */
  const bar = $("#progressBar");
  let queued = false;
  function onScroll() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", solidHeader || y > 40);
      if (bar) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, y / h) : 0) + ")";
      }
      queued = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- курсор ---------------- */
  if (fine && !reduce) {
    const dot = $(".cursor-dot"), ring = $(".cursor-ring");
    let mx = window.innerWidth / 2, my = window.innerHeight / 2, rx = mx, ry = my;
    document.body.classList.add("has-cursor");
    window.addEventListener("mousemove", e => {
      mx = e.clientX; my = e.clientY;
      if (dot) { dot.style.left = mx + "px"; dot.style.top = my + "px"; }
    }, { passive: true });
    (function loop() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      if (ring) { ring.style.left = rx + "px"; ring.style.top = ry + "px"; }
      requestAnimationFrame(loop);
    })();
    document.addEventListener("mouseover", e => {
      const t = e.target.closest && e.target.closest("a,button,input,.card,.coll,.plan");
      document.body.classList.toggle("is-hovering", !!t);
    });
  }

  /* ---------------- магнитные кнопки ---------------- */
  if (fine && !reduce) {
    $$("[data-magnetic]").forEach(el => {
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.18;
        const dy = (e.clientY - r.top - r.height / 2) * 0.28;
        el.style.transform = "translate(" + dx + "px," + dy + "px)";
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });
  }

  /* ---------------- появление блоков ---------------- */
  const revealEls = $$(".reveal");
  if (reduce) {
    revealEls.forEach(el => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(el => io.observe(el));
  }

  /* ---------------- счётчики ---------------- */
  const cio = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, to = parseInt(el.dataset.count, 10);
      cio.unobserve(el);
      if (reduce) { el.textContent = to; return; }
      const start = performance.now(), dur = 1100;
      (function tick(now) {
        const p = Math.min(1, (now - start) / dur);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      })(start);
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach(el => cio.observe(el));

  /* ---------------- параллакс героя ---------------- */
  const heroImg = $("#heroImg");
  const hero = $(".hero");
  if (fine && !reduce && heroImg && hero) {
    let tx = 0, ty = 0, cx = 0, cy = 0;
    hero.addEventListener("mousemove", e => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * -22;
      ty = ((e.clientY - r.top) / r.height - 0.5) * -14;
    });
    hero.addEventListener("mouseleave", () => { tx = 0; ty = 0; });
    (function loop() {
      cx += (tx - cx) * 0.07; cy += (ty - cy) * 0.07;
      heroImg.style.transform = "scale(1.07) translate3d(" + cx + "px," + cy + "px,0)";
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- карточки ---------------- */
  function cardHTML(id) {
    const p = PRODUCTS[id];
    if (!p) return "";
    const badge = p.badge ? '<span class="card__badge' + (p.badge === "Спелое" ? " card__badge--alt" : "") + '">' + p.badge + "</span>" : "";
    return '<article class="card" data-cat="' + p.cat + '" data-id="' + id + '">' +
      '<div class="card__mediawrap">' +
        '<a class="card__media" href="product.html?id=' + id + '" aria-label="' + p.name + ' — открыть карточку">' +
          '<img src="' + p.img + '" alt="' + p.name + '">' + badge +
        "</a>" +
        '<button class="card__quick" data-add="' + id + '" aria-label="Добавить «' + p.name + '» в корзину">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>' +
        "</button>" +
      "</div>" +
      '<div class="card__body">' +
        '<h3><a href="product.html?id=' + id + '">' + p.name + "</a></h3>" +
        '<p class="card__meta">' + p.meta + "</p>" +
        '<div class="card__foot">' +
          '<span class="price">' + rub(p.price) + "<small>" + p.short + "</small></span>" +
          '<button class="add" data-add="' + id + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>В корзину' +
          "</button>" +
        "</div>" +
      "</div>" +
    "</article>";
  }

  function animateCards(container) {
    if (reduce || !container) return;
    Array.from(container.children).forEach((el, i) => {
      if (!el.animate) return;
      el.animate(
        [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }],
        { duration: 480, delay: Math.min(i * 45, 320), easing: "cubic-bezier(.22,.61,.24,1)", fill: "backwards" }
      );
    });
  }

  const featured = $("[data-featured]");
  if (featured) {
    featured.innerHTML = ["tomato", "bread", "milk", "avocado"].map(cardHTML).join("");
    animateCards(featured);
  }

  /* ---------------- корзина ---------------- */
  const FREE_FROM = 1500, DELIVERY = 149;
  const STORE_KEY = "gryadka-demo-cart";
  let cartState = [];
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
    if (Array.isArray(saved)) cartState = saved.filter(i => i && PRODUCTS[i.id] && i.qty > 0);
  } catch (e) {}

  const cartEl = $("#cart"), backdrop = $("#backdrop"), cartItems = $("#cartItems");
  const cartCount = $("#cartCount"), cartTotal = $("#cartTotal"), cartSub = $("#cartSub");
  const shipText = $("#shipText"), shipLeft = $("#shipLeft"), shipBar = $("#shipBar");
  const toast = $("#toast");
  let lastFocus = null;

  const count = () => cartState.reduce((s, i) => s + i.qty, 0);
  const sum = () => cartState.reduce((s, i) => s + PRODUCTS[i.id].price * i.qty, 0);

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(cartState)); } catch (e) {}
  }
  function bump() {
    if (!cartCount) return;
    cartCount.classList.remove("is-bump");
    void cartCount.offsetWidth;
    cartCount.classList.add("is-bump");
  }

  function renderTotal() {
    if (!cartTotal) return;
    cartTotal.textContent = rub(sum());
  }

  function plural(n, one, few, many) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
    return many;
  }

  function render() {
    const n = count(), t = sum();
    if (cartCount) cartCount.textContent = n;
    if (cartSub) cartSub.textContent = n ? n + " " + plural(n, "товар", "товара", "товаров") : "пока пусто";
    renderTotal();

    const left = Math.max(0, FREE_FROM - t);
    if (shipText) shipText.textContent = t === 0 ? "До бесплатной доставки — " + rub(FREE_FROM) : (left > 0 ? "До бесплатной доставки" : "Доставка бесплатная");
    if (shipLeft) shipLeft.textContent = left > 0 ? rub(left) : "0 ₽";
    if (shipBar) shipBar.style.width = Math.min(100, (t / FREE_FROM) * 100) + "%";

    if (!cartItems) return;
    if (!cartState.length) {
      cartItems.innerHTML = '<div class="cart__empty">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 8h16l-1.6 11.2a2 2 0 0 1-2 1.8H7.6a2 2 0 0 1-2-1.8L4 8Z"/><path d="M8.5 8V6.4a3.5 3.5 0 0 1 7 0V8"/></svg>' +
        "<b>Корзина пустая</b><p>Загляните в витрину — там уже всё, что нужно к ужину.</p>" +
        '<a class="btn btn--dark" href="catalog.html">К витрине</a></div>';
    } else {
      cartItems.innerHTML = cartState.map(i => {
        const p = PRODUCTS[i.id];
        return '<div class="ci" data-id="' + i.id + '">' +
          '<img src="' + p.img + '" alt="">' +
          '<div><div class="ci__name">' + p.name + '</div><div class="ci__price">' + rub(p.price) + " · " + p.unit + "</div></div>" +
          '<div class="qty">' +
            '<button data-dec="' + i.id + '" aria-label="Убрать одну единицу: ' + p.name + '">−</button>' +
            "<b>" + i.qty + "</b>" +
            '<button data-inc="' + i.id + '" aria-label="Добавить одну единицу: ' + p.name + '">+</button>' +
          "</div>" +
          '<div class="ci__foot"><span>' + rub(p.price * i.qty) + "</span>" +
          '<button class="ci__remove" data-del="' + i.id + '">Удалить</button></div>' +
        "</div>";
      }).join("");
    }
    save();
  }

  function add(id, opts) {
    if (!PRODUCTS[id]) return;
    const ex = cartState.find(i => i.id === id);
    if (ex) ex.qty += 1; else cartState.push({ id: id, qty: 1 });
    render(); bump();
    if (opts && opts.silent) return;
    openCart();
  }

  function openCart() {
    if (!cartEl) return;
    lastFocus = document.activeElement;
    cartEl.classList.add("is-open");
    backdrop.classList.add("is-open");
    cartEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    const close = $("#cartClose");
    if (close) setTimeout(() => close.focus({ preventScroll: true }), 260);
  }
  function closeCart() {
    if (!cartEl) return;
    cartEl.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    cartEl.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  const cartOpenBtn = $("#cartOpen");
  if (cartOpenBtn) cartOpenBtn.addEventListener("click", openCart);
  const cartCloseBtn = $("#cartClose");
  if (cartCloseBtn) cartCloseBtn.addEventListener("click", closeCart);
  if (backdrop) backdrop.addEventListener("click", closeCart);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && cartEl && cartEl.classList.contains("is-open")) closeCart();
  });

  if (cartItems) cartItems.addEventListener("click", e => {
    const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"), del = e.target.closest("[data-del]");
    if (inc) { add(inc.dataset.inc, { silent: true }); return; }
    if (dec) {
      const item = cartState.find(i => i.id === dec.dataset.dec);
      if (!item) return;
      item.qty -= 1;
      if (item.qty <= 0) cartState = cartState.filter(i => i.id !== item.id);
      render();
      return;
    }
    if (del) {
      const row = del.closest(".ci");
      if (row) row.classList.add("is-out");
      setTimeout(() => { cartState = cartState.filter(i => i.id !== del.dataset.del); render(); }, reduce ? 0 : 260);
    }
  });

  function fly(img) {
    const target = $("#cartOpen");
    if (!img || !target || reduce) return;
    const a = img.getBoundingClientRect(), b = target.getBoundingClientRect();
    const clone = img.cloneNode(false);
    clone.className = "fly";
    clone.style.left = a.left + "px";
    clone.style.top = a.top + "px";
    clone.style.width = a.width + "px";
    clone.style.height = a.height + "px";
    document.body.appendChild(clone);
    const dx = (b.left + b.width / 2) - (a.left + a.width / 2);
    const dy = (b.top + b.height / 2) - (a.top + a.height / 2);
    const anim = clone.animate([
      { transform: "translate(0,0) scale(1)", opacity: 1, borderRadius: "18px" },
      { transform: "translate(" + dx * 0.55 + "px," + (dy * 0.55 - 60) + "px) scale(.45)", opacity: .95, borderRadius: "50%", offset: .55 },
      { transform: "translate(" + dx + "px," + dy + "px) scale(.06)", opacity: 0, borderRadius: "50%" }
    ], { duration: 760, easing: "cubic-bezier(.5,-0.1,.4,1)" });
    anim.onfinish = () => clone.remove();
    setTimeout(() => { if (clone.parentNode) clone.remove(); }, 1200);
  }

  document.addEventListener("click", e => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    const id = btn.dataset.add;
    if (!PRODUCTS[id]) return;
    e.preventDefault();
    const img = btn.querySelector("img") || (btn.closest(".card") && btn.closest(".card").querySelector("img"));
    fly(img);
    add(id);
    if (btn.classList.contains("add")) {
      const html = btn.innerHTML;
      btn.classList.add("is-added");
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M4 12.5 9 17.5 20 6.5"/></svg>Добавлено';
      setTimeout(() => { btn.classList.remove("is-added"); btn.innerHTML = html; }, 1400);
    }
  });

  const checkout = $("#checkout");
  if (checkout) checkout.addEventListener("click", () => {
    if (!cartState.length) { showToast("Корзина пустая — начните с витрины"); return; }
    showToast("Демо-режим: заказ не отправляется");
  });

  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    $("span", toast).textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2800);
  }

  /* ---------------- витрина: фильтры, поиск, сортировка ---------------- */
  const grid = $("#grid");
  if (grid) {
    const params = new URLSearchParams(location.search);
    const state = {
      cat: params.get("cat") || "all",
      q: "",
      sort: params.get("sort") || "default"
    };
    const allIds = Object.keys(PRODUCTS).filter(id => id !== "box");

    const chips = $$(".chip[data-filter]");
    const searchInput = $("#search");
    const sortBtns = $$(".sort [data-sort]");
    const countLabel = $("#countLabel");

    function apply() {
      let ids = allIds.filter(id => state.cat === "all" || PRODUCTS[id].cat === state.cat);
      if (state.q) {
        const q = state.q.toLowerCase();
        ids = ids.filter(id => (PRODUCTS[id].name + " " + PRODUCTS[id].meta).toLowerCase().indexOf(q) !== -1);
      }
      if (state.sort === "cheap") ids.sort((a, b) => PRODUCTS[a].price - PRODUCTS[b].price);
      if (state.sort === "rich") ids.sort((a, b) => PRODUCTS[b].price - PRODUCTS[a].price);
      if (state.sort === "name") ids.sort((a, b) => PRODUCTS[a].name.localeCompare(PRODUCTS[b].name, "ru"));

      if (!ids.length) {
        grid.innerHTML = '<div class="empty-state"><b>Ничего не нашлось</b><p>Попробуйте другой запрос или сбросьте фильтры.</p>' +
          '<button class="btn btn--dark btn--sm" id="resetFilters">Сбросить фильтры</button></div>';
      } else {
        grid.innerHTML = ids.map(cardHTML).join("");
        animateCards(grid);
      }

      if (countLabel) {
        countLabel.textContent = ids.length
          ? ids.length + " " + plural(ids.length, "позиция", "позиции", "позиций")
          : "0 позиций";
      }
      chips.forEach(c => {
        const on = c.dataset.filter === state.cat;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-pressed", String(on));
      });
      sortBtns.forEach(b => b.classList.toggle("is-active", b.dataset.sort === state.sort));

      const reset = $("#resetFilters");
      if (reset) reset.addEventListener("click", () => {
        state.cat = "all"; state.q = ""; state.sort = "default";
        if (searchInput) searchInput.value = "";
        apply();
      });
    }

    chips.forEach(c => c.addEventListener("click", () => { state.cat = c.dataset.filter; apply(); }));
    sortBtns.forEach(b => b.addEventListener("click", () => { state.sort = b.dataset.sort; apply(); }));
    if (searchInput) {
      let timer = null;
      searchInput.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => { state.q = searchInput.value.trim(); apply(); }, 160);
      });
    }
    apply();
  }

  /* ---------------- страница товара ---------------- */
  const productRoot = $("[data-product]");
  if (productRoot) {
    const id = new URLSearchParams(location.search).get("id");
    const key = PRODUCTS[id] ? id : "tomato";
    const p = PRODUCTS[key];

    document.title = p.name + " — Грядка";
    const set = (sel, text) => { const el = $(sel); if (el) el.textContent = text; };
    set("[data-p-name]", p.name);
    set("[data-p-meta]", p.meta);
    set("[data-p-desc]", p.desc);
    set("[data-p-price]", rub(p.price));
    set("[data-p-unit]", p.unit);
    set("[data-p-farm]", p.farm);
    set("[data-p-shelf]", p.shelf);
    set("[data-p-origin]", p.origin);
    set("[data-p-cat]", CATS[p.cat] || "");

    const img = $("[data-p-img]");
    if (img) { img.src = p.img; img.alt = p.name; }
    const badge = $("[data-p-badge]");
    if (badge) {
      if (p.badge) { badge.textContent = p.badge; badge.style.display = ""; }
      else badge.style.display = "none";
    }
    const crumb = $("[data-p-crumb]");
    if (crumb) crumb.textContent = p.name;
    const catLink = $("[data-p-catlink]");
    if (catLink) {
      catLink.textContent = CATS[p.cat] || "Витрина";
      catLink.href = "catalog.html?cat=" + p.cat;
    }

    const related = $("[data-related]");
    if (related) {
      related.innerHTML = p.related.map(cardHTML).join("");
      animateCards(related);
    }

    let qty = 1;
    const qtyEl = $("[data-qty]");
    const qtyInc = $("[data-qty-inc]"), qtyDec = $("[data-qty-dec]");
    if (qtyInc) qtyInc.addEventListener("click", () => { qty = Math.min(20, qty + 1); if (qtyEl) qtyEl.textContent = qty; });
    if (qtyDec) qtyDec.addEventListener("click", () => { qty = Math.max(1, qty - 1); if (qtyEl) qtyEl.textContent = qty; });
    const buy = $("[data-buy]");
    if (buy) buy.addEventListener("click", () => {
      for (let i = 0; i < qty; i++) {
        const ex = cartState.find(x => x.id === key);
        if (ex) ex.qty += 1; else cartState.push({ id: key, qty: 1 });
      }
      render(); bump();
      fly($("[data-p-img]"));
      openCart();
    });
  }

  /* ---------------- аккордеон ---------------- */
  document.addEventListener("click", e => {
    const btn = e.target.closest(".acc__btn");
    if (!btn) return;
    const item = btn.closest(".acc__item");
    const open = item.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(open));
  });

  /* ---------------- подписка ---------------- */
  const subToggle = $("#subToggle");
  if (subToggle) {
    const subPrice = $("#subPrice"), subUnit = $("#subUnit"), subNote = $("#subNote");
    const data = {
      weekly: { price: "2 490 ₽", unit: "/ неделя", note: "12–14 позиций · доставка включена · пауза в один клик", sum: 2490 },
      biweekly: { price: "1 380 ₽", unit: "/ две недели", note: "12–14 позиций на две недели · доставка включена", sum: 1380 }
    };
    subToggle.addEventListener("click", e => {
      const b = e.target.closest("button[data-mode]");
      if (!b) return;
      const mode = b.dataset.mode;
      subToggle.dataset.mode = mode;
      $$("button", subToggle).forEach(x => {
        const on = x.dataset.mode === mode;
        x.classList.toggle("is-active", on);
        x.setAttribute("aria-pressed", String(on));
      });
      const d = data[mode];
      if (subPrice) {
        subPrice.classList.remove("is-swap");
        void subPrice.offsetWidth;
        subPrice.classList.add("is-swap");
        const bEl = $("b", subPrice);
        if (bEl) bEl.textContent = d.price;
      }
      if (subUnit) subUnit.textContent = d.unit;
      if (subNote) subNote.textContent = d.note;
      PRODUCTS.box.price = d.sum;
      $$("[data-plan-price]").forEach(el => { el.textContent = d.price; });
      render();
    });
  }

  const plans = $$(".plan");
  plans.forEach(plan => plan.addEventListener("click", () => {
    plans.forEach(p => p.classList.remove("is-active"));
    plan.classList.add("is-active");
    const mode = plan.dataset.mode;
    const t = $("#subToggle");
    if (t && mode && t.dataset.mode !== mode) {
      t.dataset.mode = mode;
      $$("button", t).forEach(x => {
        const on = x.dataset.mode === mode;
        x.classList.toggle("is-active", on);
        x.setAttribute("aria-pressed", String(on));
      });
      const price = mode === "weekly" ? "2 490 ₽" : "1 380 ₽";
      const unit = mode === "weekly" ? "/ неделя" : "/ две недели";
      $$("[data-plan-price]").forEach(el => { el.textContent = price; });
      const sp = $("#subPrice");
      if (sp) { const b = $("b", sp); if (b) b.textContent = price; sp.classList.remove("is-swap"); void sp.offsetWidth; sp.classList.add("is-swap"); }
      const su = $("#subUnit");
      if (su) su.textContent = unit;
      PRODUCTS.box.price = mode === "weekly" ? 2490 : 1380;
      render();
    }
  }));

  const subAdd = $("#subAdd");
  if (subAdd) subAdd.addEventListener("click", () => add("box"));

  /* ---------------- проверка доставки ---------------- */
  $$("[data-zip-form]").forEach(form => {
    const input = $("input", form);
    const msg = $("[data-zip-msg]", form.parentElement) || $("[data-zip-msg]");
    form.addEventListener("submit", e => {
      e.preventDefault();
      const v = (input.value || "").replace(/\D/g, "");
      if (!msg) return;
      msg.classList.add("is-on");
      if (v.length !== 6) {
        input.setAttribute("aria-invalid", "true");
        msg.className = "form-msg is-on err";
        msg.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.5"/></svg>Введите шесть цифр индекса — например, 190000.';
        return;
      }
      input.removeAttribute("aria-invalid");
      msg.className = "form-msg is-on ok";
      msg.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M4 12.5 9 17.5 20 6.5"/></svg>Доставим сегодня до 21:00, свободно 4 окна. (демо)';
    });
    input.addEventListener("input", () => {
      input.value = input.value.replace(/\D/g, "").slice(0, 6);
      if (input.getAttribute("aria-invalid") === "true" && msg) {
        input.removeAttribute("aria-invalid");
        msg.classList.remove("is-on");
      }
    });
  });

  /* ---------------- параллакс пекарни ---------------- */
  const bandImg = $("#bandImg");
  if (bandImg && !reduce) {
    const band = bandImg.closest(".band");
    let raf = null;
    const upd = () => {
      const r = band.getBoundingClientRect();
      if (r.bottom < -100 || r.top > window.innerHeight + 100) { raf = null; return; }
      const p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      bandImg.style.transform = "translate3d(0," + (-p * 34) + "px,0)";
      raf = null;
    };
    window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
    upd();
  }

  /* ---------------- инициализация ---------------- */
  render();
})();
