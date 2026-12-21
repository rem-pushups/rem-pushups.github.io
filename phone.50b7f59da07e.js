// Shared by static HTML previews and the interactive example. All data is illustrative.
const paths = {
  trash:"M3 6h18M9 6V3h6v3M5 6l2 15h10l2-15M10 10v7m4-7v7",back:"M20 12H4m7-7-7 7 7 7", arrow:"M4 12h16m-7-7 7 7-7 7", next:"m9 5 7 7-7 7",
  clock:"M4 13a8 8 0 1 0 16 0 8 8 0 1 0-16 0M12 9v4l3 2M2 6l4-4m12 0 4 4M7 19l-2 3m12-3 2 3",
  apps:"M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h6v6h-6z",plus:"M12 3v18M3 12h18",minus:"M5 12h14",
  coins:"M3 6a9 3.2 0 1 0 18 0 9 3.2 0 1 0-18 0M3 6v12c0 4.5 18 4.5 18 0V6M3 12c0 4.5 18 4.5 18 0",
  lock:"M7 10V7a5 5 0 0 1 10 0v3M6 10h12q2 0 2 2v8q0 2-2 2H6q-2 0-2-2v-8q0-2 2-2",
  flame:"M12 2C14 5 15 7 14 10C16 10 17 8 17 7C20 11 21 13 21 16C21 21 17 23 12 23C7 23 3 20 3 16C3 12 6 9 7 6C8 8 9 9 10 10C12 8 13 5 12 2Z",
  done:"M21 12a9 9 0 1 1-6-8.5M8 11l4 4L22 4",check:"m4 12 5 5L20 6",
  reps:"M1 10v4m3-7v10m3-13v16M7 12h10m0-8v16m3-13v10m3-7v4",
  infinity:"M12 12C0-6-2 30 12 12S25 30 12 12",week:"M5 4h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2V6q0-2 2-2M7 2v4m10-4v4M3 9h18M10 12h5l-4 6",
  bell:"M4 17h16l-2-4V9a6 6 0 0 0-12 0v4ZM10 20q2 3 4 0",x:"m5 5 14 14M19 5 5 19",
  edit:"m4 16-1 5 5-1L21 7q1-1 0-2l-2-2q-1-1-2 0zM14 6l4 4",repeat:"M3 11V9q0-3 3-3h14l-3-3m3 3-3 3M21 13v2q0 3-3 3H4l3 3m-3-3 3-3",
  vibrate:"M7 3h10v18H7zM4 7v10M1 9v6M20 7v10m3-8v6",keyboard:"M2 5h20v14H2zM6 9h.1m4 0h.1m4 0h.1m4 0h.1M6 12h.1m4 0h.1m4 0h.1m4 0h.1M8 15h8",
  globe:"M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20",
  reset:"M3 4v6h6M3 10a9 9 0 1 1 1.7 7.5",play:"M6 3 21 12 6 21Z",down:"m5 9 7 7 7-7",
  android:"M2 18a10 9 0 0 1 20 0ZM5 5l3 5m11-5-3 5M8 14h.2m7.6 0h.2"
};
export const icon = key=>`<svg aria-hidden="true" class="ico-${key}" viewBox="0 0 24 24"><path d="${paths[key]}"/></svg>`;
export const art = (name,cls="",type="webp")=>`<img class="${cls}" src="/assets/product/${name}.${type}" alt="" draggable="false">`;
export const pad = n=>String(n).padStart(2,"0");
export const clock = n=>pad(Math.floor(n/60))+":"+pad(n%60);
export const safe = s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
export const initial = ()=>({
  app:"Instagram",selected:["Instagram","YouTube"],reps:2,credits:0,balance:16,reserve:10,lead:60,
  hour:6,minute:0,goal:10,name:"",repeat:1,days:[],vibrate:true,sound:"Angel’s Feather",
  scene:0,wake:0,grants:{},alarmOn:true,paid:0,seconds:180,completed:0,physical:0
});
export const scenes=["firefly","lighthouse","daybreak"];
export const wakes=["flight","dawn","tap"];
const appIcon = name=>art("preview_"+name.toLowerCase(),"app-icon","png");
export const access = s=>90*(s.reps+s.credits); // Example wallet configuration. Real credit time is server-configured.
export const weekdayKeys = ["mon","tue","wed","thu","fri","sat","sun"];
const repeatKeys=["once","every_day","audit_weekdays","rem_custom_days"];

export function screen(view,s,t,lang,live=false) {
  const fmt=(key,a,b)=>t[key].replace(/%1\$[ds]/g,a).replace(/%2\$[ds]/g,b);
  const plural=(key,n)=> (t[key][new Intl.PluralRules(lang).select(n)]||t[key].other).replace("%1$d",n);
  const btn=(action,label,cls="",aria="",attrs="")=>live
    ? `<button type="button" data-act="${action}" class="${cls}" ${aria?`aria-label="${safe(aria)}"`:""} ${attrs}>${label}</button>`
    : `<span class="${cls}">${label}</span>`;
  const go=(key,text,cls="primary",aria="")=>btn("go-"+key,text,cls,aria);
  const back=key=>go(key,icon("back"),"round",t.back);
  const top=(key,title,end="")=>`<div class="native-top">${back(key)}<strong>${title}</strong>${end}</div>`;
  const bar=stats=>`<div class="native-bar panel">${stats
    ? go("stats",icon("infinity"),view==="stats"?"active":"",t.stats_lifetime)+go("week",icon("week"),view==="week"?"active":"",t.stats_this_week)
    : go("alarms",icon("clock"),view==="alarms"?"active":"",t.alarms)+go(view==="alarms"?"editor":"picker",icon("plus"),"add",view==="alarms"?t.add_alarm:t.hub_add_apps)+go("apps",icon("apps"),view==="apps"?"active":"",t.apps)}</div>`;
  const panel=body=>`<div class="panel">${body}</div>`;
  const opt=(text,action,on)=>btn(action,text+`<i class="mark">${on?icon("check"):""}</i>`,"line","",`aria-pressed="${on}"`);
  const wheel=(key,title,value,max,wrap=false,min=0)=>{
    const slot=delta=>{
      const raw=value+delta;
      const n=wrap?(raw+max+1)%(max+1):raw;
      const label=wrap||key.startsWith("lead")?pad(n):n;
      const compact=n>99999?"long":"";
      if(!delta) return live ? `<input class="slot ${compact}" aria-label="${title}" type="number" inputmode="numeric" min="${min}" max="${max}" value="${label}" data-value="${key}">` : `<b class="slot">${label}</b>`;
      return n<min||n>max?'<span></span>':btn("set-"+key+"-"+n,label,compact,title+" "+label);
    };
    return `<div class="roller" data-wheel="${key}"><b>${title}</b><div>${slot(-1)}${slot(0)}${slot(1)}</div></div>`;
  };
  const stamp=`<bdi dir="ltr">${pad(s.hour)}:${pad(s.minute)}</bdi>`;
  const timer=`<bdi dir="ltr" class="${s.seconds>59999999?"long":s.seconds>59999?"medium":""}" data-timer>${clock(s.seconds)}</bdi>`;
  const days=weekdayKeys.map(k=>t[k]);
  const repeat=s.repeat===3?s.days.map(i=>t.push_day_days[i]).join(" · "):t[repeatKeys[s.repeat]];
  // Sample week begins Sunday. The Saturday preview adds one rep on Friday and Saturday.
  const week=[12,9,14,7,5+s.physical,s.saturday?1:null,s.saturday?1:null];
  const total=week.reduce((a,b)=>a+b,0), streak=s.saturday?7:5;
  const sunday=new Date(Date.UTC(2026,11,20));
  sunday.setUTCDate(sunday.getUTCDate()-sunday.getUTCDay());
  const saturday=new Date(sunday);
  saturday.setUTCDate(sunday.getUTCDate()+6);
  const weekDays=[6,0,1,2,3,4,5];
  const giftImage=art("gift","gift","svg");
  const gift=view==="gift"&&s.saturday&&!s.opened?btn("unwrap",giftImage,"present",t.gift_open):giftImage;
  const giftWeek=`<div class="week-dots">${weekDays.map((i,j)=>`<span>${t.push_day_days[i]}${j===6?gift:`<i>${week[j]?icon("check"):""}</i>`}</span>`).join("")}</div>`;
  const metrics=[["done",t.rem_approved_alarms_done,8+s.completed],["reps",t.rem_reps_metric,79+total],["flame",t.push_day_streak,streak],["flame",t.rem_best_streak,9]];
  function home(){
    const alarms=view==="alarms",running=s.grants[s.app];
    const speech=running?t.locks.replace("{name}",s.app).replace("{span}",timer):t.duty;
    const rows=s.selected.map(name=>{
      const open=s.grants[name];
      const line=open?icon("clock")+fmt("ap_time_left",`<bdi dir="ltr" data-grant="${name}">${clock(open.seconds)}</bdi>`):icon("lock")+t.apps_blocked_label;
      return btn("app-"+name,appIcon(name)+`<span><bdi>${name}</bdi><small>${line}</small></span>`+(open?t.ap_open:icon("next")),"app-row");
    }).join("");
    const head=`<div class="home-head">${art("rem_settings_a") }${go("credits",icon("coins")+s.balance,"wallet",t.rem_credits+" "+s.balance)}</div>`;
    const stats=`<div class="overview">${metrics.slice(0,3).map(([ic,label,n],i)=>go(i===2?"gift":"stats",icon(ic)+`<b>${n}</b>${label}`,"metric")).join("")}</div>`;
    const toggle=btn("toggle-alarm","<i></i>","toggle",t.alarms,`role="switch" aria-checked="${s.alarmOn}"`);
    const summary=s.deleted?go("editor",t.add_alarm,"secondary new-alarm"):`<div class="alarm-overview"><b>${s.alarmOn?t.audit_next:t.alarm_off}</b><div class="alarm-row">${btn("delete",icon("trash"),"",t.alarm_delete_current)}${go("editor",stamp+icon("edit"),"big-time",t.rem_visual_set_alarm)}${toggle}</div><div class="alarm-label">${safe(s.name)}</div>${fmt("rem_home_reps",s.goal)}<br>${repeat}</div>`;
    return head+(alarms?summary+`<div class="panel all-stats">${stats}${go("stats",t.rem_view_full_stats+icon("next"),"stats-link")}</div>`:
      `<div class="dialogue">${speech}</div>${art("rem_overview_phone","pet")}${go("stats",t.rem_view_full_stats,"stats-link")}<div class="app-list">${rows?panel(rows):go("picker",t.apps_empty_headline+" "+t.apps_empty_support,"secondary")}</div>`)+bar(false);
  }

  function body(){
    switch(view){
      case "apps": case "alarms":return home();
      case "picker":return top("apps",t.hub_add_apps)+`<input type="search" data-find placeholder="${t.hub_search}" aria-label="${t.hub_search}">`+
        panel(["Instagram","TikTok","YouTube"].map(n=>opt(appIcon(n)+n,"pick-"+n,s.draft.includes(n))).join(""))+
        `<div hidden data-empty>${t.premium_no_matches}</div>`+btn("save-apps",s.draft.length===1?t.ap_save_one:s.draft.length?fmt("ap_save_count",s.draft.length):t.ap_remove_all,"primary");
      case "block": return `<div class="checkpoint">${art("blocker_"+scenes[s.scene])}</div>`+appIcon(s.app)+`<strong>${fmt("rem_blocked_named_heading",s.app)}</strong><span>${t["blocked_"+s.app.toLowerCase()]}</span>`+go("unlock",t.app_unlock_now);
      case "unlock":{
        const n=access(s), free=Math.min(960,s.balance-s.reserve);
        return top(s.fromBlock?"block":"apps",appIcon(s.app))+`<div class="wheels">${wheel("reps",t.rem_alarm_pushups,s.reps,2147483647)}${wheel("credits",t.rem_credits,s.credits,free)}</div>
          <div class="summary"><div>${t.premium_duration}<bdi>${fmt(n%60?"rem_credit_duration_both":"rem_credit_duration_minutes",Math.floor(n/60),n%60)}</bdi></div>
          <div>${t.app_unlock_remaining}<b>${s.balance-s.credits}</b></div>${s.reserve?fmt("ap_available",free,s.reserve):""}</div>`+
          btn("remind",t.app_unlock_now,"primary","",n?"":"disabled");
      }
      case "reminder":case "custom":{
        const custom=view==="custom",d=access(s);
        const options=[[60,"one"],[120,"two"],[300,"five"],[30,"thirty"]].filter(([v])=>v<=d-30);
        const list=options.map(([v,k])=>opt(t["access_setup_"+k],"lead-"+v,s.lead===v)).join("")+go("custom",t.access_setup_custom+icon("next"),"line")+opt(t.access_setup_none,"lead-0",s.lead===0);
        const minutes=Math.floor(s.lead/60);
        return back(custom?"reminder":"unlock")+`<div class="reminder-body">${icon("bell")}<strong>${custom?t.access_setup_custom_title:t.access_setup_title}</strong>${custom?t.access_setup_custom_hint:t.access_setup_hint}
          ${custom?`<div class="wheels">${wheel("leadM",t.access_setup_minutes,minutes,Math.floor((d-30)/60))}${wheel("leadS",t.access_setup_seconds,s.lead%60,Math.min(59,d-30-minutes*60),false,minutes?0:30)}</div>`:panel(list)}</div>`+
          btn("confirm",s.credits?plural("alarm_confirm",s.credits):t.access_setup_continue,"primary");
      }
      case "exercise":return back(s.origin==="unlock"?"reminder":s.origin==="credits"?"credits":"allocation")+
        `<strong>${t.rem_alarm_pushups}</strong><div class="rep-counter" dir="ltr"><b data-reps>0</b> / ${s.target}</div><div class="companion">${art("rem_pushup_raised","","png")}</div>`+
        btn("finish",s.origin==="unlock"?t.apps_finish_unlock:s.origin==="credits"?t.audit_finish_set:t.done,"primary");
      case "timer":return back("apps")+`<strong>${appIcon(s.app)}<bdi>${s.app}</bdi></strong>`+(s.grants[s.app]?.reps?t["unlocked_"+s.app.toLowerCase()]:"")+panel(timer+t.blocker_remaining_label)+btn("open",fmt("blocker_open_app",s.app),"primary")+go("apps",t.ap_back_rem,"return")+
        (s.grants[s.app]?.lead&&s.seconds>s.grants[s.app].lead?btn("preview",icon("bell")+[" Preview reminder"," הצגת תזכורת"," معاينة التذكير"][["en","he","ar"].indexOf(lang)],"skip-time"):"");
      case "editor":{
        const row=(ic,k,v,to)=>go(to,icon(ic)+`<b>${t[k]}</b><span>${v}</span>`+icon("next"),"line");
        return top("alarms",t.rem_visual_set_alarm,go("keyboard",icon("keyboard"),"",t.audit_enter_time))+
        `<div class="wheels time" dir="ltr">${wheel("hour",t.clock_hour,s.hour,23,true)}<b>:</b>${wheel("minute",t.clock_minute,s.minute,59,true)}</div>`+
        panel(row("edit","alarm_name",safe(s.name)||t.alarm_name_optional,"name")+row("repeat","repeat",repeat,"repeat")+
          `<div class="line">${icon("reps")}<b>${t.rem_alarm_pushups}</b><div class="stepper">${btn("less",icon("minus"),"",t.alarm_target_decrease)}${go("goal",s.goal,"",t.rem_alarm_pushups)}${btn("more",icon("plus"),"",t.alarm_target_increase)}</div></div>`+
          row("bell","alarm_sound",s.sound,"sound")+btn("vibrate",icon("vibrate")+t.vibration+'<i></i>',"line toggle","",`role="switch" aria-checked="${s.vibrate}"`))+
          btn("save-alarm",t.rem_visual_save_alarm,"primary");
      }
      case "keyboard":case "name":case "goal":case "repeat":case "days":case "short":{
        const field=(key,label,value,attrs)=>`<label>${t[label]}<input name="${key}" value="${safe(value)}" ${attrs}></label>`;
        let content;
        if(view==="keyboard") content=field("hours","clock_numeric_hour",pad(s.hour),'type="number" inputmode="numeric" min="0" max="23" required')+field("minutes","clock_numeric_minute",pad(s.minute),'type="number" inputmode="numeric" min="0" max="59" required')+btn("apply",t.audit_set_time,"primary")+go("editor",t.cancel,"secondary");
        if(view==="name") content=field("alarm","alarm_name",s.name,'maxlength="25" autocomplete="off"')+`<div class="suggestions">${t.alarm_name_suggestions.map((v,i)=>btn("name-"+i,v)).join("")}</div>`+btn("apply",t.done,"primary");
        if(view==="goal")content=field("target","rem_alarm_pushups",s.goal,'type="number" inputmode="numeric" required min="1" max="30"')+btn("apply",t.done,"primary")+go("editor",t.cancel,"secondary");
        if(view==="short")content=`<strong>${t.alarm_editor_credit_title}</strong>${t.alarm_credit_required}`+go("editor",t.alarm_credit_understood);
        if(view==="repeat"||view==="days")content=`<div class="sheet-head">${t.repeat}${go("editor",icon("x"),"",t.cancel)}</div>`+
          panel(repeatKeys.map((r,i)=>btn("repeat-"+i,t[r]+(i===3?icon("next"):s.repeat===i?icon("check"):""),"line")).join(""))+
          (view==="days"?`<div class="day-row">${days.map((d,i)=>btn("day-"+i,t.push_day_days[i],"",d,`aria-pressed="${s.chosen.includes(i)}"`)).join("")}</div>${s.chosen.length?s.chosen.map(i=>t.push_day_days[i]).join(" · "):t.weekday_error}`+btn("apply",t.audit_apply_days,"primary","",s.chosen.length?"":"disabled"):"");
        return screen("editor",s,t,lang,false)+`<div class="veil"><div class="sheet" role="group">${content}</div></div>`;
      }
      case "sound":return top("editor",t.alarm_sound)+panel(["Angel’s Feather","Morning Flower","Over the Horizon"].map((n,i)=>opt((i?"":t.rem_visual_default_sound+" · ")+n,"tone-"+i,s.sound===n)).join(""));
      case "saved":return `<strong>${t.creation_saved_title}</strong><div class="dialogue">${t.creation_saved_rem}</div><div class="celebrate">${art("rem_saved_celebration")}${"<i></i>".repeat(18)}</div><span>${icon("flame")}${t.creation_saved_support}</span>`+go("ring",t.done);
      case "ring":return `<div class="flight ${wakes[s.wake]}"><img src="/assets/current/wake_portrait_${wakes[s.wake]}.webp" alt=""></div><strong>${t.wake_time}</strong><span>${safe(s.name)}</span>`+go("allocation",t.open_ringing_alarm);
      case "allocation":return top("ring",stamp)+`<div class="allocation">${fmt("alarm_redeemable",s.goal)}<div class="wheels">${wheel("remaining",t.rem_alarm_pushups,s.goal-s.paid,s.goal)}${wheel("paid",t.rem_credits,s.paid,s.goal)}</div>${btn("dismiss",!s.paid?plural("alarm_start_reps",s.goal):s.paid===s.goal?t.alarm_dismiss_full:plural("alarm_use_start",s.paid),"primary")}${btn("stop",t.rem_emergency_stop,"return")}</div>`;
      case "credits":case "reward":return `<canvas aria-hidden="true"></canvas>${back(s.fromCredits||"apps")}<strong>${t.rem_credits}</strong><div class="balance" aria-label="${t.rem_credits} ${s.balance}" role="img">${String(s.balance).split("").map(n=>`<img alt="" src="/assets/current/arctic_ice_${n}.webp">`).join("")}</div>`+btn("earn",t.rem_start_workout,"primary");
      case "gift":return back(s.fromGift||"alarms")+`<div class="flame-score" dir="ltr"><b>${streak}</b><div class="blue-flame"></div></div>${giftWeek}`+
        (s.opened?`<strong>${t.gift_opened} <bdi dir="ltr">+30</bdi></strong>`:s.saturday?btn("unwrap",t.gift_open,"return"):t.gift_saturday);
      case "streak":return `<div class="blue-flame"></div><b>${streak}</b><strong>${t.push_day_streak}</strong>${t.push_day_workout} · ${fmt("push_day_rep_label",5)}${giftWeek}`+btn("continue",t.push_day_play,"primary");
      case "stats":case "week":{
        const values=week;
        const date=new Intl.DateTimeFormat(lang,{month:"short",day:"numeric",timeZone:"UTC"});
        const body=view==="stats"?metrics.map(([ic,k,n])=>`<div class="line">${icon(ic)}${k}<b data-count="${n}">${n}</b></div>`).join(""):
          `<div class="range">${date.formatRange(sunday,saturday)}</div>
          <div class="total"><b data-count="${total}">${total}</b> ${t.rem_reps_metric}</div>
          <div class="chart">${values.map((v,i)=>`<div><b data-count="${v??""}">${v??"–"}</b><i data-height="${v*79/Math.max(...values)}"></i>${t.push_day_days[weekDays[i]]}</div>`).join("")}</div>`;
        return top(s.fromStats||"apps",t.rem_full_stats)+panel(body)+bar(true);
      }
      default:throw Error("Unknown screen "+view);
    }
  }
  const status=`<div class="system" dir="ltr"><b>9:41</b><svg viewBox="0 0 50 14" aria-hidden="true"><path d="M1 12 12 1v11ZM15 5Q23-1 31 5l-8 8ZM35 3h12v9H35Z" fill="currentColor" stroke="none"/></svg></div>`;
  const warning=s.grants[s.app]?.warned&&["timer","apps"].includes(view)?btn("hide",icon("bell")+fmt("access_reminder_app_title",s.app)+icon("x"),"notice"):"";
  const sheetViews=["keyboard","name","goal","repeat","days","short"];
  return `<div class="display v-${view}">${sheetViews.includes(view)?"":status}${sheetViews.includes(view)?"":'<div class="waterline"></div>'}${body()}${warning}${sheetViews.includes(view)?"":'<i class="gesture"></i>'}</div>`;
}
