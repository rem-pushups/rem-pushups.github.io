import { setupLanguage } from "./language.5318a2f6bea2.js";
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


import { initial, screen, access, clock, icon, scenes, wakes } from "./phone.50b7f59da07e.js";

const localeMenu=document.querySelector(".locales");
if(localeMenu){
  document.addEventListener("click",event=>{if(!localeMenu.contains(event.target))localeMenu.open=false});
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&localeMenu.open){
      localeMenu.open=false;
      localeMenu.querySelector("summary").focus();
    }
  });
}
const scripts=new Map();
function load(name){
  if(!scripts.has(name))scripts.set(name,new Promise((resolve,reject)=>{
    const tag=document.createElement("script");
    tag.src="/assets/current/"+name+".js";
    tag.onload=resolve;
    tag.onerror=reject;
    document.head.append(tag);
  }));
  return scripts.get(name);
}
const lab=document.querySelector(".lab");
if(lab)setupDemo(lab);

function setupDemo(lab){
  const find=q=>lab.querySelector(q);
  const t=JSON.parse(find(".sim").dataset.text);
  const phone=find(".phone"), story=find("[data-story]"), next=find("[data-advance]");
  phone.removeAttribute("aria-hidden");
  phone.setAttribute("role","group");
  phone.setAttribute("aria-labelledby","how-title");
  phone.tabIndex=-1;
  next.parentElement.hidden=false;
  const lang=document.documentElement.lang, language=["en","he","ar"].indexOf(lang);
  const l=(...values)=>values[language];
  const reduce=matchMedia("(prefers-reduced-motion:reduce)");
  const tabs=[...lab.querySelectorAll(".selection a")];
  find(".selection nav").hidden=false;
  let s=initial(),view,advance,animation,frame;
  let scene=0,wake=0;
  const sceneButton=find("[data-scene]");
  const grant=()=>s.grants[s.app];
  const apps=["apps","picker","block","unlock","reminder","custom","timer"];
  const workouts=["credits","reward","streak"];
  function group(){
    const page=view==="exercise"?s.origin:view;
    return apps.includes(page)?0:workouts.includes(page)?2:["stats","week","gift"].includes(page)?3:1;
  }
  function explain(){
    const [title,body,action,label]=description();
    story.querySelector("h3").textContent=title;
    story.querySelector("p").textContent=body;
    advance=action;
    sceneButton.hidden=!["block","ring","stats","week"].includes(view);
    if(!sceneButton.hidden)sceneButton.textContent=group()===3?t.push_day_streak:l("Next scene","הסצנה הבאה","المشهد التالي");
    next.innerHTML=label+icon("arrow");
    next.disabled=!!phone.querySelector('[data-act="'+action+'"]:disabled');
    next.hidden=action==="wait";
    tabs.forEach((tab,i)=>{
      if(i===group())tab.setAttribute("aria-current","true");else tab.removeAttribute("aria-current");
    });
  }
  function description(){
    const alarmHelp=l("Use the wheels or keyboard. Pick a name, days, sound and vibration. Saving or enabling needs camera access and an online check for one available credit per push-up.",
      "מכוונים בגלגלות או במקלדת. בוחרים שם, ימים, צליל ורטט. שמירה והפעלה דורשות הרשאת מצלמה ובדיקה מקוונת שיש קרדיט פנוי לכל שכיבת סמיכה.",
      "استخدم العجلات أو لوحة المفاتيح. اختر الاسم والأيام والصوت والاهتزاز. يتطلب الحفظ والتفعيل إذن الكاميرا وتحققًا عبر الإنترنت من توفر نقطة لكل تمرين ضغط.");
    const safety=l("Expand the alarm notification to stop all ringing alarms for free, even offline. For the challenge, open the alarm and choose how to finish.",
      "אפשר לעצור את כל הצלצולים בחינם דרך הרחבת ההתראה, גם במצב לא מקוון. לאתגר פותחים את השעון ובוחרים איך לסיים.",
      "وسّع إشعار المنبّه لإيقاف كل المنبّهات مجانًا حتى دون إنترنت. للتحدي افتح المنبّه واختر كيف تنهيه.");
    const see=l("See the result","לתוצאה","شاهد النتيجة");
    switch(view){
      case "apps":return !s.selected.length?[t.apps_empty_headline,t.apps_empty_support,"go-picker",t.hub_add_apps]:grant()?[l("The clock keeps running.","הזמן ממשיך לרוץ.","العدّ مستمر."),l("The countdown follows you back to Apps. When it reaches zero the app is blocked again.","הספירה ממשיכה גם כשחוזרים למסך האפליקציות. באפס החסימה חוזרת.","يستمر العدّ عند الرجوع إلى التطبيقات. عند الصفر يعود الحظر."),"expire",l("Skip to expiry","לסיום הזמן","انتقل لنهاية الوقت")]:
      [s.expired?l("Blocked again.","החסימה חזרה.","عاد الحظر."):l("Pick an app to block.","בוחרים מה לחסום.","اختر تطبيقًا لحظره."),
       l("Tap + to choose apps. With Accessibility enabled, REM pauses the ones you select. See what happens when you open "+s.app+".",
         "בוחרים אפליקציות בעזרת כפתור הפלוס. אחרי הפעלת שירות הנגישות, REM עוצרת את האפליקציות שבחרתם. כך נראית פתיחה של "+s.app+".",
         "اضغط على زر الإضافة لاختيار التطبيقات. بعد تفعيل خدمة تسهيل الاستخدام، توقف REM التطبيقات التي اخترتها. جرّب فتح "+s.app+"."),
       "go-block",l("Open ","פתיחת ","فتح ")+s.app];
      case "picker":return [t.hub_add_apps,l("The demo uses three sample apps. Your phone will show eligible installed apps.","בהדגמה יש שלוש אפליקציות לדוגמה. בטלפון יופיעו אפליקציות מותקנות שאפשר לחסום.","يعرض المثال ثلاثة تطبيقات. على هاتفك سترى التطبيقات المثبتة التي يمكنك حظرها."),"save-apps",t.done];
      case "block":return [l("A pause before you scroll.","רגע לפני שגוללים.","لحظة قبل التمرير."),
        l("Walk away or unlock just this app for a short break. You decide how much time you need.","אפשר לצאת או לפתוח רק את האפליקציה הזו להפסקה קצרה. אתם בוחרים לכמה זמן.","يمكنك الرجوع أو فتح هذا التطبيق وحده لاستراحة قصيرة. أنت تختار المدة."),"go-unlock",t.app_unlock_now];
      case "unlock":return [l("Set your own pace.","בוחרים כמה לעשות.","اختر عدد التمارين."),
        l("Swipe a wheel or type a number. Each push-up earns 90 seconds. This sample wallet also gives 90 seconds per credit. Reserved credits stay with your alarms.",
        "מחליקים בגלגלת או מקלידים מספר. כל שכיבת סמיכה מקנה 90 שניות. בדוגמה הזו גם קרדיט נותן 90 שניות. קרדיטים ששמורים לשעונים נשארים בצד.",
        "حرّك العجلة أو اكتب رقمًا. كل تمرين ضغط يمنحك 90 ثانية. في هذا المثال تمنحك النقطة أيضًا 90 ثانية. تبقى نقاط المنبّهات محجوزة."),"remind",l("Choose a reminder","בחירת תזכורת","اختر تذكيرًا")];
      case "reminder":case "custom":return [l("Want a heads-up?","רוצים התראה מראש?","هل تريد تنبيهًا؟"),
        l("Pick a warning or skip it. Confirm your choice to preview the unlock. No real credits are spent.",
          "בוחרים מתי לקבל תזכורת או מוותרים עליה ומאשרים את הסכום. ההדגמה מדלגת על ספירת המצלמה ואין חיוב אמיתי.",
          "اختر توقيت التذكير أو تخطّه ثم أكّد المبلغ. يتجاوز العرض العدّ بالكاميرا ويعرض النتيجة دون استخدام نقاط حقيقية."),"confirm",s.reps?l("Preview push-ups","הדגמת שכיבות סמיכה","عرض تمارين الضغط"):see];
      case "exercise":return [t.rem_alarm_pushups,l("In REM, the front camera counts your push-ups on the phone. Knee push-ups count too. This animation is a sample and never uses your camera.",
        "ב־REM המצלמה הקדמית סופרת את שכיבות הסמיכה בטלפון. גם שכיבות סמיכה על הברכיים נחשבות. ההדגמה משתמשת באנימציה בלבד.",
        "تحسب الكاميرا الأمامية في REM تمارين الضغط على الهاتف، بما فيها التمارين على الركبتين. هذا العرض توضيحي ولا يستخدم الكاميرا."),"finish",see];
      case "timer":return [l("Your time starts now.","הזמן שלכם מתחיל עכשיו.","يبدأ وقتك الآن."),
        l("This example assumes you finished the chosen challenge. The timer runs even when you leave the app. Skip ahead to see it lock again.",
        "בדוגמה הזו האתגר הושלם. הספירה ממשיכה גם אם יוצאים מהאפליקציה. דלגו קדימה כדי לראות את החסימה חוזרת.",
        "يفترض المثال أنك أنهيت التحدي. يستمر العدّ حتى عند مغادرة التطبيق. انتقل للنهاية لمشاهدة عودة الحظر."),"expire",l("Skip to expiry","לסיום הזמן","انتقل لنهاية الوقت")];
      case "alarms":return [s.dismissed?l("Alarm dismissed.","הצלצול הופסק.","توقّف المنبّه."):t.alarms,
        s.dismissed?l("Only verified reps add to your push-up total. Spending credits alone earns no Daily Streak.","רק חזרות מאומתות מצטרפות לסך שכיבות הסמיכה. תשלום לבדו לא מקדם את הרצף.","تُضاف التكرارات المؤكدة فقط إلى مجموعك. الدفع وحده لا يُحتسب في السلسلة اليومية."):alarmHelp,"go-editor",t.add_alarm];
      case "editor":return [l("Wake up with push-ups.","מתעוררים עם שכיבות סמיכה.","استيقظ بتمارين الضغط."),alarmHelp,"save-alarm",t.rem_visual_save_alarm];
      case "keyboard":case "name":case "goal":case "days":return [t.rem_visual_set_alarm,alarmHelp,"apply",t.done];
      case "repeat":return [t.repeat,alarmHelp,"repeat-3",t.rem_custom_days];
      case "sound":return [t.alarm_sound,l("Pick a sample tone. In REM you can preview sounds and add one from your phone.","בחרו צליל לדוגמה. באפליקציה אפשר להאזין לצלילים ולהוסיף צליל מהטלפון.","اختر نغمة من المثال. في التطبيق يمكنك الاستماع للنغمات وإضافة نغمة من هاتفك."),"go-editor",t.done];
      case "short":return [t.alarm_editor_credit_title,l("Lower the goal or earn credits first. REM reserves credits without spending them.","הקטינו את היעד או צברו קרדיטים. שמירת קרדיטים לשעון אינה חיוב.","خفّض الهدف أو اكسب نقاطًا أولًا. تحجز REM النقاط دون إنفاقها."),"go-editor",t.alarm_credit_understood];
      case "saved":return [t.creation_saved_title,l("The example skips ahead to the ringing alarm. No schedule is saved on your device.","בהדגמה מדלגים לרגע הצלצול. שום דבר לא נשמר במכשיר.","ينتقل العرض إلى لحظة الرنين. لن يُحفَظ منبّه على جهازك."),"go-ring",l("Preview alarm","הדגמת הצלצול","عرض الرنين")];
      case "ring":return [t.wake_time,safety,"go-allocation",t.open_ringing_alarm];
      case "allocation":return [l("Split the challenge.","מחלקים את האתגר.","قسّم التحدي."),
        l("One credit covers one rep. Move either wheel to split the goal or use only push-ups. Preview the result without a real payment.",
        "קרדיט אחד מכסה חזרה אחת. מזיזים גלגלת כדי לחלק את היעד או מבצעים רק שכיבות סמיכה. אפשר לראות את התוצאה בלי לשלם.",
        "تغطّي النقطة تمرينًا واحدًا. حرّك أي عجلة لتقسيم الهدف أو اكتفِ بتمارين الضغط. يمكنك معاينة النتيجة دون دفع حقيقي."),"dismiss",s.paid===s.goal?see:l("Preview push-ups","הדגמת שכיבות סמיכה","عرض تمارين الضغط")];
      case "credits":case "reward":return [view==="credits"?l("Earn credits for later.","צוברים קרדיטים להמשך.","اكسب نقاطًا لوقت لاحق."):l("Five reps, five credits.","חמש חזרות, חמישה קרדיטים.","خمسة تمارين، خمس نقاط."),
        l("Preview a confirmed five-rep workout. Only dedicated credit workouts earn credits for reps. Alarm and direct unlock reps still count toward your streak.",
        "כך נראה אימון של חמש חזרות אחרי אישור. רק באימון קרדיטים צוברים קרדיטים על חזרות. חזרות בשעון ובפתיחת אפליקציה נחשבות לרצף.",
        "شاهد مثال تمرين مؤكّد من خمس ضغطات. تكسب نقاطًا على التكرارات في تمارين النقاط المخصّصة فقط. تُحتسب تمارين المنبّه والفتح المباشر للسلسلة اليومية."),
        view==="credits"?"earn":"go-stats",view==="credits"?l("Preview workout","הדגמת אימון","شاهد التمرين"):t.rem_view_full_stats];
      case "streak":return [t.push_day_streak,l("One verified push-up counts for the day, even if you stop early. Keep your streak from Sunday through Saturday for a 30-credit gift. Your first week starts on activation.",
        "שכיבת סמיכה מאומתת אחת באימון מתאים מספיקה ליום, גם אם עצרתם מוקדם. רצף מיום ראשון עד שבת מזכה במתנה של 30 קרדיטים. השבוע הראשון מתחיל ביום ההפעלה.",
        "يكفي تمرين ضغط واحد تم التحقق منه في جلسة مؤهلة، حتى لو توقفت مبكرًا. حافظ على السلسلة من الأحد إلى السبت لتحصل على هدية من 30 نقطة. يبدأ الأسبوع الأول يوم التفعيل."),"continue",t.push_day_play];
      case "gift":return [t.push_day_streak,l("This example starts on Sunday. Skip to Saturday to see what happens after a verified push-up every day. Open the gift once to add 30 sample credits.",
        "הדוגמה מתחילה ביום ראשון. דלגו לשבת כדי לראות מה קורה אחרי שכיבת סמיכה מאומתת בכל יום. פתיחת המתנה מוסיפה 30 קרדיטים לדוגמה פעם אחת.",
        "يبدأ المثال يوم الأحد. انتقل إلى السبت لترى النتيجة بعد تمرين ضغط واحد مؤكّد كل يوم. افتح الهدية مرة واحدة لإضافة 30 نقطة تجريبية."),
        s.opened?"go-credits":s.saturday?"unwrap":"saturday",s.opened?t.rem_credits:s.saturday?t.gift_open:l("Skip to Saturday","דילוג לשבת","انتقل إلى السبت")];
      case "stats":case "week":return [view==="stats"?t.stats_lifetime:t.stats_this_week,l("See completed alarms, verified push-ups and your longest streak. The chart shows this week’s activity on this phone through Saturday. Dashes mark future days.",
        "רואים השלמות, שכיבות סמיכה מאומתות ואת הרצף הארוך ביותר. הגרף מציג את הפעילות השבועית בטלפון הזה עד שבת. קווים מסמנים ימים שעדיין לא הגיעו.",
        "تتبّع المنبّهات المكتملة وتمارين الضغط المؤكّدة وأطول سلسلة. يعرض الرسم نشاط الأسبوع على هذا الهاتف حتى السبت. تشير الشرطات إلى الأيام المقبلة."),view==="stats"?"go-week":"go-stats",view==="stats"?t.stats_this_week:t.stats_lifetime];
    }
  }

  const visible=()=>!document.hidden&&phone.getBoundingClientRect().bottom>0&&phone.getBoundingClientRect().top<innerHeight;
  function syncPlayback(){
    const video=find(".checkpoint video");
    if(visible()){
      if(!find(".companion[data-finished]"))animation?.play();
      video?.play().catch(()=>{});
    }else{
      animation?.pause();
      video?.pause();
    }
  }
  new IntersectionObserver(syncPlayback).observe(phone);
  document.addEventListener("visibilitychange",syncPlayback);
  async function effects(node,changed){
    if(view==="block"&&!reduce.matches){
      const video=document.createElement("video");
      video.src="/assets/product/blocker_"+scenes[s.scene]+".mp4";
      video.loop=video.muted=video.playsInline=true;
      video.onplaying=()=>video.classList.add("ready");
      node.querySelector(".checkpoint").append(video);
      syncPlayback();
    }
    if(view==="credits"||view==="reward"){
      const canvas=node.querySelector("canvas");
      const images=["fjord",...Array.from({length:10},(_,i)=>"ice_"+i)].map(name=>{
        const img=new Image();img.src="/assets/current/arctic_"+name+".webp";return img;
      });
      await Promise.all([load("arctic"),...images.map(i=>i.decode())]);
      if(!node.isConnected)return;
      const reward=view==="reward"&&changed&&!reduce.matches;
      const count=reward?5:0, duration=5000;
      const draw=window.createRemArctic(canvas,images[0],images.slice(1),s.balance-count,count,duration);
      if(!draw)return;
      const start=performance.now();
      function paint(now){
        const elapsed=reward?Math.min(now-start,duration+1350):duration+1000;
        draw(elapsed,reward?Math.min(5,Math.floor(elapsed/1000)):0);
        canvas.style.opacity="1";
        canvas.classList.add("ready");
        if(reward&&elapsed<duration+1350)frame=requestAnimationFrame(paint);
      }
      paint(start);
    }else if(view==="ring"||view==="exercise"){
      const exercise=view==="exercise";
      const counter=node.querySelector("[data-reps]");
      if(exercise){
        counter.textContent=s.target;
        if(!reduce.matches)counter.textContent=0;
      }
      if(reduce.matches)return;
      const name=exercise?"rem_pushup":"wake_"+wakes[s.wake];
      const container=node.querySelector(".flight,.companion");
      let data;
      try{
        [,data]=await Promise.all([load("lottie.min"),fetch("/assets/product/"+name+".json").then(r=>r.json())]);
      }catch{
        if(counter)counter.textContent=s.target;
        return;
      }
      if(!node.isConnected)return;
      animation=window.lottie.loadAnimation({container,renderer:"canvas",animationData:data,loop:true,autoplay:false,
        rendererSettings:{preserveAspectRatio:exercise?"xMidYMid meet":"xMidYMin slice",dpr:1.5}});
      container.classList.add("ready");
      if(exercise){
        let reps=0;
        animation.addEventListener("loopComplete",()=>{
          if(!node.isConnected)return;
          counter.textContent=++reps;
          if(reps>=s.target){
            animation.goToAndStop(0,true);
            container.dataset.finished="true";
          }
        });
      }
      syncPlayback();
    }else if(view==="stats"||view==="week"){
      const stagger=i=>(lang==="en"?i:6-i)*80+180;
      node.querySelectorAll("[data-height]").forEach((bar,i)=>{
        bar.style.height=bar.dataset.height+"%";
        bar.style.animationDelay=stagger(i)+"ms";
      });
      if(reduce.matches||!changed)return;
      const start=performance.now();
      function count(now){
        node.querySelectorAll("[data-count]").forEach((n,i)=>{
          if(!n.dataset.count)return;
          const offset=view==="stats"?80*i:i===0?0:stagger(i-1);
          const k=Math.max(0,Math.min(1,(now-start-offset)/1350));
          n.textContent=Math.round(n.dataset.count*(1-(1-k)**3));
        });
        if(now-start<2010)frame=requestAnimationFrame(count);
      }
      frame=requestAnimationFrame(count);
    }
  }
  function show(target,focusKey){
    const changed=view!==target;
    const focused=phone.contains(document.activeElement);
    cancelAnimationFrame(frame);
    animation?.destroy();animation=null;
    if(target==="gift"&&view!=="gift")s.fromGift=view||"stats";
    if(target==="stats"&&view!=="week"&&view!=="gift"&&view!=="stats")s.fromStats=view==="alarms"?"alarms":"apps";
    if(target==="credits"&&view!=="exercise"&&view!=="credits")s.fromCredits=view==="alarms"?"alarms":"apps";
    if(target==="editor"&&view==="alarms")s.beforeEdit=pickAlarm();
    if(target==="alarms"&&view==="editor"&&s.beforeEdit)Object.assign(s,s.beforeEdit);
    if(target==="block")s.scene=scene%scenes.length;
    if(target==="ring")s.wake=wake%wakes.length;
    view=target;
    if(view==="days"&&changed)s.chosen=s.days.slice();
    if(view==="picker"&&changed)s.draft=s.selected.slice();
    if(view==="custom"&&changed)s.lead=Math.max(s.lead,30);
    if(view==="timer"&&!grant())startTimer();
    if(grant())s.seconds=grant().seconds;
    if(view==="allocation"&&changed)s.paid=0;
    const query=find("[data-find]")?.value;
    phone.innerHTML=screen(view,s,t,lang,true);
    const node=phone.firstElementChild;
    if(view==="picker"&&query){
      find("[data-find]").value=query;
      find("[data-find]").dispatchEvent(new Event("input",{bubbles:true}));
    }
    if(changed)node.classList.add("enter");
    if(view==="saved"&&!reduce.matches)node.querySelectorAll(".celebrate i").forEach((piece,i)=>{
      piece.style.left=(i*37%100)+"%";
      piece.style.animationDelay=(i*53%450)+"ms";
    });
    explain();
    effects(node,changed).catch(()=>{}); // Illustrated fallback remains when optional motion cannot load.
    if(focused||focusKey){
      const control=focusKey&&node.querySelector('[data-value="'+focusKey+'"],[data-act="'+focusKey+'"]');
      (control||node.querySelector(".sheet input")||phone).focus({preventScroll:true});
    }
  }
  function adjust(key,value,typing=false){
    const input=find('[data-value="'+key+'"]');
    const previous=Number(input.defaultValue);
    const limit=(a,b)=>Math.max(a,Math.min(value,b));
    if(!Number.isSafeInteger(value))return;
    switch(key){
      case "hour":s.hour=limit(0,23);break;
      case "minute":s.minute=limit(0,59);break;
      case "paid":s.paid=limit(0,s.goal);break;
      case "remaining":s.paid=s.goal-limit(0,s.goal);break;
      case "credits":s.credits=limit(0,Math.min(960,s.balance-s.reserve));break;
      case "reps":s.reps=limit(0,2147483647);break;
      case "leadM":case "leadS":
        value=key==="leadM"?value*60+s.lead%60:Math.floor(s.lead/60)*60+limit(0,59);
        s.lead=limit(30,access(s)-30);break;
    }
    // Keep the numeric inputs and tap targets mounted through blur and touchend.
    const updated=document.createElement("template");
    updated.innerHTML=screen(view,s,t,lang,true);
    for(const wheel of updated.content.querySelectorAll(".roller")){
      const current=find('[data-wheel="'+wheel.dataset.wheel+'"]');
      const field=current.querySelector("input"), replacement=wheel.querySelector("input");
      for(const attr of ["min","max","class","value"])field.setAttribute(attr,replacement.getAttribute(attr));
      if(!typing||field!==input)field.value=replacement.value;
      for(const pos of ["firstElementChild","lastElementChild"]){
        field.parentElement[pos].replaceWith(replacement.parentElement[pos]);
      }
    }
    const button=find(".primary"),fresh=updated.content.querySelector(".primary");
    button.disabled=fresh.disabled;
    button.textContent=fresh.textContent;
    if(find(".summary"))find(".summary").replaceWith(updated.content.querySelector(".summary"));
    explain();
    if(!typing&&!reduce.matches&&previous!==value){
      const reel=find('[data-wheel="'+key+'"]>div');
      reel?.animate([{transform:value>previous?"translateY(12%)":"translateY(-12%)",opacity:.66},{transform:"none",opacity:1}],{duration:160,easing:"ease-out"});
    }
  }
  const pickAlarm=()=>Object.fromEntries(["hour","minute","goal","name","repeat","days","vibrate","sound"].map(k=>[k,s[k]]));
  function startTimer(){
    const seconds=access(s);
    s.grants[s.app]={seconds,until:Date.now()+seconds*1000,lead:s.lead,reps:s.reps};
  }
  function expire(name){
    delete s.grants[name];
    if(s.app===name)s.expired=true;
    if(view==="apps"||view==="timer"&&s.app===name)show("apps");
  }
  setInterval(()=>{
    for(const [name,g] of Object.entries(s.grants)){
      g.seconds=Math.max(0,Math.ceil((g.until-Date.now())/1000));
      if(!g.seconds){expire(name);continue}
      if(g.lead&&!g.warned&&g.seconds<=g.lead){
        g.warned=true;
        if(s.app===name&&["timer","apps"].includes(view))show(view);
      }
      const selectors='[data-grant="'+name+'"]'+(s.app===name?",[data-timer]":"");
      phone.querySelectorAll(selectors).forEach(n=>n.textContent=clock(g.seconds));
    }
  },400);
  function workout(origin,target){
    s.origin=origin;s.target=target;
    show("exercise");
  }
  function unlock(){
    s.balance-=s.credits;s.physical+=s.reps;s.expired=false;
    startTimer();s.credits=0;s.reps=2;
    show("timer");
  }
  function dismiss(stop=false){
    if(!stop){
      s.balance-=s.paid;s.physical+=s.goal-s.paid;s.completed++;
    }
    s.dismissed=!stop;
    s.alarmOn=s.repeat!==0&&s.balance>=s.goal;
    s.reserve=s.alarmOn?s.goal:0;s.credits=0;
    show("alarms");
  }
  function act(action){
    const [kind,key,n]=action.split("-");
    switch(kind){
      case "go":
        if(key==="unlock"&&view==="block")s.fromBlock=true;
        if(key==="apps")s.fromBlock=false;
        return show(key);
      case "app":s.fromBlock=false;s.app=key;s.expired=false;s.credits=0;s.reps=2;return show(grant()?"timer":"unlock");
      case "delete":s.deleted=true;s.alarmOn=false;s.reserve=0;return show("alarms");
      case "toggle":
        if(!s.alarmOn&&s.goal>s.balance)return show("short");
        s.alarmOn=!s.alarmOn;s.reserve=s.alarmOn?s.goal:0;return show("alarms",action);
      case "preview":{
        const g=grant();
        g.seconds=g.lead;g.until=Date.now()+g.lead*1000;g.warned=true;
        return show("timer");
      }
      case "hide":grant().warned=false;grant().lead=0;return show(view);
      case "open":return show("apps");
      case "pick":s.draft=s.draft.includes(key)?s.draft.filter(x=>x!==key):[...s.draft,key].sort();return show(view,action);
      case "save":
        if(key==="apps"){
          s.selected=s.draft.slice();
          for(const name of Object.keys(s.grants))if(!s.selected.includes(name))delete s.grants[name];
          s.app=s.selected[0];s.expired=false;return show("apps");
        }
        if(s.goal>s.balance)return show("short");
        s.deleted=false;s.alarmOn=true;s.reserve=s.goal;return show("saved");
      case "set":{
        const field=find('[data-value="'+key+'"]');
        const direction=Number(n)>Number(field.value)?"lastElementChild":"firstElementChild";
        adjust(key,Number(n));
        const neighbor=field.parentElement[direction];
        if(neighbor.matches("button"))neighbor.focus({preventScroll:true});
        return;
      }
      case "remind":if(access(s)){s.lead=access(s)>=90?60:30;show("reminder")}return;
      case "lead":s.lead=Number(key);return show(view,action);
      case "confirm":
        if(!access(s)||s.credits>s.balance-s.reserve)return;
        return s.reps?workout("unlock",s.reps):unlock();
      case "expire":return expire(s.app);
      case "more":case "less":s.goal=Math.max(1,Math.min(30,s.goal+(kind==="more"?1:-1)));return show(view,kind);
      case "repeat":
        if(key==="3")return show(view==="days"?"repeat":"days");
        s.repeat=Number(key);return show("editor");
      case "day":{
        const i=Number(key);
        s.chosen=s.chosen.includes(i)?s.chosen.filter(v=>v!==i):[...s.chosen,i].sort();
        return show("days",action);
      }
      case "apply":{
        const fields=[...phone.querySelectorAll(".sheet input")];
        if(fields.some(field=>!field.reportValidity()))return;
        if(view==="name")s.name=fields[0].value.trim();
        if(view==="keyboard")[s.hour,s.minute]=fields.map(field=>field.valueAsNumber);
        if(view==="goal")s.goal=fields[0].valueAsNumber;
        if(view==="days"){
          if(!s.chosen.length)return;
          s.days=s.chosen.slice();s.repeat=3;
        }
        return show("editor");
      }
      case "name":find("[name=alarm]").value=t.alarm_name_suggestions[key];return;
      case "tone":s.sound=["Angel’s Feather","Morning Flower","Over the Horizon"][key];return show("editor");
      case "vibrate":s.vibrate=!s.vibrate;return show(view,action);
      case "saturday":s.saturday=true;return show("gift");
      case "unwrap":
        if(!s.saturday||s.opened)return;
        s.opened=true;s.balance+=30;return show("gift");
      case "stop":return dismiss(true);
      case "dismiss":return s.goal===s.paid?dismiss():workout("allocation",s.goal-s.paid);
      case "earn":return workout("credits",5);
      case "finish":
        if(s.origin==="unlock")return unlock();
        if(s.origin==="allocation")return dismiss();
        s.pending=5;return show("streak");
      case "continue":
        if(!s.pending)return;
        s.balance+=s.pending;s.physical+=s.pending;s.pending=0;
        return show("reward");
    }
  }
  sceneButton.onclick=()=>{
    if(group()===3)return show("gift");
    if(view==="block")scene++;else wake++;
    show(view);
  };
  next.onclick=()=>act(advance);
  find("[data-reset]").onclick=()=>{const tab=group();s=initial();show(["apps","editor","credits","stats"][tab])};
  phone.addEventListener("click",e=>{
    const button=e.target.closest("[data-act]");
    if(button&&!button.disabled)act(button.dataset.act);
    else if(e.target.matches(".veil"))show("editor");
  });
  phone.addEventListener("input",e=>{
    if(e.target.dataset.value&&Number.isSafeInteger(e.target.valueAsNumber)){
      adjust(e.target.dataset.value,e.target.valueAsNumber,true);
    }
    if(e.target.matches("[data-find]")){
      const rows=[...phone.querySelectorAll(".line")];
      for(const row of rows)row.hidden=!row.textContent.toLowerCase().includes(e.target.value.toLowerCase());
      find("[data-empty]").hidden=rows.some(row=>!row.hidden);
    }
  });
  phone.addEventListener("change",e=>{
    if(e.target.dataset.value)e.target.value=e.target.defaultValue;
  });
  phone.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&view==="gift")show(s.fromGift||"stats");
    if(e.key==="Escape"&&find(".sheet"))show("editor");
    if(e.key==="Enter"&&e.target.matches(".sheet input"))act("apply");
    const key=e.target.dataset.value;
    if(!key)return;
    if(e.key==="Enter"){e.preventDefault();e.target.blur()}
    if(["ArrowUp","ArrowDown"].includes(e.key)){
      e.preventDefault();move(e.target.closest(".roller"),e.key==="ArrowUp"?1:-1);
    }
  });
  function move(roller,delta){
    const control=roller.querySelector("input"),key=control.dataset.value;
    let n=Number(control.value)+delta;
    if(key==="hour"||key==="minute")n=(n+Number(control.max)+1)%(Number(control.max)+1);
    adjust(key,n,false);
  }
  let touch,lastWheel=-Infinity;
  phone.addEventListener("wheel",e=>{
    const roller=e.target.closest(".roller");
    if(!roller||!roller.querySelector("input")||e.ctrlKey)return;
    e.preventDefault();
    if(performance.now()-lastWheel>110){move(roller,Math.sign(e.deltaY));lastWheel=performance.now()}
  },{passive:false});
  phone.addEventListener("pointerdown",e=>{
    const roller=e.target.closest(".roller");
    if(roller?.querySelector("input"))touch={roller,y:e.clientY};
  });
  phone.addEventListener("pointercancel",()=>touch=null);
  phone.addEventListener("pointerup",e=>{
    if(touch&&touch.roller.isConnected){
      const distance=touch.y-e.clientY;
      if(Math.abs(distance)>14)move(touch.roller,Math.sign(distance)*Math.max(1,Math.round(Math.abs(distance)/40)));
    }
    touch=null;
  });
  function route(){
    const anchor=document.getElementById(location.hash.slice(1));
    const target=anchor?.dataset.view;
    if(target||!view||anchor?.id==="how-it-works"){
      s=initial();
      show(target||"apps");
    }
  }
  window.addEventListener("hashchange",route);
  lab.addEventListener("click",event=>{
    const tab=event.target.closest("a");
    if(tab?.hash===location.hash)route();
  });
  reduce.addEventListener("change",()=>show(view));
  route();
}
