// Header state, mobile menu, price tabs, one-time scroll effects, mobile quick bar.
const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s);
const $$ = <T extends HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
const root = document.documentElement;
const wide = matchMedia("(min-width: 67.5rem)");

// Header turns light as soon as the page leaves its very top.
const sentinel = $("[data-top-sentinel]");
if (sentinel) new IntersectionObserver(([e]) => root.classList.toggle("is-scrolled", !e.isIntersecting)).observe(sentinel);

// Mobile menu
const menuBtn = $<HTMLButtonElement>("[data-menu-button]");
const menu = $("[data-menu]");
const outside = [$("main"), $("footer")];
const setMenu = (open: boolean, refocus = false) => {
  if (!menuBtn) return;
  root.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "Закрити" : "Меню";
  outside.forEach((el) => el?.toggleAttribute("inert", open));
  if (refocus) menuBtn.focus();
};
menuBtn?.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
menu?.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) setMenu(false); });
$("[data-home]")?.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && root.classList.contains("menu-open")) setMenu(false, true); });
wide.addEventListener("change", () => setMenu(false));

// Price tabs
const tablist = $("[role=tablist]");
if (tablist) {
  const tabs = $$<HTMLButtonElement>("[role=tab]");
  const mark = () => {
    const on = tabs.find((x) => x.getAttribute("aria-selected") === "true");
    if (!on) return;
    tablist.style.setProperty("--x", `${on.offsetLeft}px`);
    tablist.style.setProperty("--w", String(on.offsetWidth / 100));
  };
  const select = (tab: HTMLButtonElement, focus = false) => {
    for (const x of tabs) {
      const on = x === tab;
      x.setAttribute("aria-selected", String(on));
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute("aria-controls") ?? "")?.classList.toggle("is-active", on);
    }
    mark();
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (e) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      select(tabs[(to + tabs.length) % tabs.length], true);
    });
  });
  new ResizeObserver(mark).observe(tablist);
  document.fonts?.ready.then(mark);
}

// One-time effects: the olive field and the steps of the photos
const once = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-in"); once.unobserve(e.target); }
}, { rootMargin: "0px 0px -25% 0px" });
$$("[data-enter]").forEach((el) => once.observe(el));

// The strip of haircut shapes takes focus only while it scrolls
const rail = $("[data-rail]");
if (rail) new ResizeObserver(() => { rail.tabIndex = rail.scrollWidth > rail.clientWidth + 1 ? 0 : -1; }).observe(rail);

// Quick bar: after the first screen, not over the footer
const bar = $("[data-quick-bar]");
const hero = $("#hero");
const footer = $("footer");
if (bar && hero && footer) {
  const seen = new Map<Element, boolean>([[hero, true], [footer, false]]);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => seen.set(e.target, e.isIntersecting));
    bar.classList.toggle("is-on", !seen.get(hero) && !seen.get(footer));
  }, { rootMargin: "-72px 0px 0px 0px" });
  io.observe(hero);
  io.observe(footer);
}
