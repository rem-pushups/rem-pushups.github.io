// Use the app's actual animated paths. Load the small Canvas renderer only
// near a visible scene. A static app frame stays behind the canvas.
const assets = new URL("assets/current/",document.querySelector("script[data-rem],script[src*='app.']")?.src||location.href);
const scripts = new Map();
export function load(name) {
  if (!scripts.has(name)) scripts.set(name,new Promise((done,fail)=>{
    const s=document.createElement("script");
    s.src=new URL(name+".js",assets).href;
    s.onload=done;s.onerror=fail;document.head.append(s);
  }));
  return scripts.get(name);
}
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const clamp=x=>Math.max(0,Math.min(1,x));

export function setupAlarmTour(scene) {
  const get=selector=>scene.querySelector(selector);
  const steps=[...scene.querySelectorAll(".tour-steps li")];
  const ids=steps.map(step=>step.dataset.step);
  const alarm=scene.dataset.kind==="alarm";
  const stage=get(".tour-stage"), layout=get(".tour-layout"), captions=get(".tour-steps");
  const art=get(".tour-art"),controls=get(".tour-controls"),track=get(".tour-track");
  const [prev,next]=controls.querySelectorAll("button");
  const motion=matchMedia("(prefers-reduced-motion: no-preference)");
  const mobile=matchMedia("(max-width:760px)");
  const stopVoice=voicePlayer(get(".listen"));
  const wake=get(".wake-vector"),rows=[...scene.querySelectorAll("[data-row]")];
  const end=steps.length-1;
  let index=-1,position=-1, stride=0, top=0, frame=0, visible=false, native, loading, focusedRow;
  const set=(name,value)=>art.style.setProperty("--"+name,value);
  function syncArt(){
    if(!wake)return;
    const playing=visible && ids[index]==="ringing" && motion.matches && !document.hidden;
    if(native){playing?native.play():native.pause();return}
    if(!playing||loading||navigator.connection?.saveData)return;
    loading=true;
    Promise.all([load("lottie.min"),load(wake.dataset.native)]).then(()=>{
      native=window.lottie.loadAnimation({container:wake,renderer:"canvas",loop:true,autoplay:false,
        animationData:window.REMScenes[wake.dataset.native],rendererSettings:{dpr:Math.min(devicePixelRatio,2),preserveAspectRatio:"xMidYMid meet"}});
      native.addEventListener("drawnFrame",()=>wake.classList.add("drawn"));
      native.goToAndStop(0,true);
      syncArt();
    }).catch(()=>{loading=false});
  }
  const confetti=scene.querySelectorAll(".confetti i");
  confetti.forEach((el,n)=>{
    el.style.left=(n*37%97)+"%";el.style.top=(n*23%83)+"%";
    el.style.rotate=(n*41)+"deg";
  });
  const range=get("#effort");
  if(range){
    const out=get("output");
    range.closest(".try-goal").hidden=false;
    range.oninput=()=>{
      const count=Number(range.value);
      const time=Math.floor(count*1.5)+" "+out.dataset.min+(count%2?" 30 "+out.dataset.sec:"");
      out.value=time;
      const duration=get("[data-duration]");
      duration.textContent=duration.dataset.minute
        ? Math.floor(count*1.5)+duration.dataset.minute+(count%2?" 30"+duration.dataset.second:"")
        : time;
      get("[data-time]").textContent=String(Math.floor(count*1.5)).padStart(2,"0")+(count%2?":30":":00");
      for(const n of scene.querySelectorAll("[data-count]")){
        n.textContent=count;
        if(n.parentElement.classList.contains("rep-wheel")){
          n.previousElementSibling.textContent=count-1;
          n.nextElementSibling.textContent=count===30?"31+":count+1;
        }
      }
      range.style.setProperty("--pct",(count-1)*100/29+"%");
    };
    range.oninput();
  }
  steps.forEach((step,n)=>{
    const dot=document.createElement("button");
    dot.type="button";
    const h=step.querySelector("h3");
    dot.setAttribute("aria-label",h.textContent.trim());
    dot.addEventListener("click",()=>go(n));
    track.append(dot);
  });
  prev.onclick=()=>go(index-1);
  next.onclick=()=>go(index+1);
  controls.addEventListener("keydown",e=>{
    if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;
    e.preventDefault();
    const rtl=document.documentElement.dir==="rtl";
    go(e.key==="Home"?0:e.key==="End"?end:index+((e.key==="ArrowRight")!==rtl?1:-1));
  });
  function go(n,jump=false){
    if(n<0||n>end)return;
    if(!stride) {
      show(n);
      if(jump)scene.scrollIntoView({behavior:"instant"});
    }else scrollTo({top:top+n*stride,behavior:jump||Math.abs(n-index)!==1?"instant":"smooth"});
  }
  function show(value){
    const p=Math.max(0,Math.min(end,value));
    if(p===position)return;
    position=p;
    const n=Math.round(p);
    if(n!==index){
      index=n;
      stopVoice();
      scene.dataset.show=ids[n];
      steps.forEach((step,k)=>{
        step.inert=n!==k;
        track.children[k].setAttribute("aria-current",n===k?"step":"false");
      });
      prev.setAttribute("aria-disabled",n===0);
      next.setAttribute("aria-disabled",n===end);
      syncArt();
    }
    // On small screens, switch text-heavy panels with the caption. A paused
    // crossfade would leave two sets of labels on top of one another.
    const panel=(id,progress)=>mobile.matches?Number(ids[n]===id):progress;
    const at=(id,half=.5)=>{const x=ids.indexOf(id);return x<0?0:smooth((p-x+.5+half)/(2*half))};
    const peak=(id,hold=.12,width=.47)=>{
      const x=ids.indexOf(id);
      return x<0?0:1-smooth((Math.abs(p-x)-hold)/(width-hold));
    };
    set("progress",p/end);
    if(alarm){
      const numeric=peak("type",.19,.46);
      const repeat=at("repeat",.23)*(1-at("goal",.24));
      set("numeric",panel("type",numeric));
      set("scheduled",at("goal",.17));
      const sound=peak("sound",.17,.49),picker=peak("scene",.2,.5);
      const slot=ids[n];
      const highlight=slot==="sound"||slot==="scene"||(slot==="repeat"&&!ids.includes("type"))?0:peak(slot,.16,.475);
      if(focusedRow?.dataset.row!==slot){
        focusedRow?.classList.remove("magnified");
        focusedRow=rows.find(row=>row.dataset.row===slot);
        focusedRow?.classList.add("magnified");
      }
      set("lift",focusedRow?highlight:0);
      set("time",ids.includes("type")?at("time",.17):1-peak("time",.15,.48)*(1-at("time",.19)));
      set("goal",1-peak("goal",.13,.48)*(1-at("goal",.18)));
      set("buzz",1-peak("vibration",.18,.45)*(1-at("vibration",.14)));
      set("voice",1-peak("voice",.18,.46)*(1-at("voice",.15)));
      set("repeat",repeat);set("days",panel("days",at("days",.23)));
      set("tones",panel("sound",sound));set("picker",panel("scene",picker));
      set("save",panel("save",at("save",.19)));
      set("night",panel("ringing",at("ringing",.2)));
    }else{
      set("block",panel("block",at("block",.27)*(1-at("return",.24))));
      set("spend",panel("earn",at("earn",.24)*(1-at("access",.25))));
      set("access",panel("access",at("access",.25)*(1-at("return",.24))));
      set("return",at("return",.24));
    }
  }
  function draw(){
    frame=0;
    if(stride)show((scrollY-top)/stride);
  }
  function measure(){
    art.style.setProperty("--caption-height",captions.offsetHeight+"px");
    const fits=layout.offsetHeight<=Math.ceil(parseFloat(getComputedStyle(stage).minHeight))+1;
    scene.classList.toggle("pinned",motion.matches&&fits&&innerHeight>=585);
    top=scene.getBoundingClientRect().top+scrollY;
    stride=scene.classList.contains("pinned")?(scene.offsetHeight-stage.offsetHeight)/(end+.38):0;
    if(stride>0)draw();else show(Math.max(0,index));
    native?.resize();syncArt();
  }
  function onHash(){
    const id=location.hash.slice(1);
    const n=steps.findIndex(el=>el.id===id);
    if(n>=0)go(n,true);
    else if([...scene.querySelectorAll(".route")].some(a=>a.id===id)||id===scene.id)go(0,true);
  }
  art.hidden=controls.hidden=false;
  scene.style.setProperty("--walk-height",((end+.38)*(alarm?(end>8?53:64):66)+100)+"svh");
  scene.classList.add("interactive");
  measure();
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    scene.classList.toggle("in-view",visible);
    if(!visible)stopVoice();
    syncArt();
  }).observe(stage);
  const resize=new ResizeObserver(measure);
  for(const el of [layout,captions,stage,document.body])resize.observe(el);
  document.addEventListener("visibilitychange",syncArt);
  motion.addEventListener("change",measure);
  mobile.addEventListener("change",()=>{position=-1;measure()});
  window.addEventListener("resize",measure);
  window.addEventListener("hashchange",onHash);
  window.addEventListener("scroll",()=>{if(stride&&!frame)frame=requestAnimationFrame(draw)},{passive:true});
  window.addEventListener("pageshow",e=>{measure();if(!e.persisted)onHash()});
  document.fonts.ready.then(()=>{measure();if(location.hash)onHash()});
}
function voicePlayer(btn){
  if(!btn)return ()=>{};
  const [play,paused]=btn.querySelectorAll("span");
  const message=btn.nextElementSibling,audio=new Audio();
  const clips=["halfway","first","two"];
  let index=-1;
  btn.hidden=false;
  function stop(){
    index=-1;audio.pause();play.hidden=false;paused.hidden=true;
  }
  function advance(){
    if(++index>=clips.length)return stop();
    audio.src=new URL(clips[index]+".mp3",assets).href;
    audio.play().catch(e=>{if(e.name!=="AbortError"){stop();message.hidden=false}});
  }
  btn.onclick=()=>{
    if(index>=0)return stop();
    play.hidden=true;paused.hidden=false;message.hidden=true;advance();
  };
  audio.onended=advance;
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stop()});
  window.addEventListener("pagehide",stop);
  return stop;
}

export function setupScenes(rail) {
  const buttons=[...rail.querySelectorAll("button")],animations=new Map();
  let active;
  function pause(){
    animations.get(active)?.pause();
    if(active){
      active.setAttribute("aria-pressed","false");
      const state=active.querySelector("small");
      state.textContent=state.dataset.start;
    }
    active=null;
  }
  for(const button of buttons)button.onclick=async()=>{
    const stopping=button===active;
    pause();
    if(stopping)return;
    active=button;
    const el=button.querySelector("[data-native]"),name=el.dataset.native;
    const state=button.querySelector("small");
    state.textContent=state.dataset.pause;
    button.setAttribute("aria-pressed","true");
    try{
      await Promise.all([load("lottie.min"),load(name)]);
      if(active!==button)return;
      if(!animations.has(button)){
        const anim=window.lottie.loadAnimation({renderer:"canvas",container:el,animationData:window.REMScenes[name],
          rendererSettings:{dpr:Math.min(devicePixelRatio,2)},loop:true,autoplay:false});
        anim.addEventListener("drawnFrame",()=>el.classList.add("drawn"));
        animations.set(button,anim);
      }
      animations.get(button).play();
    }catch{if(active===button)pause()}
  };
  new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)pause()}).observe(rail);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)pause()});
  window.addEventListener("pagehide",pause);
  window.addEventListener("resize",()=>animations.forEach(a=>a.resize()));
  rail.classList.add("is-ready");
}
