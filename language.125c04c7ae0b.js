import { copy } from "./copy.0850323049b3.js";

const languages = {
  en: {name: "English", label: "Change language"},
  he: {name: "עברית", label: "שינוי שפה"},
  ar: {name: "العربية", label: "تغيير اللغة"},
};
const root = document.documentElement;

export function setupLanguage() {
  // Retain the original nodes so toggling never rebuilds controls, links or animations.
  const bindings = [];
  function bind(node) {
    const original = node.nodeValue;
    const key = original.trim();
    if (!Object.hasOwn(copy, key)) return;
    bindings.push(lang => {
      node.nodeValue = original.replace(key, copy[key][lang] ?? key);
    });
  }
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) bind(walker.currentNode);
  bind(document.querySelector("title").firstChild);
  for (const attr of ["aria-label", "alt", "content"]) {
    for (const el of document.querySelectorAll(`[${attr}]`)) bind(el.getAttributeNode(attr));
  }

  const picker = document.createElement("div");
  picker.className = "language";
  picker.dir = "ltr";
  picker.id = "languages";
  picker.setAttribute("role", "group");
  document.querySelector(".skip-link").after(picker);

  function apply(lang) {
    const {label} = languages[lang];
    root.lang = lang;
    root.dir = lang === "en" ? "ltr" : "rtl";
    for (const update of bindings) update(lang);
    picker.setAttribute("aria-label", label);
    for (const option of picker.children) option.setAttribute("aria-pressed", String(option.lang === lang));
  }
  for (const [lang, {name}] of Object.entries(languages)) {
    const option = document.createElement("button");
    option.type = "button";
    option.lang = lang;
    option.dir = lang === "en" ? "ltr" : "rtl";
    option.innerHTML = `
      <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/></svg>
      <span></span>`;
    option.querySelector("span").textContent = name;
    option.title = name;
    option.setAttribute("aria-label", name);
    option.addEventListener("click", () => {
      const anchor = document.elementFromPoint(innerWidth / 2, innerHeight / 3)
        ?.closest("details, .story, .close, .document > *, footer");
      const top = anchor?.getBoundingClientRect().top;
      apply(lang);
      if (anchor && scrollY) scrollBy(0, anchor.getBoundingClientRect().top - top);
      try { localStorage.setItem("rem-language", lang); } catch { /* Storage is optional. */ }
    });
    picker.append(option);
  }
  function restore() {
    let lang;
    try { lang = localStorage.getItem("rem-language"); } catch { /* Use English by default. */ }
    apply(Object.hasOwn(languages, lang) ? lang : "en");
  }
  restore();
  window.addEventListener("pageshow", event => { if (event.persisted) restore(); });
}
