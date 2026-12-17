// Every URL serves its own language. Keep the active section on a language change.
export function setupLanguage() {
  const picker = document.querySelector("#languages");
  if (!picker) return;
  function updateLinks() {
    for (const link of picker.querySelectorAll("a")) link.hash = location.hash;
  }
  updateLinks();
  window.addEventListener("hashchange", updateLinks);
  picker.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const anchor = document.elementFromPoint(innerWidth / 2, innerHeight / 3)?.closest("section[id], details[id]");
    if (anchor) link.hash = anchor.querySelector(".tour-steps li:not([inert])")?.id || anchor.id;
    try { localStorage.setItem("rem-language", link.lang); } catch { /* Storage is optional. */ }
  });
}
