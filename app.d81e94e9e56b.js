import { setupLanguage } from "./language.29236d6c374e.js";
import { setupAlarmTour } from "./alarm-tour.70aa29428000.js";

setupLanguage();

const faqToggle = document.querySelector(".faq-toggle");
if (faqToggle) {
  const more = document.querySelector("#faq-more");
  faqToggle.hidden = false;
  more.setAttribute("aria-hidden", "true");
  more.inert = true;
  faqToggle.addEventListener("click", () => {
    more.classList.add("user-toggled");
    const expanded = faqToggle.getAttribute("aria-expanded") !== "true";
    faqToggle.setAttribute("aria-expanded", String(expanded));
    more.setAttribute("aria-hidden", String(!expanded));
    more.inert = !expanded;
    if (!expanded) more.querySelectorAll("details[open]").forEach(item => { item.open = false; });
  });
}

const repetitions = document.querySelector("#rep-count");
if (repetitions) {
  const result = document.querySelector("output[for=rep-count]");
  repetitions.parentElement.hidden = false;
  const calculate = () => {
    const n = repetitions.valueAsNumber;
    result.value = repetitions.validity.valid && Number.isInteger(n)
      ? Math.floor(n * 1.5) + " " + result.dataset.min + (n % 2 ? " 30 " + result.dataset.sec : "")
      : "—";
  };
  repetitions.addEventListener("input", calculate);
  window.addEventListener("pageshow", calculate);
  calculate();
}

const opening = document.querySelector(".opening");
if (opening) setupReveal(opening);

const tour = document.querySelector(".wake");
if (tour) setupAlarmTour(tour);

function setupReveal(scene) {
  const stage = scene.querySelector(".stage");
  const languages = document.querySelector(".language");
  const phone = scene.querySelector(".product");
  const pitch = scene.querySelector(".pitch");
  const store = pitch.querySelector(".store");
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  let range = 0;
  let frame = 0;
  let last = -1;
  let spread = 0;
  const smooth = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);

  function draw() {
    frame = 0;
    const t = range ? Math.max(0, Math.min(1, scrollY / range)) : 0;
    // Spread the controls before the icons arrive, then return them to the header.
    spread = smooth((t - .24) / .32) * (1 - smooth((scrollY - range) / (innerHeight * .45)));
    languages.style.setProperty("--spread", spread);
    if (t === last) return;
    last = t;
    stage.style.setProperty("--rise", smooth(t / .66));
    stage.style.setProperty("--fade", 1 - smooth((t - .025) / .28));
    stage.style.setProperty("--store", 1 - smooth((t - .06) / .16));
    stage.style.setProperty("--depth", smooth((t - .13) / .36));
    stage.style.setProperty("--on", range ? smooth((t - .45) / .09) : 1);
    stage.style.setProperty("--fly", 1 - (1 - smooth((t - .52) / .42)) ** 2);
    store.inert = t >= .22;
  }

  function measure() {
    const height = parseFloat(getComputedStyle(stage).minHeight);
    const width = stage.clientWidth;
    const fits = phone.offsetTop + phone.offsetWidth * .96 < height;
    const active = motion.matches && fits && height >= 540 && width >= 340;
    scene.classList.toggle("moving", active);
    const scale = Math.min(.95, height * .82 / phone.offsetHeight, width / (phone.offsetWidth * (width <= 760 ? 1.99 : 2.8)));
    const center = (height - phone.offsetHeight * scale) / 2;
    languages.style.setProperty("--tile-unit", phone.offsetWidth * scale / 20 + "px");
    stage.style.setProperty("--travel", (center - phone.offsetTop) + "px");
    stage.style.setProperty("--shrink", 1 - scale);
    range = active ? scene.offsetHeight - height : 0;
    last = -1;
    draw();
  }

  const resize = new ResizeObserver(measure);
  for (const element of [stage, pitch, phone]) resize.observe(element);
  motion.addEventListener("change", measure);
  window.addEventListener("scroll", () => {
    if (!frame && range && (scrollY <= range || last !== 1 || spread)) frame = requestAnimationFrame(draw);
  }, { passive: true });
  measure();
}
