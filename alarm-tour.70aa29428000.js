// Capture coordinates in the 1048 x 2120 editor, after the system bars were removed.
// Each row grows in place, then returns before the next control or sheet opens.
const rows = {
  // [top, height] for time, repeat, push-ups, sound, vibration and voice.
  en: [[165, 820], [999, 164], [1170, 164], [1341, 164], [1512, 164], [1683, 187]],
  he: [[165, 790], [967, 164], [1138, 218], [1363, 164], [1534, 164], [1705, 190]],
  ar: [[165, 750], [925, 180], [1112, 242], [1361, 180], [1548, 164], [1719, 164]],
};
const timings = [
  // start, fully raised, start returning, end
  [.08, .92, 1.14, 1.47],
  [1.43, 1.60, 1.69, 1.86],
  [3.48, 3.91, 4.16, 4.48],
  [4.43, 4.60, 4.69, 4.86],
  [5.49, 5.87, 6.20, 6.48],
  [6.48, 6.87, 7.20, 7.53],
];
const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);

export function setupAlarmTour(scene) {
  const find = selector => scene.querySelector(selector);
  const steps = [...scene.querySelectorAll(".tour-steps li")];
  const end = steps.length - 1;
  const stage = find(".tour-stage");
  const layout = find(".tour-layout");
  const captions = find(".tour-steps");
  const art = find(".tour-art");
  const glass = find(".glass");
  const sheet = find(".sheet");
  const zoom = find(".magnified");
  const [detail, vibrationOff, voiceOff] = zoom.children;
  const [editor, repeat, days, sound, ringing] = scene.querySelectorAll(".still");
  const controls = find(".tour-controls");
  const [prev, next] = controls.querySelectorAll("button");
  const track = find(".tour-track");
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const stopVoice = setupVoice(find(".voice-tip"));
  let active = -1;
  let stride = 0;
  let frame = 0;
  let last = -1;
  let lastRow;
  let highlights;

  // Reuse the static guide's images. Keep captions and focusable controls outside the phone.
  glass.prepend(editor);
  sheet.append(repeat, days);
  glass.append(sound, ringing);
  const localize = () => {
    const lang = document.documentElement.lang;
    const capture = name => "/assets/tour/" + name + (lang === "en" ? "" : "-" + lang) + ".png";
    editor.src = detail.src = capture("setup");
    repeat.src = capture("repeat");
    days.src = capture("days");
    sound.src = capture("sound");
    vibrationOff.src = capture("vibration");
    voiceOff.src = capture("voice");
    ringing.src = "/assets/tour/ringing-" + lang + ".webp";
    highlights = rows[lang].map((bounds, i) => [...bounds, ...timings[i]]);
    if (last >= 0) {
      const position = last;
      last = -1;
      show(position);
    }
  };
  new MutationObserver(localize).observe(document.documentElement, { attributeFilter: ["lang"] });
  localize();
  steps.forEach((step, index) => {
    const button = document.createElement("button");
    button.type = "button";
    const heading = step.querySelector("h3");
    heading.id = step.id + "-title";
    button.setAttribute("aria-labelledby", heading.id);
    button.addEventListener("click", () => go(index));
    track.append(button);
  });
  prev.addEventListener("click", () => go(active - 1));
  next.addEventListener("click", () => go(active + 1));
  art.hidden = controls.hidden = false;
  scene.classList.add("interactive");

  function go(index) {
    if (index < 0 || index > end) return;
    if (!stride) return show(index);
    const top = scene.getBoundingClientRect().top + scrollY + index * stride;
    scrollTo({ top, behavior: Math.abs(index - active) === 1 ? "smooth" : "instant" });
  }

  function show(position) {
    if (last === position) return;
    last = position;
    const index = Math.round(position);
    if (active !== index) {
      if (active === 7) stopVoice();
      active = index;
      steps.forEach((step, i) => {
        step.inert = i !== index;
        track.children[i].setAttribute("aria-current", i === index ? "step" : "false");
      });
      prev.setAttribute("aria-disabled", index === 0);
      next.setAttribute("aria-disabled", index === end);
    }

    const ramp = (from, to) => ease((position - from) / (to - from));
    const row = highlights.find(([, , start, , , finish]) => position > start && position < finish);
    if (row !== lastRow) {
      lastRow = row;
      if (row) {
        zoom.style.setProperty("--row", row[0]);
        zoom.style.setProperty("--size", row[1]);
      }
    }
    const lift = row ? ramp(row[2], row[3]) * (1 - ramp(row[4], row[5])) : 0;
    zoom.style.setProperty("--lift", lift);
    vibrationOff.hidden = index !== 6;
    voiceOff.hidden = index !== 7;
    vibrationOff.style.opacity = 1 - ramp(5.77, 5.94);
    voiceOff.style.opacity = ramp(7.04, 7.19);

    const open = ramp(1.72, 1.99) * (1 - ramp(3.18, 3.55));
    const custom = ramp(2.32, 2.68);
    const tones = ramp(4.72, 4.99) * (1 - ramp(5.2, 5.55));
    sheet.style.transform = "translateY(" + (100 * (1 - open)) + "%)";
    sheet.style.opacity = Math.min(1, open * 4);
    repeat.style.opacity = 1 - custom;
    days.style.opacity = custom;
    days.style.transform = "translateX(" + (25 * (1 - custom)) + "%)";
    editor.style.opacity = 1 - .42 * lift;
    glass.style.setProperty("--shade", Math.max(.31 * open, .19 * tones));
    sound.style.transform = "translateX(" + (100 * (1 - tones)) + "%)";
    art.style.setProperty("--night", ramp(7.5, 7.84));
  }

  function draw() {
    frame = 0;
    if (!stride) return;
    const position = -scene.getBoundingClientRect().top / stride;
    show(Math.max(0, Math.min(end, position)));
  }

  function measure() {
    // Short windows and enlarged text get the same controls with no pinned scroll.
    art.style.setProperty("--caption-height", captions.offsetHeight + "px");
    const fits = layout.offsetHeight <= Math.ceil(parseFloat(getComputedStyle(stage).minHeight));
    scene.classList.toggle("pinned", motion.matches && fits);
    // Leave a little scroll distance to take in the still alarm before the section exits.
    stride = (scene.offsetHeight - stage.offsetHeight) / (end + .35);
    if (stride > 0) draw();
    else show(Math.max(0, active));
  }
  const observer = new ResizeObserver(measure);
  for (const node of [layout, captions, stage, scene]) observer.observe(node);
  motion.addEventListener("change", measure);
  window.addEventListener("scroll", () => {
    if (stride && !frame) frame = requestAnimationFrame(draw);
  }, { passive: true });
  measure();
}

function setupVoice(tip) {
  const button = tip.querySelector("button");
  const [playLabel, stopLabel] = button.querySelectorAll("span");
  const error = tip.querySelector(".audio-error");
  const audio = new Audio();
  let playing = false;
  let first = false;
  button.hidden = false;
  function stop() {
    playing = false;
    audio.pause();
    playLabel.hidden = false;
    stopLabel.hidden = true;
  }
  function play() {
    playing = true;
    playLabel.hidden = true;
    stopLabel.hidden = false;
    error.hidden = true;
    audio.src = first ? "/assets/tour/first.mp3" : "/assets/tour/halfway.mp3";
    audio.play().catch(reason => {
      if (reason.name === "AbortError") return;
      stop();
      error.hidden = false;
    });
  }
  button.addEventListener("click", () => {
    if (playing) return stop();
    first = true;
    play();
  });
  audio.addEventListener("ended", () => {
    if (!playing || !first) return stop();
    first = false;
    play();
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
  new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) stop(); }).observe(tip);
  window.addEventListener("pagehide", stop);
  return stop;
}
