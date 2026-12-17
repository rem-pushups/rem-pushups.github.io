import { setupLanguage } from "./language.5318a2f6bea2.js";
import { setupAlarmTour, setupScenes, load } from "./alarm-tour.0f8ec26319e9.js";

// Samsung Internet may repaint both text and images even when it reports light
// mode. Only compensate when a black/white swatch is actually being remapped.
if (/SamsungBrowser\//.test(navigator.userAgent)) {
  const sheet = document.createElement("link");
  sheet.rel = "stylesheet";
  sheet.href = new URL("samsung.f02c0f013ce5.css", document.querySelector("link[rel=stylesheet]").href);
  const contrast = matchMedia("(forced-colors: active)");
  function checkPalette() {
    const swatch = new Image();
    swatch.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 2;
      canvas.height = 1;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(swatch, 0, 0);
      let pixels;
      try {
        pixels = ctx.getImageData(0, 0, 2, 1).data;
      } catch {
        return; // Leave the default palette in place when canvas reads are blocked.
      }
      const black = pixels[0], white = pixels[4];
      if (contrast.matches || black < 64 || Math.abs(white - black) > 16) {
        sheet.remove();
        return;
      }
      document.documentElement.style.setProperty("--image-gain", 255 / white);
      if (!sheet.isConnected) document.head.append(sheet);
    };
    swatch.src = "data:image/svg+xml," + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="2" height="1"><rect width="1" height="1"/><rect x="1" width="1" height="1" fill="white"/></svg>'
    );
  }
  checkPalette();
  window.addEventListener("pageshow", event => { if (event.persisted) checkPalette(); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) checkPalette(); });
  contrast.addEventListener("change", checkPalette);
}

setupLanguage();
const scenes=document.querySelector(".scene-rail");
if(scenes)setupScenes(scenes);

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

for (const tour of document.querySelectorAll(".walk")) setupAlarmTour(tour);

const autoScroll = document.querySelector(".auto-scroll");
if (autoScroll) setupAutoScroll(autoScroll);

function setupAutoScroll(button) {
  const [start, pause] = button.children;
  let frame = 0;
  let previous, position;

  function stop() {
    if (!frame) return;
    cancelAnimationFrame(frame);
    frame = 0;
    start.hidden = false;
    pause.hidden = true;
  }

  function update() {
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
    if (atEnd) stop();
    if (button.hidden !== atEnd) button.hidden = atEnd;
    button.classList.toggle("compact", scrollY > innerHeight / 2);
  }

  function advance(now) {
    // One screen in 5.5 seconds. Keep fractional pixels across frames.
    const elapsed = Math.max(0, Math.min(now - previous, 64));
    previous = now;
    position += innerHeight * elapsed / 5500;
    window.scrollTo({ top: position, behavior: "instant" });
    frame = requestAnimationFrame(advance);
  }

  button.addEventListener("click", () => {
    if (frame) return stop();
    start.hidden = true;
    pause.hidden = false;
    position = scrollY;
    previous = performance.now();
    frame = requestAnimationFrame(advance);
  });
  window.addEventListener("pointerdown", event => {
    if (!button.contains(event.target)) stop();
  }, { passive: true });
  window.addEventListener("keydown", event => {
    if (button.contains(event.target) && ["Enter", " "].includes(event.key)) return;
    stop();
  });
  for (const event of ["wheel", "touchmove", "pagehide", "blur"]) {
    window.addEventListener(event, stop, { passive: true });
  }
  document.addEventListener("visibilitychange", stop);
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  new ResizeObserver(update).observe(document.body);
  update();
}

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
    stage.style.setProperty("--dock", smooth((t - .75) / .24));
    stage.style.setProperty("--fly", 1 - (1 - smooth((t - .52) / .42)) ** 2);
    store.inert = t >= .22;
  }

  function measure() {
    const height = parseFloat(getComputedStyle(stage).minHeight);
    const width = stage.clientWidth;
    const fits = phone.offsetTop + phone.offsetWidth * .52 < height || document.body.classList.contains("studio");
    const active = motion.matches && fits && height >= 540 && width >= 320;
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


const launch=document.querySelector("#coming");
if(launch) {
  document.documentElement.classList.add("can-get");
  for(const button of document.querySelectorAll("[data-get]"))button.addEventListener("click",()=>launch.showModal());
  launch.addEventListener("click",e=>{if(e.target===launch||e.target.closest("a"))launch.close()});
}

const lake=document.querySelector(".lake-chapter");
if(lake){
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  setupCreditDemo(lake,reduce);
  let entry=0,length=1,tick=0;
  const paint=()=>{
    tick=0;
    const t=reduce.matches?1:Math.min(1,Math.max(0,(scrollY-entry)/length));
    lake.style.setProperty("--tide",t*t*(3-2*t));
  };
  const measureLake=()=>{
    entry=lake.getBoundingClientRect().top+scrollY-innerHeight*.89;
    length=Math.min(innerHeight,lake.offsetHeight)*.69;
    paint();
  };
  new ResizeObserver(measureLake).observe(document.body);
  window.addEventListener("scroll",()=>{if(!tick)tick=requestAnimationFrame(paint)},{passive:true});
  window.addEventListener("resize",measureLake);
  reduce.addEventListener("change",measureLake);
  measureLake();
}

function setupCreditDemo(root,reduce) {
  const get=selector=>root.querySelector(selector);
  const choices=[...root.querySelectorAll("[data-reps]")];
  const scene=get(".reward-scene"), canvas=get(".reward-scene canvas");
  const stage=get(".lake-stage"), next=get(".credit-continue");
  const badge=get(".lake-balance span"), sum=get(".credit-sum"), status=get(".credit-status");
  const rows=root.querySelectorAll(".ice-number");
  const initial=Number(badge.textContent);
  const digits=Array.from({length:10},(_,i)=>get(".ice-number img").src.replace(/_2\.webp$/, "_"+i+".webp"));
  const ice=document.createElement("canvas");
  ice.className="ice-reveal";
  let textures;
  let balance=initial, pending=null, frame=0;

  function prepareIce() {
    if(!textures)textures=Promise.all([
      load("arctic"),
      ...digits.map(async src=>{
        const image=new Image();
        image.src=src;
        await image.decode();
        return image;
      })
    ]).then(([, ...images])=>images).catch(()=>null);
    return textures;
  }

  // Prepare the art near the demo, without delaying the homepage.
  const near=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return;
    near.disconnect();
    load("basketball").catch(()=>{});
    document.fonts.load("700 28px Award").catch(()=>{});
    prepareIce();
  },{rootMargin:"500px"});
  near.observe(root);

  function showBalance(value) {
    const text=String(value);
    if(badge.textContent===text)return;
    badge.textContent=text;
    for(const row of rows) {
      while(row.childElementCount>text.length)row.lastElementChild.remove();
      for(let i=0;i<text.length;i++) {
        const img=row.children[i]||row.appendChild(new Image());
        if(img.src!==digits[text[i]])img.src=digits[text[i]];
      }
    }
  }

  function ready() {
    pending=null;
    cancelAnimationFrame(frame);
    scene.hidden=true;
    canvas.hidden=true;
    get(".lake-view").hidden=false;
    showBalance(balance);
    status.textContent=status.dataset.label+" "+balance;
    for(const button of choices) {
      button.disabled=false;
      button.classList.remove("selected");
    }
  }

  async function play(button) {
    if(pending)return;
    cancelAnimationFrame(frame);
    ice.remove();
    const reward=pending={button,amount:Number(button.dataset.reps)};
    button.classList.add("selected");
    for(const item of choices)item.disabled=true;
    get(".reward-text b").textContent=button.dataset.award;
    status.textContent=get(".reward-text").textContent;
    get(".credit-continue b").textContent="+"+reward.amount;
    get(".lake-view").hidden=true;
    scene.hidden=false;
    next.focus({preventScroll:true});
    const bounds=stage.getBoundingClientRect();
    if(bounds.top<76||bounds.bottom>innerHeight-16) {
      const controls=get(".workout-demo");
      const top=controls.getBoundingClientRect().top;
      if(top<bounds.top&&bounds.bottom-top<=innerHeight-92)controls.scrollIntoView();
      else stage.scrollIntoView({block:"nearest"});
    }
    try {
      await load("basketball");
      if(pending!==reward||scene.hidden)return;
      const paint=window.createRemBasketball(get(".reward-text span").textContent,button.dataset.award,document.dir);
      const context=canvas.getContext("2d",{alpha:false});
      const start=performance.now();
      // Hold on the app's final award frame until Continue, also for reduced motion.
      function draw(now) {
        const time=reduce.matches?11.98:Math.min(11.98,Math.max(0,now-start)/1000);
        try {
          paint(context,time,reward.amount);
          canvas.hidden=false;
          if(time<11.98)frame=requestAnimationFrame(draw);
        } catch { canvas.hidden=true; }
      }
      draw(start);
    } catch { /* The translated text and Continue remain usable without canvas. */ }
  }

  next.addEventListener("click",()=>{
    if(!pending||scene.hidden)return;
    cancelAnimationFrame(frame);
    const reward=pending;
    const {button,amount}=reward;
    scene.hidden=true;
    get(".lake-view").hidden=false;
    sum.hidden=true;
    const before=balance;
    const duration=5000, end=duration+1430;
    let drawIce;
    // Loading never blocks Continue. The normal image counter stays underneath.
    if(!reduce.matches)prepareIce().then(images=>{
      if(images&&pending===reward&&get(".fjord").naturalWidth){
        drawIce=window.createRemArctic(ice,get(".fjord"),images,before,amount,duration);
      }
    }).catch(()=>{ drawIce=null; });
    const start=performance.now();
    function count(now) {
      const ms=reduce.matches?end:Math.max(0,now-start);
      const steps=Math.min(amount,Math.floor(amount*ms/duration));
      if(pending===reward){
        showBalance(before+steps);
        if(steps===amount){
          balance=before+amount;
          sum.textContent=before+" + "+amount+" = "+balance;
          sum.hidden=false;
          ready();
          if(document.activeElement===document.body)button.focus({preventScroll:true});
        }
      }
      // Let the final wave dissipate without locking the workout buttons.
      if(drawIce&&ms<end){
        try {
          drawIce(ms,steps);
          if(!ice.isConnected)get(".lake-view").append(ice);
        } catch { drawIce=null; ice.remove(); }
      } else ice.remove();
      if(steps<amount||ice.isConnected)frame=requestAnimationFrame(count);
    }
    count(start);
  });
  get(".credit-reset").addEventListener("click",()=>{
    ice.remove();
    balance=initial;
    sum.hidden=true;
    ready();
  });
  for(const button of choices)button.addEventListener("click",()=>play(button));
  get(".workout-demo").hidden=false;
}
