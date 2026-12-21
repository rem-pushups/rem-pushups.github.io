// REM's ArcticMotion and CreditBalanceArt, in the app's 1080 × 2268 art coordinates.
// The caller owns the clock and the balance, including the exact frame of each landing.
window.createRemArctic=function(canvas,fjord,digits,before,amount,duration){
  "use strict";
  const W=1080,H=2268,line=1314,interval=duration/(amount||1);
  const {sin,cos,PI,min,max}=Math;
  const ease=x=>{
    const u=min(1,max(0,x));
    return u*u*(3-2*u);
  };
  canvas.width=W/2;
  canvas.height=H/2;
  const c=canvas.getContext("2d",{alpha:false});
  if(!c)return null;
  c.scale(.5,.5);
  c.lineJoin="round";

  // Draw the visible ice once and reflect the same moving pieces in horizontal strips.
  const pieces=document.createElement("canvas");
  pieces.width=W/2;
  pieces.height=line/2;
  const ice=pieces.getContext("2d");
  if(!ice)return null;
  ice.scale(.5,.5);
  let seed=782;
  const noise=Array.from({length:1024},()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296));

  function oval(x,y,rx,ry){
    c.beginPath();
    c.ellipse(x,y,rx,ry,0,0,2*PI);
    c.fill();
  }
  function light(x,y,w,h,color,opacity){
    c.save();
    c.translate(x,y);
    c.scale(w,h);
    const gradient=c.createRadialGradient(0,0,0,0,0,1);
    gradient.addColorStop(0,color);
    gradient.addColorStop(1,color+"00");
    c.fillStyle=gradient;
    c.globalAlpha=opacity;
    c.fillRect(-1,-1,2,2);
    c.restore();
  }

  function landscape(t,dawn){
    c.drawImage(fjord,0,-10,W,H+20);
    const sun=776-92*dawn,radius=20+65*dawn;
    light(525,sun-108,987,768,"#ffcb83",.65*dawn);
    light(525,sun,190+240*dawn,168+205*dawn,"#fff9bf",.74);
    c.fillStyle="#fffee2";
    oval(525,sun,radius,radius);
    light(525,sun+5,282+112*dawn,17,"#ffffe5",.72);
    light(525,line+252,140+162*dawn,621,"#ffe39e",.12+.48*dawn);
    c.fillStyle="#d4fcff";
    for(let i=0;i<168;i++){
      const z=noise[300+i],x=W*noise[470+i]+27*sin(t+i);
      if(z>.52&&(x<298||x>709))continue;
      c.globalAlpha=noise[640+i]*(.21+.16*cos(t*2.5+i));
      oval(x,line+934*z,(12+48*z)*noise[830+i],1+z);
    }
    c.globalAlpha=1;
  }

  function digit(text,i,offset,scale,alpha){
    const n=text.length;
    if(i>=n||alpha<=0)return;
    const step=n===5?184:n===4?231:318;
    const h=(n===5?340:n===4?401:460)*scale;
    const x=W/2+((n-1)*.5-i)*step;
    ice.globalAlpha=alpha;
    ice.drawImage(digits[text[n-1-i]],x-step*.494,line+offset-h,step*.988,h);
  }

  function numbers(ms,steps,age){
    const t=ms*.001;
    const a=String(before+steps);
    const u=steps===amount?0:1-((steps+1)*interval-ms)/(.65*interval);
    const b=u>0?String(before+steps+1):a;
    const sink=ease(u/.72),lift=1-ease((u-.18)/.82);
    const bob=sin(t*1.52)*2;
    const hit=age<380?sin(age*.029)*(1-age/380)*20:0;
    ice.clearRect(0,0,W,line);
    for(let i=0;i<b.length;i++){
      // Only changed places submerge. A carry such as 29 → 30 drops both digits.
      if(a.length===b.length&&a[a.length-1-i]===b[b.length-1-i]){
        const landed=a===b&&(before+steps)%10**i===0;
        digit(a,i,bob+(landed?hit:0),1,1);
      }else{
        if(sink<1)digit(a,i,bob+sink*496,1,1);
        digit(b,i,bob-lift*304,1-.19*lift,ease((u-.18)/.14));
      }
    }
    c.save();
    c.shadowColor="rgba(255,218,113,"+(.9*ease(ms/duration))+")";
    c.shadowOffsetX=-2;
    c.shadowOffsetY=-3;
    c.drawImage(pieces,0,0,W,line);
    c.restore();
    c.save();
    c.translate(0,line+8);
    c.scale(1,-.73);
    for(let j=0;j<96;j++){
      const depth=j/96;
      const dx=sin(j*.36+t*4)*8+sin(j*8.24-t*6)*9+(noise[j]-.5)*(32+16*sin(t*5+j));
      c.globalAlpha=.7*(1-depth)**1.4;
      const y=line-(j+1)*6;
      c.drawImage(pieces,0,y/2,W/2,3,dx*(.7+.7*depth),y-line,W,6.5);
    }
    c.restore();
    c.fillStyle="#defbff";
    for(let i=0;i<88;i++){
      c.globalAlpha=.38+noise[i]*.5;
      oval(noise[i+37]*W,line-11+noise[i+222]*24+2*sin(t*1.7+i),7+noise[140+i]*23,3+noise[i+222]*5);
    }
    c.globalAlpha=1;
    if(sink>0&&sink<1)light(W/2,line,162,39,"#ffffff",sin(sink*PI)*.8);
  }

  function wave(u,index){
    const finale=index===amount;
    const opacity=(1-ease((u-.47)/.53))*(finale?1:min(.77,interval/650));
    const depth=667*u*(1+.35*u)*(finale?1.04:1);
    const radius=1160*u+62*ease(u*7),half=min(552,radius);
    c.save();
    c.beginPath();
    c.rect(-540,0,W,H-line);
    c.clip();
    for(let band=0;band<3;band++){
      const crest=depth*(1-.145*band);
      c.beginPath();
      for(let i=0;i<=120;i++){
        const x=half*(i/60-1);
        const y=crest*(1-(x/radius)**2)+(noise[i+index*13]-.5)*(3+u*19);
        c.lineTo(x,y);
      }
      if(!band){
        c.globalAlpha=.36*opacity;
        c.strokeStyle="#006176";
        c.lineWidth=29+91*u;
        c.stroke();
        c.globalAlpha=.44*opacity;
        c.strokeStyle="#83e0e3";
        c.lineWidth=19+55*u;
        c.stroke();
      }
      c.globalAlpha=.83*opacity*(band ? .62/band : 1);
      c.strokeStyle="#efffff";
      c.lineWidth=band?3.5:4+u*8;
      c.stroke();
    }
    c.fillStyle="#cefdff";
    for(let i=0;i<128;i++){
      const x=half*(noise[200+i]*2-1);
      const y=depth*(1-(x/radius)**2)+(noise[400+i]-.5)*(27+48*u);
      const r=(1+7*noise[i])*(1+1.4*u);
      c.globalAlpha=opacity*(.17+.56*noise[680+i]);
      oval(x,y,r*1.6,r);
    }
    c.restore();
  }

  function spray(u,finale){
    const a=1-ease(u);
    light(0,0,228*a,(35+108*sin(u*PI))*a,"#ffffff",a);
    c.fillStyle="#ddfdff";
    for(let i=0;i<88;i++){
      const x=(noise[155+i]-.5)*1120*u;
      const y=(685*u-(227+464*noise[60+i])*(finale?1.3:1))*u;
      if(y>9)continue;
      const r=1.4+5.4*noise[i+9];
      c.globalAlpha=a*(.53+.44*noise[260+i]);
      oval(x,y,r,r*(1.3+2.6*a));
    }
  }

  return (ms,steps)=>{
    const age=steps?max(0,ms-steps*interval):2000;
    const kick=age<260?(1-age/260)**2*sin(age*.085):0;
    c.save();
    c.translate(0,kick*(steps===amount?11:6));
    landscape(ms*.001,ease(ms/duration));
    numbers(ms,steps,age);
    c.translate(W/2,line);
    for(let i=max(1,steps-4);i<=steps;i++){
      const u=(ms-i*interval)/1430;
      if(u>0&&u<1)wave(u,i);
    }
    if(age<630)spray(age/630,steps===amount);
    c.restore();
    canvas.style.opacity=1-ease((ms-duration-1050)/380);
  };
};
