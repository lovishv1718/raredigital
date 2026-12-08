// Small touches only: reveal on scroll, nav border, and the floating call button on phones.
(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  var nav = document.querySelector(".nav");
  var floatCta = document.querySelector(".float-cta");
  var contact = document.getElementById("contact");

  function onScroll() {
    if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 8);
    if (floatCta && contact) {
      // Hide the floating button near the top and once the contact section is on screen.
      var nearContact = contact.getBoundingClientRect().top < window.innerHeight;
      floatCta.classList.toggle("is-hidden", window.scrollY < 500 || nearContact);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
  items.forEach(function (el) { io.observe(el); });
})();

// Hero: rotate through live client sites, and change the headline to match.
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll(".stack__item"));
  var swap = document.querySelector(".swap");
  var word = document.querySelector(".swap__word");
  var label = document.querySelector(".stack__label");
  if (items.length < 2 || !swap || !word) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var i = 0;
  var paused = false;

  function place() {
    items.forEach(function (el, n) {
      var rel = (n - i + items.length) % items.length;
      el.classList.toggle("is-active", rel === 0);
      el.classList.toggle("is-next", rel === 1);
      el.classList.toggle("is-after", rel === 2);
      el.setAttribute("tabindex", rel === 0 ? "0" : "-1");
      el.setAttribute("aria-hidden", rel === 0 ? "false" : "true");
    });
  }

  function step() {
    if (paused || document.hidden) return;
    var leaving = items[i];
    i = (i + 1) % items.length;
    var next = items[i];
    swap.classList.add("is-out");
    leaving.classList.add("is-leaving");
    setTimeout(function () {
      word.textContent = next.getAttribute("data-word");
      if (label) label.textContent = next.getAttribute("data-label");
      swap.classList.remove("is-out");
    }, 350);
    place();
    setTimeout(function () { leaving.classList.remove("is-leaving"); }, 900);
  }

  place();
  if (reduce) return;
  var stack = document.querySelector(".stack");
  stack.addEventListener("mouseenter", function () { paused = true; });
  stack.addEventListener("mouseleave", function () { paused = false; });
  setInterval(step, 3800);
})();

// Mobile menu: the nav links fold into a panel under 860px.
(function () {
  var nav = document.querySelector(".nav");
  var btn = document.querySelector(".nav__toggle");
  var links = document.getElementById("nav-links");
  if (!nav || !btn || !links) return;

  function set(open) {
    nav.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  btn.addEventListener("click", function () { set(!nav.classList.contains("is-open")); });
  links.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { set(false); btn.focus(); }
  });
  document.addEventListener("click", function (e) {
    if (nav.classList.contains("is-open") && !nav.contains(e.target)) set(false);
  });
  window.addEventListener("resize", function () { if (window.innerWidth > 860) set(false); });
})();
