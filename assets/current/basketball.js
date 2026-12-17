// REM-Four.html · original basketball renderer from the Android app, locked to Tunnel.
// The website supplies the translated award and controls playback.
window.createRemBasketball = function(headline, localizedPhrase, textDirection) {
"use strict";
const variant=0;
const awardFont = size => '700 '+size+'px Award,system-ui,sans-serif';
function makeCanvas(w,h) {
 const surface = document.createElement('canvas');
 surface.width=w;surface.height=h;
 return surface
}

// @art base
const {sin,cos,PI,max,min,abs,sqrt}=Math;
const sat=t=>max(0,min(1,t)), smooth=t=>sat(t)**2*(3-2*sat(t));
const paths=new Map();
const shape=d=>{
if (typeof d!=='string')return d;
if(!paths.has(d))paths.set(d,new Path2D(d));
return paths.get(d);
};
function grad(g,v) {for(let i=0;i<v.length;i++){let s=v[i];if(typeof s==='string')g.addColorStop(i/(v.length-1),s);else g.addColorStop(s[0],s[1]);}return g}
function brushes(c){
const linear=(x,y,x2,y2,...v)=>grad(c.createLinearGradient(x,y,x2,y2),v);
const radial=(x,y,r,...v)=>grad(c.createRadialGradient(x,y,0,x,y,r),v);
const fill=(d,col)=>{c.fillStyle=col;c.fill(shape(d))};
const line=(d,col,w)=>{c.lineWidth=w;c.strokeStyle=col;c.stroke(shape(d))};
const oval=(x,y,rx,ry,col,a=0)=>{if(rx<=0||ry<=0)return;c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,a,0,2*PI);c.fill()};
const flare=(x,y,rx,ry,...v)=>{c.save();c.translate(x,y);c.scale(rx,ry);oval(0,0,1,1,radial(0,0,1,...v));c.restore()};
return {fill,line,oval,linear,radial,flare};
}
function face(c,o){
const {q,id,gx,gy,joy,duck,shine,blink,tilt,hx,hy,z,mouth,down,wow}=o;
const {linear,radial,fill,line,oval,flare}=brushes(c);
const side=(s,x,y,a=0)=>{c.save();c.translate(x,y);c.scale(s,1);if(a)c.rotate(a)};
c.save();c.translate(hx,hy);c.rotate(tilt);c.scale(z,z);c.translate(-200,-146);
function ear(s){
side(s,200+s*77,111,-.041*sin(7*q+.36*s)+.08*joy+.018*sin(11*q+s*.67)+.076*duck);
const outer='M-56 -38 C-16 -53 14 -114 42 -85 C65 -63 43 16 21 42 L-35 33Z';
fill(outer,linear(13,-88,24,30,'#ffffff','#f6f8ff','#b9cefb'));
fill('M-42 -35 C-12 -52 16 -103 36 -81 C51 -63 37 -4 19 27 L-28 24Z',radial(19,-34,60,'#063294','#1553d0','#3689ff','#8ecbff','#dbf0ff'));
fill('M-41 -33 C-9 -55 12 -90 29 -85 C11 -83 -2 -53 -8 -30 L-32 -12Z',linear(-14,-80,1,-31,'#e9fbff66','#e9fbff00'));
c.restore();
}
function eye(s,closing,smile){
side(s,200+s*43,146);c.scale(.898*(1-.145*s*o.turn),.958);
const stress=o.focus;

flare(2,-2,49,47,'#3540752b','#7285cc17','#678adb00');
c.save();c.translate(0,6*stress);c.rotate(-.46*stress);fill('M-16 -35 C-9 -45 5 -46 24 -32 C9 -40 -6 -38 -16 -35Z',linear(0,-47,0,-33,'#88b1f2','#2055b2'));c.restore();
const op=1-closing;
const mix=(a,b)=>a*op+b*closing;
const ya=-1+9*smile, yb=14-28*smile, yc=13-26*smile, yd=2+6*smile;
const x1=mix(-27,-21), y1=mix(15,ya), x2=mix(27,21), y2=mix(10,yd);
const arch=new Path2D();
arch.moveTo(x1,y1);
arch.bezierCurveTo(mix(-30,-16),mix(-7,(ya+yb)/2),
mix(-22,-9),mix(-25,(ya+2*yb+yc)/4),
mix(-3,-1.5),mix(-25,(ya+3*yb+3*yc+yd)/8));
arch.bezierCurveTo(mix(17,6),mix(-25,(yb+2*yc+yd)/4),
mix(32,14),mix(-11,(yc+yd)/2),x2,y2);
if(op>.008) {
const socket=new Path2D(arch);
socket.bezierCurveTo(mix(18,7),mix(22,yc),mix(-9,-11),mix(25,yb),x1,y1);
fill(socket,radial(-4,7,33,'#ffffff','#fff','#b6bbd4'));
c.save(); c.clip(shape(socket));
const ex=-4-s*(-5.9*gx),ey=1.3+4.9*gy;
oval(ex,ey,19.6,20.2,'#061443');
oval(ex,ey+.5,18.35,18.8,linear(0,-19,0,21,'#030e3c','#062e90','#1066eb','#4dbaff'));
oval(ex-3,ey-3,12.7,15.2,linear(0,-19,0,14,'#11122d','#0c1430','#0b2776'));
if(o.hoop>.01){
 c.save();c.globalAlpha=.92*o.hoop;
 c.translate(ex+1.4*s,ey-2);c.scale(s,1);
 flare(1,0,17,12,'#ffb63245','#ff750900');
 line('M-7 -3 V-10 H10 V-3 H-7M-2 -3 V-6 H5 V-3','#b0f6ffb0',.62);
 oval(1,0,8.3,2.2,'#ffb546');
 oval(1,.6,7.8,1.58,'#132950');
 for(let n=-2;n<=2;n++)line(path(p=>{p.moveTo(1+n*3.4,1);p.lineTo(1+n*2,6)}),'#9ae5ffb8',.63);
 c.restore()
}
oval(ex-6.8*s,ey-9.5,4.92,4.92,'#ffffff');
oval(ex+1.8*s,ey-13.7,1.35,1.35,'#ffffff');
oval(ex+8*s,ey+8.5,2.28,2.28,'#defbff',-.35*s);
c.restore();
c.save(); c.globalAlpha*=op;
line(socket,'#54567a',.52);
c.restore()
}
line(arch,'#1c1b33',3.35+2.25*closing);
c.restore();
}
ear(-1);ear(1);
const head='M200 61 C253 61 284 87 302 125 Q311 145 328 160 C313 197 259 224 200 224 C141 224 87 197 72 160 Q89 145 98 125 C114 89 144 66 184 62 L181 58 L196 61 L194 57 L206 61Z';
fill(head,linear(193,61,200,225,'#ffffff',[.28,'#f6f8ff'],[.52,'#edf0fd'],[.74,'#dce2f5'],'#acb7d8'));
c.save(); c.clip(shape(head));
c.save();
let lit=alt?'#fff1ae':'#a2fbff';
let highlight=linear(76,133,325,160,lit+'c4', [.15,lit+'00'],[.84,'#fffad100'],'#ffe2afcd');
line(head,highlight,12);c.restore();
flare(200,123,129,109,'#ffffffb0','#ffffff60','#ebf4ff00');
flare(200,166,78,42,'#ffffffce','#ffffff00');
for(const s of [-1,1]){
side(s,200+s*107,162);
fill('M-27 9 Q-20 -11 -9 -23 L8 -22 L30 0 L16 36 Z',linear(-9,-28,6,26,'#a9cbff00','#d6e7ff89','#b3c7eead'));
flare(0,2,24,24,'#0d50cac9','#3682fba8','#4883fc00');
c.save();c.globalAlpha*=.56+.45*joy;
flare(-42,8,24,12,'#ff788b','#ff94a1ba','#ffada300');oval(-43,6,3.2,1.5,'#fffefa');c.restore();
c.restore();
}
c.save();c.globalAlpha*=shine;flare(200,230,120,93,'#ffdb6d','#ffe69976','#ffe68b00');c.restore();
c.restore();
line('M78 155 Q89 145 98 125 Q125 65 184 62','#ffffff8c',1.7);
c.save();c.translate(gx*7+o.turn*24,gy*5);c.scale(1-.083*abs(o.turn),1);c.translate(16.6*abs(o.turn),0);
const closing=max(blink,joy);
eye(-1,closing,joy);
eye(1,closing,joy);
if(o.surprise>.03){c.save();c.translate(200,189);oval(0,0,7+5*o.surprise,4+11*o.surprise,radial(-1,7,15,'#df6275','#3d1831','#1e1931'));c.restore()}
else if(o.focus>.45){
 c.save(); c.translate(200,186);
 let d=path(p=>{p.moveTo(-10,-1);p.quadraticCurveTo(0,-6*o.focus+4,10,0)});
 line(d,'#263048',2.8);c.restore()
}else{
c.save();c.translate(200,180);c.scale(.93+.09*mouth,.23+.88*mouth);
const lips='M-19 0 Q0 6 19 0 C15 33 -15 33 -19 0Z';
fill(lips,'#342039');line(lips,'#292034',1.6);c.clip(shape(lips));
oval(0,25,16,12,'#fa7281');oval(2,26,15,10,'#ff9499');
c.restore();
}
fill('M190 164 Q200 161 210 164 C214 166 205 174 200 174 C195 174 186 166 190 164Z',linear(200,163,200,174,'#44465e','#181625','#0f0e21'));
oval(197,165,4.1,1.1,'#ffffff47',-.15);
c.restore();
c.translate(200,146);accessory(c,o);
c.restore();
}
function gleam(c,x,y,r,a=0) {
if(r<.04)return;
const {flare,fill}=brushes(c);
c.save();c.translate(x,y);c.rotate(a);c.scale(r,r);
flare(0,0,2.6,2.6,'#fffccdce','#ffe33150','#ffec4700');
fill('M0 -1 Q.06 -.09 .86 0 Q.07 .1 0 1 Q-.07 .1 -.86 0 Q-.06 -.09 0 -1','#fff');c.restore()
}
function paw(c,a,s){
const {linear,radial,fill,line,oval,flare}=brushes(c);
c.save();c.translate(a.x,a.y);c.rotate(a.angle||0);c.scale(s*(a.sz||1),a.sz||1);
const pad=a.pad||0;
const skin='M-22 -3 C-22 -17 -14 -23 0 -23 Q21 -23 23 0 C24 13 17 20 12 19 C7 26 -7 25 -12 19 Q-24 16 -22 -3';
line(skin,'#7188b0',1.02);fill(skin,radial(-8,8,34,'#ffffff','#eff4ff','#cdd6f0','#a5b7d6'));
c.save();c.globalAlpha*=1-pad;
line('M-11 18 Q-14 11 -10 6 M12 18 Q15 10 12 6','#a2aecc',1.25);
c.restore();
if(pad){
c.save();c.globalAlpha*=pad;
for(let i=-1;i<=1;i++)oval(i*13,-11+5*i*i,10.6,13.2,radial(2,-13,30,'#fff','#edf3ff','#d6e0f7'),.38*i);
fill('M-13 10 C-13 6 -6 -3 0 -3 C6 -3 13 5 13 10 C13 20 4 15 0 15 C-4 15 -13 20 -13 10',linear(0,-2,0,17,'#ffabb5','#fa6977','#ea5365'));
oval(-5,4,2.3,1.2,'#ffe4da',-.84);
for(let i=-1;i<=1;i++){
let x=i*12,y=-14+5*i*i;oval(x,y,4.8,5.9,linear(x,y-6,x,y+6,'#ffb7b1','#fb818b','#ec6874'),i*.4);
oval(x-1.75,y-2,1.35,.8,'#ffe2d9',-.56)
}
c.restore()
}
c.restore()
}
const tau=2*PI;
function seed(n){return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)}
function rect(c,x,y,w,h,r,color){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function star(c,x,y,r,a=0,f=null){
 c.save();c.translate(x,y);c.rotate(a);c.scale(r/50,r/50);
 const {fill,line,linear,radial}=brushes(c);
 const d='M-6 -45 Q0 -57 6 -45 L17 -23 Q18 -21 22 -20 L46 -16 Q57 -14 48 -5 L30 12 Q28 14 29 18 L33 42 Q35 53 24 47 L3 36 Q0 34 -3 36 L-25 47 Q-35 52 -33 41 L-29 17 Q-28 14 -30 12 L-48 -5 Q-57 -14 -46 -16 L-21 -20 Q-17 -21 -16 -24Z';
 if(f)fill(d,f);
 else{
 c.save();c.translate(0,5);fill(d,linear(0,0,0,50,'#f48e17','#ff9a00','#bb4510'));c.restore();
 fill(d,linear(0,-50,0,50,'#fffde9','#fff6a1','#ffba0e','#ffdc55'));
 c.scale(.87,.87);fill(d,linear(0,-50,0,50,'#ffffbd','#ffdf43','#ffb009','#ff8900'));
 fill(d,radial(-10,-32,65,'#fffad8','#ffed6555','#ffed6600'));
 line('M-32 -12 L-18 -14 Q-13 -15 -11 -21 L-5 -34','#fffde6',4.2);
 }
 c.restore()
}


// @art rig
const mix=(a,b,x)=>a+(b-a)*x, frac=x=>x-Math.floor(x), ramp=(x,a,b)=>smooth((x-a)/(b-a)), peak=(t,x,w)=>smooth(1-abs(t-x)/w);
function coords(c,x=0,y=0,a=0,z=1,zy=z){c.save();c.translate(x,y);c.rotate(a);c.scale(z,zy)}
function path(fn){let d=new Path2D;fn(d);return d}
function point(x,y,a,z,u,v){return [x+z*(u*cos(a)-v*sin(a)),y+z*(v*cos(a)+u*sin(a))]}
function bez(p,a,b,c,d){return (1-p)**3*a+3*(1-p)**2*p*b+3*(1-p)*p**2*c+p**3*d}
function curve(t,keys){
 let i=1;while(i<keys.length-1&&t>keys[i][0])i++;
 let b=keys[i-1],d=keys[i],a=keys[i-2]||b,e=keys[i+1]||d,l=d[0]-b[0],k=sat((t-b[0])/l);
 return b.slice(1).map((v,j)=>{let u=j+1;return bez(k,v,v+l*(d[u]-a[u])/(3*(d[0]-a[0])),d[u]-l*(e[u]-v)/(3*(e[0]-b[0])),d[u])})
}
function expression(t,opt){
 const q=t*tau/10;
 return Object.assign({q,t,gx:0,gy:0,hx:0,hy:0,tilt:0,joy:0,blink:max(peak(t,.86,.147),peak(t,2.71,.14),peak(t,5.72,.138),peak(t,8.71,.128)),duck:0,shine:.19,mouth:.71+.09*sin(q*7),z:1.54},opt)
}
function tailRem(c,x,y,a,scale,side){
 const {fill,line,linear,radial}=brushes(c);
 coords(c,x,y,a,-scale*side,scale);
 const d='M11 44 C-146 97 -250 -8 -209 -153 C-195 -204 -161 -212 -127 -191 Q-92 -168 -112 -114 Q-137 -43 -8 -36Z';
 fill(d,linear(-129,-178,-98,60,'#ffffff','#f6faff','#b8d8fa','#7699ce'));
 c.clip(shape(d));fill('M-228 -168 Q-155 -159 -73 -111 L-88 -39 Q-146 -106 -225 -102Z M-222 -27 Q-143 -78 -71 -60 L-33 -16 Q-118 -3 -127 66Z',linear(-187,-133,-120,61,'#4fbdff','#2279ff','#1047c6'));
 fill(d,radial(-31,-44,164,'#0f2966da','#2041ab00'));
 line('M13 39 C-146 91 -245 -8 -203 -153 Q-184 -205 -144 -193','#ffffff61',5);c.restore()
}
function arm(c,S,E,H,w=57){
 const {line,linear}=brushes(c);
 let [x,y]=S,[u,v]=H,[m,n]=E;
 let d=path(p=>{p.moveTo(x,y);p.quadraticCurveTo(m,n,u,v)});
 line(d,'#8296bc',w+3);
 line(d,linear(x,y,u,v,'#a3b8e2','#e1eaff','#fbfdff','#d0dffa'),w);
 let z=Math.hypot(x-u,y-v)||1;
 coords(c,5*(y-v)/z,-5*(x-u)/z);
 line(d,linear(x,y,u,v,'#f1fdff12','#f7ffff9a','#eff7ff41'),w*.52);c.restore()
}
function hand(c,H,side,ang,pad=0,z=1.7){
 paw(c,{x:H[0],y:H[1],sz:z,angle:ang,pad},side)
}
function burst(c,p,x,y,R,col='#ffdd41',n=46){
 if(p<=0||p>=1)return;
 let r=seed(9735),{line,oval,flare}=brushes(c);
 c.save();c.globalAlpha=.49*(1-smooth(p*2.4))*smooth(p*12);flare(x,y,R,R,'#fffff8',col+'b2',col+'00');
 for(let j=0;j<n;j++){
  let a=tau*(j+r())/n,v=.51+r()*.71,s=R*v*(1-(1-p)**3),u=cos(a),w=sin(a),X=x+s*u,Y=y+s*w+183*p*p,k=(1-smooth((p-.42)*1.74))*smooth(p*8),f=r();
  c.globalAlpha=k;
  if(j%4===0)star(c,X,Y,k*(6+13*f),a+4*p);
  else if(j%3===0)gleam(c,X,Y,k*(6+11*f));
  else{let l=15+45*(1-p);line(path(d=>{d.moveTo(X,Y);d.lineTo(X-l*u,Y-l*w)}),f<.5?col:'#ffffdd',2+3*f)}
 }
 c.restore()
}

// @art world
const B=true,sec=12,shoot=5.34,zero=5.53,swish=7.62,win=7.78,alt=variant===1,cut=7.9;
const color=!alt?'#25ffea':'#ffbf34',second=!alt?'#ffce59':'#ff5327';
function camera(t){
 let track;
 if(t<cut){
  track=alt?[
  [0,-.18,.3,.06,36,2.38,.93,-.31,779],
  [.72,-.86,.57,.75,22.15,2.86,.706,-.13,732],
  [1.21,-1.2,.86,1.3,14.7,3.01,.464,.11,750],
  [1.74,-.30,.84,0,9.77,2.14,.392,.19,756],
  [2.12,-1.71,.95,-.1,6.53,1.48,.228,.13,737],
  [2.50,-1.82,1.04,-.15,4.83,.73,-.045,-.079,805],
  [3.03,-.99,1.29,-.05,3.82,.16,-.152,-.05,958],
  [3.76,.08,1.26,.04,3.72,-.41,-.036,.064,987],
  [4.36,1,1.12,.15,4.32,-.65,.14,.095,920],
  [4.77,1.27,1.1,.1,4.37,-.37,.041,.039,963],
  [5.11,1.41,1.34,.026,4.64,-.23,-.125,-.015,974],
  [5.34,1.47,1.61,.06,4.7,-.12,-.145,-.031,944],
  [5.58,1.92,2.14,.16,4.56,.14,-.19,.037,916],
  [5.92,2.94,3.29,.09,3.75,.31,-.36,.113,889],
  [6.32,3.53,4.18,-.078,2.53,.46,-.51,.144,867],
  [6.69,3.96,4.23,.035,1.64,.665,-.53,.063,841],
  [7.03,4.63,3.77,.06,2.19,.91,-.34,-.063,888],
  [7.37,5.34,3.26,.047,2.43,.95,-.334,-.106,878],
  [7.62,5.43,3.096,.0,2.39,.91,-.399,-.104,881],
  [7.92,5.52,2.76,0,2.355,.867,-.336,-.076,906],
  [8.3,5.6,2.5,0,2.16,.812,-.26,-.036,922]
 ]:[
  [0,-3.77,1.6,.84,20.38,1.55,-.038,-.11,657],
  [.61,-3.64,1.35,-.33,16.32,1.599,.067,.025,674],
  [1.16,-2.08,1.36,-.65,12.36,1.61,.155,.129,699],
  [1.51,-1.85,1.27,-.48,10.19,1.557,.24,.142,717],
  [1.9,-.82,1.35,-.17,8.17,1.19,.426,-.03,734],
  [2.24,-1.06,.84,.15,5.76,.635,.183,-.16,803],
  [2.54,-1.76,1.04,.21,4.32,.12,-.118,-.099,843],
  [3.03,-1.24,1.24,.12,3.67,-.51,-.16,.036,954],
  [3.7,-.17,1.26,0,3.92,-.65,.042,.086,984],
  [4.23,.78,1.17,-.119,3.83,-.21,.116,.017,944],
  [4.67,1.23,1.1,-.025,3.86,.06,.105,-.043,956],
  [4.95,1.36,1.056,-.05,3.78,.11,.034,-.046,957],
  [5.34,1.43,1.63,-.064,4.17,.22,-.031,-.031,941],
  [5.58,1.89,2.12,.01,4.26,.49,-.03,-.044,889],
  [5.91,3.2,3.33,.03,3.94,.94,-.017,-.126,921],
  [6.34,3.77,4.11,.03,2.295,1.34,.052,-.053,911],
  [6.52,3.88,4.184,.024,1.714,1.71,.134,.035,892],
  [6.84,4.39,4.17,-.024,2.18,2.098,.421,.14,858],
  [7.26,5.26,3.32,-.023,2.83,1.782,1.061,.039,931],
  [7.54,5.42,3.132,-.012,2.55,1.627,1.19,-.027,941],
  [7.71,5.43,3.064,-.022,2.42,1.59,1.191,-.031,948],
  [7.95,5.44,2.983,-.043,2.52,1.548,1.16,-.021,968],
  [8.37,5.45,2.76,-.054,2.95,1.46,1.13,-.008,986]
  ];
 }else{
  track=alt?[
  [7.90,1.29,1.19,0,3.32,-.93,-.063,.075,959],
  [8.29,1.29,1.14,0,3.52,-.669,-.102,.046,946],
  [8.6,1.29,1.36,0,4.18,-.189,-.123,-.017,943],
  [9,1.29,1.56,0,4.48,.203,-.036,-.049,950],
  [9.56,1.29,1.10,0,4.18,.532,.041,-.029,937],
  [10.28,1.29,1.19,0,3.96,.72,.096,.024,964],
  [11.34,1.29,1.19,0,3.58,.52,.07,0,972],
  [12.01,1.29,1.19,0,3.73,.52,.07,0,972]
  ]:[
  [7.90,1.29,1.19,0,3.50,.49,.096,-.038,982],
  [8.35,1.29,1.07,0,3.69,.33,.043,-.057,951],
  [8.79,1.29,1.43,0,4.2,-.09,-.048,.006,959],
  [9.06,1.29,1.50,0,4.34,-.29,-.063,.042,957],
  [9.55,1.29,1.09,0,4.19,-.557,-.036,.06,984],
  [10.29,1.29,1.17,0,3.94,-.595,.041,.018,979],
  [11.31,1.29,1.19,0,3.69,-.32,.052,0,960],
  [12.01,1.29,1.19,0,3.88,-.32,.052,0,960]
  ];
 }
 let [x,y,z,d,a,b,r,F]=curve(min(t,alt?11.34:11.31),track),C=cos(a),S=sin(a),H=cos(b),K=sin(b);
 let eye=[x-S*H*d,y+K*d,z-C*H*d];
 function raw(X,Y,Z){
  X-=x;Y-=y;Z-=z;
  let w=S*X+C*Z;
  return [C*X-S*Z,H*Y+K*w,d+H*w-K*Y]
 }
 function P(X,Y,Z){
  let [u,v,D]=raw(X,Y,Z),sc=F/max(.06,D);
  return [u*sc,-v*sc,sc,D]
 }
 return {x,y,z,d,a,b,r,F,C,S,H,K,eye,P,raw,t,hor:-F*K/H}
}
function fieldTools(c,m){
 const {P,raw,F}=m,{linear,line,fill,oval,flare,radial}=brushes(c);
 function polygon(pts){
  let out=new Path2D,h=pts.map(v=>raw(...v)),p=h[h.length-1],ok=false;
  function pt(v){let x=v[0]*F/v[2],y=-v[1]*F/v[2];if(ok)out.lineTo(x,y);else out.moveTo(x,y);ok=true}
  for(let a of h){
   if((p[2]>.47)!==(a[2]>.47)){let u=(.47-p[2])/(a[2]-p[2]);pt([mix(p[0],a[0],u),mix(p[1],a[1],u),.47])}
   if(a[2]>.47)pt(a);p=a
  }
  out.closePath();return out
 }
 function panel(color,...pts){let v=polygon(pts);fill(v,color)}
 function patch(col,x,z,w,h,y=0){panel(col,[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h])}
 function rod(A,D,col,w=.04){
  let a=raw(...A),b=raw(...D);
  if(a[2]<.25&&b[2]<.25)return;
  if(a[2]<.25||b[2]<.25){let u=(.25-a[2])/(b[2]-a[2]),k=[mix(a[0],b[0],u),mix(a[1],b[1],u),.25];if(a[2]<.25)a=k;else b=k}
  let x=a[0]*F/a[2],y=-a[1]*F/a[2],X=b[0]*F/b[2],Y=-b[1]*F/b[2];
  if((x>700&&X>700)||(x< -700&&X< -700)||(y< -932&&Y< -932)||(y>932&&Y>932))return;
  line(path(p=>{p.moveTo(x,y);p.lineTo(X,Y)}),col,max(.4,w*F*2/(a[2]+b[2])))
 }
 function circle(x,z,r,col,w=.042,st=0,ed=tau){
  let n=68,pts=[];
  for(let j=0;j<=n;j++){let a=st+(ed-st)*j/n;pts.push([x+(r+w/2)*cos(a),0,z+(r+w/2)*sin(a)])}
  for(let j=n;j>=0;j--){let a=st+(ed-st)*j/n;pts.push([x+(r-w/2)*cos(a),0,z+(r-w/2)*sin(a)])}
  fill(polygon(pts),col)
 }
 return {patch,rod,panel,polygon,circle}
}
function shade(c,m,x,z,w,h,col){
 const {polygon}=fieldTools(c,m),p=m.P(x,.004,z);
 if(p[3]<.44)return;
 let pts=[];for(let j=0;j<32;j++)pts.push([x+w*cos(j*tau/32),0,z+h*sin(j*tau/32)]);
 const {fill,radial}=brushes(c);fill(polygon(pts),col)
}
function ball(c,x,y,R,a,gold=0){
 if(R<.1)return;
 let {linear,oval,radial,fill,line,flare}=brushes(c);
 if(!ball.tile){
  let a=makeCanvas(600,600),g=a.getContext('2d'),r=seed(685),p=brushes(g);
  for(let i=-36;i<=36;i++)for(let j=-36;j<=36;j++){
   let dx=8*i+4*(j%2),dy=j*8,D=Math.hypot(dx,dy)/290;
   if(D>1)continue;
   let x=300+dx,y=300+dy;
   p.oval(x,y,3,3,'#4e160b66');p.oval(x-.66,y-1.26,2.3,1.75,'#ffdfa855')
  }
  ball.tile=a
 }
 coords(c,x,y,0,R/100);
 oval(0,0,101,101,'#812112');oval(0,0,100,100,radial(-37,-46,149,'#ffcb68','#ff942b','#fc5917','#bd340a','#78100a'));
 c.save();c.beginPath();c.arc(0,0,100,0,tau);c.clip();c.rotate(a*.74);
 c.drawImage(ball.tile,-104,-104,208,208);
 for(let j=0;j<4;j++){
  let k=sin(a+j*PI*.5),v=cos(a+j*PI*.5);if(v<0)continue;
  let d=path(p=>{for(let i=0;i<=42;i++){let u=i*PI/42;p.lineTo(101*k*sin(u),101*cos(u))}});
  line(d,'#ffa44b',8*v+.38);line(d,'#361d1e',5.64*v+.34)
 }
 for(let h of [-1,1]){
  coords(c,0,0,0,1,h);
  let d='M-108 18 C-49 -9 -55 72 0 72 C56 72 48 -10 108 18';
  line(d,'#ffae52',7);line(d,'#341d23',4.8);c.restore()
 }
 line('M-113 0 Q-6 4 112 0','#331b1c',5.1);c.restore();
 oval(0,0,100,100,radial(-24,-33,145,'#fff47817','#ff912800',[.86,'#38152255'],!alt?'#76faffce':'#ffe27ea1'));
 line('M-93 -30 Q-65 -98 -9 -97','#ffdf9987',2.8);flare(-49,-62,38,25,'#fffdd589','#ffffff00');
 c.restore()
}

// @art player
function accessory(c,o){
 let {linear,radial,oval,fill,line,flare}=brushes(c);
 const V=(a,b,...s)=>linear(0,a,0,b,...s);
 if(B){
  let d='M-103 -26 Q-87 -53 -76 -59 Q3 -92 75 -62 Q92 -55 103 -27 L102 -10 Q10 -72 -98 -11Z';
  line(d,alt?'#7f3113':'#013361',3.2);fill(d,V(-75,-21,...(!alt?['#57ffff','#00cfc7','#007a98','#043a68']:['#ffb340','#ff4922','#d91b12','#962111'])));
  line('M-92 -36 Q0 -98 92 -36','#fff3bb',4.3);line('M-96 -25 Q0 -86 95 -25','#ffb01c',3.1);
  c.translate(23*o.turn,0);oval(0,-61,15,15,'#fff2a0');oval(0,-61,13,13,'#10305a');
  star(c,0,-61,10,.01);gleam(c,-8,-71,4+sin(7*o.q)*3)
 }else{
  for(let h of [-1,1]){
   coords(c,h*73,17,.15*h,h,1);
   for(let i=0;i<3;i++)rect(c,5,3*i-3,17,3.1,.8,['#0688e4','#ffffff','#0ec5b0'][i]);
   c.restore()
  }
  coords(c,85,-71,-.21);
  let d='M-23 -4 Q-28 -10 -22 -12 L16 -14 Q27 -13 25 -6 L23 0 Q22 6 13 5 L-18 4 Q-23 3 -23 -4Z';
  line(d,'#052467',3.2);fill(d,V(-14,5,'#6bffff','#0fbeeb','#0b69c7'));
  for(let i=-1;i<=1;i++)star(c,i*14,-5,5.5,.05);
  c.restore()
 }
}
function sneaker(c,side,z,ang){
 const {linear,radial,fill,line,oval}=brushes(c);
 const V=(a,b,...p)=>linear(0,a,0,b,...p);
 coords(c,0,0,ang,z*side,z);
 let d='M-38 19 Q-48 15 -42 -16 L-40 -48 Q-20 -60 22 -51 L31 -37 Q67 -31 70 -6 Q78 17 65 20 Q18 33 -38 19Z';
 line(d,'#132346',4);
 let p=!alt?['#dbffff','#0cf1df','#008dbe','#004b7b']:B?['#ffdc44','#ff7627','#e81c0c','#9d1614']:['#dbff61','#b1fa07','#00d5a5','#0086ac'];
 fill(d,V(-55,16,...p));
 fill('M-44 1 Q-21 -3 -12 3 Q30 13 71 -3 Q79 19 63 20 Q2 34 -41 19Z',V(0,24,'#f4ffff','#c3e1ef','#588fc1'));
 fill('M-41 -37 L-7 -37 L-12 -2 L-40 -7Z',V(-37,-5,'#2b5db2','#042359'));
 line('M0 -3 Q4 -19 37 -25 M16 -4 L42 -20','#fffef3',4.3);
 for(let k=0;k<3;k++){coords(c,13+k*11,-42+k*4);line('M-4 3 L4 -4','#fffceb',5);c.restore()}
 star(c,-26,-20,10,.1);c.restore()
}

const hits=[-.52,.21,.94,1.67,2.40,3.13,3.81,4.28,4.86];
function bounceAt(t){
 let i=1;while(t>hits[i]&&i<hits.length-1)i++;
 let u=sat((t-hits[i-1])/(hits[i]-hits[i-1]));
 return {i,u,h:4*u*(1-u),impact:peak(u,0,.15)+peak(u,1,.15)}
}
function limb(S,H,h,depth){
 // Two-bone solution. Project the elbow pole onto the plane normal to the shoulder-wrist axis.
 let dx=H[0]-S[0],dy=H[1]-S[1],dz=depth,L=Math.hypot(dx,dy,dz),A=83,B=91;
 if(L>A+B-.3){let p=(A+B-.3)/L;dx*=p;dy*=p;dz*=p;L=A+B-.3}
 let U=[dx/L,dy/L,dz/L],along=(L*L+A*A-B*B)/(2*L),bend=sqrt(max(0,A*A-along*along));
 let v=[h*.82,1.33,-.45],dot=v.reduce((s,x,j)=>s+U[j]*x,0),q=v.map((x,i)=>x-dot*U[i]),m=Math.hypot(...q);
 let E=U.map((x,i)=>(S[i]||0)+along*x+bend*q[i]/m),P=[S[0]+dx,S[1]+dy,dz];
 return {S:[...S,0],E,P,H:[P[0],P[1],...H.slice(2)],h}
}
function takeoff(t,a,b,h){
 let u=sat((t-a)/(b-a));return 4*u*(1-u)*h
}
function player(t){
 let q=t*tau/12,sc=1/238,{u,i,h,impact}=bounceAt(t);
 let run=1-ramp(t,4.2,4.69),phase=(t-.08)*(alt?2.89:2.79)*PI,step=sin(phase)*run;
 let gather=ramp(t,4.28,4.61),plant=peak(t,4.88,.32),lift=ramp(t,4.92,5.335),follow=lift-ramp(t,5.79,6.36);
 let cheer=ramp(t,8.11,8.69),ret=ramp(t,7.83,8.24),punch=peak(t,10.34,.63);
 let launch=takeoff(t,5.035,5.94,.65),hop=takeoff(t,8.48,9.48,alt?.51:.45),J=hop/.51;
 let x=curve(t,[[0,-5.18],[2.39,-2.01],[3.44,-.57],[4.32,.69],[4.63,1.02],[4.95,1.03],[5.92,1.29],[6.5,1.29],[9,1.29],[12,1.29]])[0];
 let z=(alt?-.32:.25)*sin(.86*t+.1)*run;
 let y=launch+hop+.022*step*step;
 let down=38*plant+23*peak(t,5.99,.135)+32*peak(t,8.42,.206)+36*peak(t,9.53,.21)+11*peak(t,10.08,.16);
 let lean=-.048*step+.092*plant-.05*follow+(alt?-.084:.061)*J+.045*punch;
 let gaze=(ramp(t,2.02,3.85)-ramp(t,7.8,8.23)),foc=ramp(t,2.72,3.91)-ramp(t,7.73,7.94);
 let joy=peak(t,8.985,.477)+.7*peak(t,10.33,.25)*(alt?0:1);
 let turn=.22*run+.46*gaze+.093*step+.22*J*(alt?-1:1)+.09*punch;
 let look=expression(t,{q:z+t*.55,z:1.49,turn,hoop:alt?ramp(t,4.42,4.69)-ramp(t,5.02,5.24):0,focus:foc,surprise:peak(t,8.075,.271),hx:10*step+8*turn-10*follow+4*J,
 hy:-368+4*sin(6.5*t)+down-7*J-5*follow,tilt:.065*step+.046*plant-.079*follow+(alt?1:-1)*(.096*J+.116*peak(t,10.8,.66))-.04*cheer,
 gx:.15+.58*gaze+.15*step-.14*cheer,gy:.46*run-.85*gaze-.21*follow-.15*J,shine:.08+.45*J+.22*cheer,
 blink:max(peak(t,1.63,.118),peak(t,3.63,.105),peak(t,11.56,.113)),joy,mouth:.48-.45*foc+.36*cheer+.11*J+.044*sin(t*4.31),duck:.46*plant-.28*J});
 let ballR=66,ax=alt?192:187;
 let bx=mix(ax+6*sin(t*5.2),68,ramp(t,4.305,4.61)),by=mix(-ballR-128*h+238*y,-177+down*.85,gather);
 let l1=ramp(t,4.98,5.23),l2=ramp(t,5.06,shoot+.033);
 bx+=127*l1+21*l2;by-=109*l1+169*l2;
 let spin=2.77*min(t,4.44)+.42*gather+.43*lift;
 let legs=[],bones=[],feet=[],hands=[],pose=ramp(t,9.16,9.92),relax=ramp(t,10.42,11.26);
 for(let hnd of [-1,1]){
  let f=hnd,j=f===1?1:0;
  let S=[f*(78-8*gaze)+turn*11+19*follow,-210+down*.79-28*follow-25*cheer-6*punch];
  let X,Y,W,angle=.17*f,pad=0;
  let loosen=ramp(t,5.51,6.44);
  if(f===1){
   let xx=bx+6,yy=-191-97*h;
   let sweep=ramp(t,4.33,4.59);
   if(t>=4.28&&t<=4.61){xx=bx+86*sin(PI*sweep/2);yy=by-92*cos(PI*sweep/2)+23*sweep-33*peak(t,4.28,.082)}

   X=mix(xx,150,ramp(t,4.56,4.61));Y=mix(yy,-153+down*.79,ramp(t,4.56,4.61));
   let grab=ramp(t,4.87,5.13);
   X=mix(X,bx+80*cos(grab*1.775),ramp(t,4.87,5.01));Y=mix(Y,by+24+70*sin(grab*1.571),ramp(t,4.87,5.01));
   W=37+9*gather;
   let flick=ramp(t,5.335,5.5);
   X+=flick*15;Y+=flick*15;angle+=-.63*lift+flick*1.82;
   pad=.1*grab;
   X=mix(X,146,loosen);Y=mix(Y,-135,loosen)
  }else{
   X=mix(-167+17*step,-13,gather);Y=mix(-165+38*step,-164+.77*down,gather);
   let assist=ramp(t,4.97,5.115),open=ramp(t,5.105,5.37);
   X+=assist*68-174*open;Y+=-69*assist-9*open;
   W=50+gather*37-28*open;
   X=mix(X,-136,loosen);Y=mix(Y,-146,loosen);angle-=.35*open;pad=.68*open
  }
  let surprise=peak(t,8.18,.39);
  X-=f*54*surprise;Y-=56*surprise;
  let wave=sin(t*7.9+f*.57)*peak(t,10.26,.79);
  let tx=f*(210-10*J+9*wave),ty=-317-27*J+14*wave;
  if(alt){tx-=f*(80*pose-8*relax);ty+=pose*135-148*punch*(j?1:.18)-relax*56;tx+=f*58*punch*(j?1:.44);}
  else{ty+=57*pose-44*relax-(f>0?38:6)*punch;tx-=f*(12*pose+9*J+11*punch)}
  X=mix(X,tx,cheer);Y=mix(Y,ty+down*.7,cheer);
  angle=mix(angle,f*(.14+.48*J+.34*wave+.13*relax),cheer);
  pad=mix(pad,alt?1-pose*.89+.51*relax:1,cheer);
  let pair=limb(S,[X,Y,angle,pad],f,mix(W,24+pose*14,cheer));bones.push(pair);hands.push(pair.H);
  let stride=cos(phase)*f,up=max(0,f*step),ground=max(0,-f*step);
  let fx=f*(67+12*plant+42*J+13*cheer)-stride*45*run+11*launch*f;
  let fy=-26-50*up+5*ground*ground-J*(j?43:11)-launch*(j?3:69);
  let fa=f*(.051+.38*up+.25*J)+launch*.33;
  feet.push([fx,fy,fa])
 }
 return {t,q,x,y,z,sc,look,bones,feet,hands,ball:[bx,by,ballR,spin],lean,down,launch,cheer,turn,gaze,step,J,plant,punch}
}
function drawBone(c,o,b){
 const {linear,oval,line,fill}=brushes(c);
 let {S,E,P,h}=b;
 let v=path(g=>{g.moveTo(S[0],S[1]);g.lineTo(.24*S[0]+.76*E[0],.24*S[1]+.76*E[1]);g.quadraticCurveTo(E[0],E[1],.76*E[0]+.24*P[0],.76*E[1]+.24*P[1]);g.lineTo(P[0],P[1])});
 let dx=P[0]-E[0],dy=P[1]-E[1];
 line(v,'#6689b4',59);line(v,linear(S[0],S[1],P[0],P[1],'#98afd4','#e4edff','#f9fbff'),56);
 c.save();c.translate(-1,-5);line(v,linear(S[0],S[1],P[0],P[1],'#fffefa00','#ffffff77','#ffffff26'),36);c.restore();
 let w=.54;
 coords(c,P[0]-w*dx,P[1]-w*dy,Math.atan2(dy,dx));
 rect(c,-10,-28.8,23,58,7,linear(0,-30,0,30,...(alt?['#ffdd70','#ffae0d','#ef4712']:['#8ffffb','#06cac8','#006795'])));
 rect(c,-7,-28.7,3,57,1,'#ffffffcc');rect(c,6,-28,2,55,1,'#ffeb85');c.restore()
}
function athlete(c,o,over=false){
 const {fill,line,oval,linear,flare,radial}=brushes(c),{q,down,look,feet,hands,step,cheer,lean,turn,t}=o;
 const V=(a,b,...p)=>linear(0,a,0,b,...p);
 if(over){
  for(let i=0;i<2;i++){let [x,y,a,pad]=hands[i];hand(c,hands[i],i?1:-1,a,pad,1.58)}
  return
 }
 tailRem(c,-46,-114+down*.5,.09*sin(t*4.1)+.19*step-.14*o.plant-.24*o.J,.77,-1);
 for(let i of [0,1]){
  let h=i*2-1,[x,y,a]=feet[i],S=[h*52,-114+down*.54];
  arm(c,S,[h*(73+down*.35)+14*step,-74-13*o.plant],[x,y-28],55);
  coords(c,x,y);sneaker(c,h,.94,a);c.restore()
 }
 coords(c,5*turn,down*.63,lean*.67,1-.08*turn,1);
 rect(c,-105,-154,210,77,30,V(-154,-73,'#214975','#0d335e','#031235'));
 for(let h of [-1,1]){coords(c,h*55,-98,.09*h,h,1);rect(c,-53,-41,110,63,17,V(-137,-73,'#092953','#082348','#10294c'));line('M-44 8 L47 10',alt?'#ff3028':'#3affe8',6);line('M-44 15 L47 17','#ffe88b',3);c.restore()}
 let d='M-91 -255 Q0 -292 91 -255 Q137 -203 111 -115 Q-6 -80 -111 -115 Q-137 -199 -91 -255Z';
 line(d,'#041834',4);fill(d,linear(-122,-204,125,-206,...(!alt?['#021932','#09477c','#1178a4','#002343','#051427']:['#7e161b','#ed2a19','#ff5730','#eb2211','#951014'])));
 c.save();c.clip(shape(d));
 for(let h of [-1,1]){coords(c,h*1,0,0,h,1);fill('M80 -260 L111 -261 L98 -119 L75 -114 Q96 -155 80 -260Z',alt?'#ffdd54':'#17ebdd');line('M76 -224 Q87 -157 68 -113','#fff6ae',4);c.restore()}
 line('M-105 -246 Q0 -142 105 -246','#ffedaf',10);
 for(let h of [-1,1]){coords(c,h*54,-95,.07*h,h,1);line('M1 -87 Q-14 -53 -9 -29','#ffffff2b',4);line('M7 -77 L9 -29','#01112e36',2.5);c.restore()}
 c.translate(20*turn,0);oval(0,-156,33,33,'#021034');oval(0,-158,32,32,'#fff4bb');oval(0,-158,29,29,'#044f8d');star(c,0,-158,22,.1);c.restore();
 c.restore();
 for(let b of o.bones)drawBone(c,o,b);
 face(c,look)
}

// @art arena
function fans(tile,phase){
 let w=296,h=172,a=makeCanvas(w,h),c=a.getContext('2d'),{fill,line,oval,linear,flare,radial}=brushes(c);
 let rand=seed(931+tile*137);
 c.fillStyle='#011028';c.fillRect(0,0,w,h);
 let tops=!alt?['#2cc3d9','#12519a','#098187','#f3b248','#146181','#f5efdc','#073262','#063ca4','#ff5514']:['#1561ae','#ffeea1','#ff4717','#ffa624','#ff7240','#195aa6','#fefbff','#0c345e','#0b7ec3'];
 let skin=['#d58a53','#ffdb9d','#984631','#c96b43','#f9b87b','#844d3b'];
 let style=['#291f37','#152331','#642a19','#142136','#1f223c','#16202c','#49202c','#a45d19','#ed8f1e'];
 c.lineCap=c.lineJoin='round';
 for(let j=0;j<5;j++){
  let y=33*j+14;
  c.fillStyle='#19365e';c.fillRect(0,y+18,w,5);
  c.fillStyle='#070f27';c.fillRect(0,y+23,w,15);
  for(let i=0;i<9;i++){
   let r=rand(),x=(i+.45)*32+(j%2)*5,xs=rand()*.13+.9,pos=rand()*tau;
   let q=pos+phase*tau/6,b=sin(q),shirt=tops[Math.floor(rand()*tops.length)],hair=style[Math.floor(rand()*style.length)],face=skin[Math.floor(rand()*skin.length)],cap=rand();
   let cheer=rand(),squint=rand(),tag=rand(),wave=rand(),hl=rand(),bump=rand()*6;
   if(i===0&&tile===1){c.fillStyle='#70919f';c.fillRect(0,y+22,29,3);continue}
   coords(c,x,y+bump+3*b*(cheer>.25?1:.23),.054*sin(q+3),xs);
   for(let s of [-1,1]){
    let up=cheer>.63||wave>.5&&s===1;
    if(up){
     let px=s*(18+sin(q+s)*6),py=-9-9*b-10*hl;
     let arm=path(p=>{p.moveTo(s*11,12);p.quadraticCurveTo(19*s,6,px,py)});
     line(arm,face,5);oval(px,py,3.5,4,face);
     if(tag>.81){c.save();c.translate(px,py);c.rotate(s*(.34*b+.24));rect(c,-2,-20,4,20,2,tag>.93?'#ffe45e':'#62eeff');c.restore()}
    }
   }
   oval(0,23,17,17,shirt);
   fill('M-14 29 L-12 9 Q-6 7 0 15 L11 9 L15 29Z',linear(-11,0,17,0,'#0b294d10','#09163970','#17243826'));
   line('M-5 12 Q-1 19 5 12','#ffffff9c',2);
   if(hl>.74)rect(c,-7,16,13,3,1,'#ffefbd');
   oval(0,-1,12.8,12.5,hair);oval(0,1,10.9,11.3,face);oval(-11,2,2.1,3,face);oval(11,2,2.1,3,face);
   oval(0,-6,11.8,5,hair,r*.5-.25);
   if(cap>.53){oval(-.5,-8.7,12,6,shirt);oval(2,-5,14,2.4,shirt);rect(c,-2,-12,4,4,1,'#ffefac')}
   for(let s of [-1,1])oval(s*4,2,1.3,1.65,'#101222');
   if(squint>.4)oval(0,6.3,2.5,2.45,'#4c2028');
   else line('M-3 6 Q0 10 3 6','#4c2028',1.15);
   if(cheer>.935){
    rect(c,-25,9,50,15,2,shirt);line('M-20 13 H21 M-20 20 H21','#fef7a8',1.5);
    star(c,0,16,6,.02,'#fff')
   }
   c.restore()
  }
 }
 c.fillStyle=linear(0,0,0,h,'#031222de','#07173696','#08204980','#04132c7b');
 c.fillRect(0,0,w,h);
 let b=makeCanvas(210,122),g=b.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(a,0,0,210,122);
 let u=makeCanvas(210,122);u.getContext('2d').putImageData(g.getImageData(0,0,210,122),0,0);return u
}
function fanPortrait(n){
 let a=makeCanvas(156,265),c=a.getContext('2d'),{linear,fill,oval,radial,line,flare}=brushes(c);
 let rand=seed(4623+n*82213),skin=['#e09b6c','#b36f49','#ffce9c','#915331','#ffcb83','#e9a277'][n%6];
 let styles=['#102445','#452520','#a14823','#172e46','#ffc04c','#0c1933'];
 let shirt=(alt?['#f44519','#d71c27','#f4f7ef','#ff952e','#d10820','#1c55bb','#e93423']:['#00bab4','#112d83','#fff8ed','#0584d1','#0c5cbd','#fab318','#1bc9d3'])[n%7];
 let hair=styles[Math.floor(rand()*styles.length)];
 c.translate(78,63);c.lineCap=c.lineJoin='round';
 fill('M-62 165 L-57 55 Q-51 22 0 22 Q55 22 58 52 L64 165Z',shirt);
 fill('M-62 165 L-55 54 Q-37 102 0 103 Q37 104 58 52 L64 165Z','#03204e47');
 line('M-20 32 Q0 73 20 32','#ffffe9ae',6);
 if(n%3===0)star(c,0,83,19,.02,'#fff49f');
 for(let i of [-1,1]){
  oval(42*i,6,7.4,12,skin);
  line(path(p=>{p.moveTo(i*34,61);p.lineTo(i*34,121)}),'#11366141',3)
 }
 oval(0,3,42,44,skin);
 oval(0,4,42,44,radial(-14,-17,71,'#fff4bb23','#ffb6720f','#35183b5b'));
 oval(0,-17,44,27,hair);
 oval(-34,-8,10,18,hair,.3);
 oval(34,-9,10,20,hair,-.3);
 for(let i of [-1,1]){
  oval(15*i,12,4.1,5.3,'#20172b');oval(15*i-.7,10.2,1.6,1.8,'#fff')
 }
 oval(0,27,9,7,'#691f23');
 oval(0,30,5,3,'#fd8d79');
 if(n%4!==0){
  oval(1,-31,42,24,shirt);oval(n%2?10:-12,-13,47,9,shirt);
  oval(n%2?10:-12,-9,47,6,'#10274955');star(c,1,-31,9,.02,'#fff')
 }
 c.globalCompositeOperation='source-atop';c.fillStyle=linear(-53,-44,53,98,'#88ddff7a','#00205050','#00204c7f','#00163394');c.fillRect(-78,-63,156,265);
 return {canvas:a,skin:skin+'f5',shirt}
}
function textureMap(c,tex,A,D,E,F,sy=0,height=tex.height){
 let w=tex.width,h=height,sw=E[0]-F[0],dx=D[0]-A[0];
 if(abs(dx)<.02||abs(sw)<.01)return;
 // Affine triangles meet on the shared diagonal.
 for(let part=0;part<2;part++){
  let u=part?E:A,v=part?F:D,j=part?D:F;
  c.save();c.beginPath();c.moveTo(u[0],u[1]);c.lineTo(v[0],v[1]);c.lineTo(j[0],j[1]);c.closePath();c.clip();
  c.transform((v[0]-u[0])/w,(v[1]-u[1])/w,(j[0]-u[0])/h,(j[1]-u[1])/h,u[0],u[1]);
  if(part){c.translate(w,h);c.scale(-1,-1)}
  c.drawImage(tex,0,-sy);c.restore()
 }
}
function nightCity(c,m){
 const {linear,radial,fill,flare,line,oval}=brushes(c),{P,hor,eye,t}=m;
 let Y=max(-1000,hor);
 c.fillStyle=linear(0,Y-1030,0,Y+63,'#020719','#030e24','#051939','#0d3965','#00467d',alt?'#fa9349':'#1ab5d4');c.fillRect(-1000,-1160,2000,2350);
 const sky=seed(604);
 for(let i=0;i<100;i++){
  let x=sky()*1750-875,y=Y-sky()*1093;oval(x,y,.88,.88,'#fffdeea9')
 }
 if(alt&&eye[1]>9){
  let u=1-ramp(eye[1],9,13.3);
  c.save();c.globalAlpha=1-u;
  c.fillStyle=linear(-241,-850,601,850,'#050f23','#123462','#040e18');c.fillRect(-908,-1120,1816,2240);
  let {panel,rod,patch}=fieldTools(c,m);
  for(let h=-8;h<=8;h++){
   let j=h*7.5;
   for(let s of [-1,1]){
    rod([j,0,-59],[j,0,64],h%2===0?'#0871ad':'#061735',.73);
    rod([j+.3,0,-59],[j+.3,0,64],'#f7994899',.083);
    rod([-36,0,j],[38,0,j],h%2===0?'#be6831':'#294769',.15)
   }
  }
  let cc=seed(392);
  for(let n=0;n<230;n++){
   let x=(cc()-.5)*135,z=(cc()-.5)*179;
   if(Math.hypot(x/24,z/21)<1)continue;
   let [U,V,W,D]=P(x,0,z);
   if(D<4||abs(U)>655||abs(V)>1125)continue;
   flare(U,V,W*.69,W*.69,'#ffd594','#ffa65200');oval(U,V,1,1,'#fffad3')
  }
  let r=seed(768);
  for(let i=0;i<510;i++){
   let x=79*r()-38,z=102*r()-55,h=1+7*r(),w=1.7+1.9*r();
   if((x/23.5)**2+(z/20)**2<1.07)continue;
   let k=P(x,h,z);
   if(k[3]<3||abs(k[0])>770||abs(k[1])>1058)continue;
   let p=[x,h,z],b=[x+w,h,z],j=[x+w,h,z+w],d=[x,h,z+w];
   panel('#0a1732',p,b,[x+w,0,z],[x,0,z]);panel('#0e2551',p,d,[x,0,z+w],[x,0,z]);
   for(let y=1;y<h-.5;y+=.89){
    rod([x+.24,y,z],[x+w-.24,y,z],y%2>1?'#ffbc579f':'#7abbef70',.114);
    rod([x,y,z+.25],[x,y,z+w-.25],'#8beaff47',.11)
   }
   panel('#28406a',p,b,j,d);rod(p,b,'#61edffcf',.1);
   patch('#152a4b',x+.36,z+.38,w*.61,w*.67,h+.02);
   flare(k[0],k[1],12,12,'#ffd387','#fe571400')
  }
  flare(-217,-468,440,338,'#1270c653','#002a4800');
  flare(310,669,400,500,'#0076b566','#10335700');
  c.restore()
 }
}
function parquet(c,m){
 let {P,hor,eye,t}=m,{patch,rod,panel,circle,polygon}=fieldTools(c,m),{linear,flare,fill,oval}=brushes(c);
 let main=alt?'#b92413':'#006981',satin=alt?'#ff4821':'#00acc1',dark=alt?'#611e20':'#064266',trim=alt?'#ffca5e':'#52fff2',white='#fff8e7';
 patch('#071a36',-17,-14,34,28);
 // Three cool, recessed runway lights mark the players' entrance.
 if(!alt&&eye[0]<-8){
  patch(linear(0,0,0,830,'#0f3354','#081d35','#03132b'),-30,-7,21,14);
  for(let sign of [-1,1]){
   patch('#144771',-29,sign*1.78-.1,20,.2);
   patch('#71e8ec',-29,sign*1.76-.019,20,.038);
   patch('#175379',-29,sign*1.91-.019,20,.038);
   for(let i=0;i<22;i++){
    let x=-10.6-i*.87;
    patch('#174168',x,-6,.023,12);
    let z=sign*1.514;
    patch('#153e5f',x,z-.05,.51,.1);
    patch('#6cf7f2',x+.04,z-.016,.43,.032);
    let [u,v,s,d]=P(x+.254,0,z);
    if(d>.6&&abs(u)<654&&abs(v)<1140)flare(u,v,s*.43,s*.108,'#16ffc66c','#0fc5ef00')
   }
  }
  for(let i=0;i<14;i++){
   let x=-10.84-i*1.18;
   for(let sign of [-1,1]){
    panel(i%3===0?'#41cfd0':'#245e81',[x,0,0],[x-.32,0,sign*.39],[x-.21,0,sign*.39],[x+.11,0,0]);
   }
  }
 }
 patch('#0d2c53',-10.2,-8.1,20.4,16.2);
 patch('#12335a',-9.85,-7.75,19.7,15.5);
 patch(trim,-9.57,-7.54,19.14,15.08);
 patch(main,-9.52,-7.47,19.04,14.94);
 for(let side of [-1,1]){
  let z=side*6.885;
  for(let j=0;j<24;j++){
   let x=7.75-.35*j;
   for(let h of [-1,1])panel(j%3===0?dark+'83':dark+'37',[h*x,0,z-.38],[h*(x+.18),0,z-.38],[h*(x+.65),0,z+.4],[h*(x+.47),0,z+.4]);
  }
 }
 patch(white,-8.6,-6.54,17.2,13.08);
 patch('#ae612f',-8.5,-6.45,17,12.9);
 const r=seed(1003);
 let cols=['#eaa361','#e59449','#f5b669','#ffbc66','#ed9d54','#ffc979','#f7b560','#e99d54','#eaae6a','#f5ad65','#f3b979'];
 for(let i=0;i<42;i++){
  let z=-6.45+i*12.9/42;
  for(let x=-8.5-r()*3;x<8.5;x+=3.51){
   let start=max(-8.5,x),end=min(8.5,x+3.507),idx=Math.floor(r()*cols.length),v=r(),v2=r(),v3=r(),v4=r();
   if(start>end)continue;
   let [u,yy,w,d]=P((start+end)*.5,0,z+.153);
   if(d< -2||d>2&&(abs(u)>760+2.3*w||abs(yy)>1070+2.3*w))continue;
   patch(cols[idx],start,z,end-start,.306);
   if(d>0&&w>68){
    patch('#ffe4b358',start,z+.007,end-start,.009);
    let p=min(end,start+(end-start)*v4*.4),q=p+(end-p)*(.4+.6*v2),V=z+.03+v*.216;
    panel('#8540111b',[p,0,V],[q,0,V+.011],[q-.28*(q-p),0,V+.022]);
    panel('#fff2c932',[start,0,z+.254],[start+(end-start)*.7,0,z+.251-v3*.023],[start+(end-start)*.9,0,z+.248]);
   }
  }
 }
 patch(linear(-482,-286,288,859,'#162142ac','#ffedcd24','#ffc16b29','#bf471342','#57221266'),-8.51,-6.43,17.02,12.86);
 for(let h of [-1,1]){
  let left=h===1?2.42:-8.46;
  patch(white,left,-1.96,6.04,3.92);
  patch(dark,left+.065,-1.895,5.91,3.79);
  patch(main,left+.125,-1.835,5.79,3.67);
  for(let n=0;n<12;n++)patch(n%2?'#ffffff07':'#142a4507',left+.125,n*.305-1.832,5.79,.302);
  patch(linear(-340,-334,350,580,'#061d4164',satin+'53','#ffffff29',dark+'36'),left+.125,-1.835,5.79,3.67);
  let y=h===1?2.45:-2.45;
  let start=h===1?1.570796:-1.570796;
  circle(y,0,1.899,white,.059,start,start+PI);
  for(let i=0;i<11;i++)circle(y,0,1.899,white,.052,start+PI*(1+i/11),start+PI*(1+(i+.56)/11));
  circle(5.43*h,0,1.04,white,.051,start,start+PI);
  circle(5.43*h,0,4.96,white,.071,start,start+PI);
  for(let s of [-1,1]){
   patch(white,h===1?5.43:-8.49,4.96*s-.034,3.06,.068);
   for(let k=0;k<4;k++)patch(white,left+.74*k+1.25,s*2-.08,.08,.18)
  }
 }
 patch(white,-.031,-6.45,.062,12.9);
 let points=(n,r)=>Array.from({length:n},(_,i)=>[sin(tau*i/n)*r(i),0,cos(tau*i/n)*r(i)]);
 fill(polygon(points(72,()=>1.59)),'#102955');
 circle(0,0,1.59,white,.07);
 circle(0,0,1.46,satin,.04);
 for(let i=0;i<36;i++)circle(0,0,1.385,i%6===0?'#fffbcf':trim+'94',i%6===0?.085:.044,tau*i/36,tau*(i+.72)/36);
 fill(polygon(points(72,()=>1.28)),main);
 let pts=points(10,i=>i%2?.58:1.26);
 fill(polygon(pts),'#09244c');
 let p=pts.map(([x,y,z])=>[x*.882,y,z*.882]);fill(polygon(p),'#ffe258');
 for(let j=0;j<10;j++)panel(j%2?'#ffad31':'#fff5bd',[0,0,0],p[j],p[(j+1)%10]);
 // A soft floor bounce mirrors the ring of lights in the varnish.
 c.save();c.clip(polygon([[-9.5,0,-7.46],[9.5,0,-7.46],[9.5,0,7.46],[-9.5,0,7.46]]));
 for(let i=0;i<32;i++){
  let a=tau*i/32,[x,y,w,d]=P(18*sin(a),-9.24,15*cos(a));
  if(d<1||abs(x)>950||y>1940||y< -1150)continue;
  let s=min(170,w),z=.25+.35*(cos(16*a)*.5+.5);
  c.save();c.globalAlpha=z;
  flare(x,y,s*1.85,s*6.1,'#fffdf6c2','#fff3c889','#ffefbf00');
  flare(x,y,s*.58,s*3.5,'#ffffffa7','#ffedd800');
  c.restore()
 }
 for(let i=0;i<6;i++){
   let a=i*PI/3+t*.22,[x,y,s,d]=P(5.7*sin(a),0,5.5*cos(a));
   if(d<1.5||abs(x)>670+s*2.3||abs(y)>1130)continue;
   flare(x,y,2.85*s,1.98*s,'#fff8bb36','#ffffea00')
 }
 c.restore()
}
function bowl(c,m){
 const {eye,P,t,raw}=m,{polygon,rod,panel}=fieldTools(c,m),{linear,oval,flare,fill,line}=brushes(c);
 const N=44,cache=bowl.textures||(bowl.textures={}),lift=ramp(t,swish,8.2),q=t*tau/12;
 function pos(i,k,h){let a=tau*i/N;return [(13.6+k)*sin(a),h,(10.25+k)*cos(a)]}
 let order=[];
 for(let i=0;i<N;i++){
  let p=pos(i+.5,3,4),D=raw(...p)[2];
  if(D>-.3)order.push([D,i])
 }
 order.sort((a,b)=>b[0]-a[0]);
 for(let [d,i] of order){
  let p=pos(i+.5,0,0),near=(p[0]*eye[0]/185+p[2]*eye[2]/105)>1;
  let crest=P(...pos(i+.5,7.86,8.86)),bottom=P(...pos(i+.5,0,0));
  if(!alt&&near)continue;
  if(alt&&near&&eye[1]<2.4)continue;
  if(d>4&&((min(bottom[0],crest[0])>722+d**-1*3555)||(max(bottom[0],crest[0])< -722-d**-1*3555)))continue;
  if(bottom[1]<-1150&&crest[1]<-1150)continue;
  function band(h,k,H,K,col){panel(col,pos(i,k,h),pos(i+1,k,h),pos(i+1,K,H),pos(i,K,H))}
  function rail(h,k,col,w){rod(pos(i,k,h),pos(i+1,k,h),col,w)}
  band(0,0,8.64,7.95,'#051427');
  if(alt&&eye[1]>7.5&&near&&eye[1]<11&&eye[2]>18){
   band(-.3,7.5,8.6,7.95,'#092550');
   for(let n=0;n<3;n++)rail(1+2*n,7.98,n===1?'#d88420':'#288be3',.13)
  }
  for(let j=0;j<3;j++){
   let y=.83+j*2.62,k=j*2.62,g=y+2.31;
   let erupt=ramp(t,7.63+.13*j+.06*sin(i),8.04+.13*j+.06*sin(i));
   let wave=peak(t,7.94+.18*j+.16*sin(i*.83),.48);

   let pts=[pos(i,k+2.4,g),pos(i+1,k+2.4,g),pos(i+1,k,y),pos(i,k,y)].map(u=>P(...u));
   if(min(...pts.map(v=>v[3]))<.54)continue;
   let key=i%3+'-'+Math.floor((t*6+max(t-swish,0)*4+i*1.3+j*2)%6),phase=+key.split('-')[1];
   let tex=cache[key]||(cache[key]=fans(i%3,phase));
   band(y,k,g,k+2.4,'#0d3962');
   if(near){
    // Shorter faces tame distortion beneath the descending drone.
    let w=tex.width,h=tex.height;
    for(let step=0;step<4;step++){
     let q=step/4,r=(step+1)/4;
     let u=[pos(i,k+r*2.4,y+r*2.31),pos(i+1,k+r*2.4,y+r*2.31),pos(i+1,k+q*2.4,y+q*2.31),pos(i,k+q*2.4,y+q*2.31)].map(v=>P(...v));
     textureMap(c,tex,...u,(1-r)*h,h/4)
    }
    band(y,k,g,k+2.4,'#06173365');
   }else textureMap(c,tex,...pts);
   let shadeColor=alt?'#fe4b19':'#14b6fb';
   if(wave>.012)band(y,k,g,k+2.4,shadeColor+Math.floor(wave*48).toString(16).padStart(2,'0'));
   let hush=ramp(t,4.28,5.22)-ramp(t,swish,swish+.24);
   let tone=min(128,Math.floor(59*hush+21*j+(1-erupt)*10));
   if(tone>2)band(y,k,g,k+2.4,'#000e2c'+tone.toString(16).padStart(2,'0'));
   if(j>0){
    band(y-.41,k-.27,y+.025,k,'#061225');
    let f=cos((i+2*j)*tau/11-t*6);
    let cc=(t>zero&&t<swish)?'#ff512b':(lift>0&&f>.25)?'#ffeb7c':j===1?color:second;
    rail(y-.34,k-.36,cc,.057);
    if(f>.25){
      let [U,V,W,D]=P(...pos(i+.5,k-.36,y-.28));if(D>1&&abs(U)<620)flare(U,V,W*1.8,W*.23,cc+'93',cc+'00')
    }rail(y-.025,k,'#91abdc',.039);
    for(let n=0;n<4;n++){
     let a=i+n*.25;
     rod(pos(a,k-.2,y-.17),pos(a+.16,k-.2,y-.17),n%2===0?second:'#c4ffff',.061)
    }
   }
   let X=pos(i,k,g-.42),Y=pos(i,k,y);
   rod(pos(i,k+2.36,g),Y,'#061f34',i%3===1?.18:.065)
  }
  if(!near)for(let v=0;v<4;v++){
   let A=pos(i+.10+.25*v,-.015,.88),[x,y,S,D]=P(...A);
   if(D<1.6||abs(x)>610||abs(y)>1030||eye[1]-A[1]>D*1.23)continue;
   let idx=i*4+v+1;
   let texCache=bowl.supporters||(bowl.supporters={}),n=(idx*17+(i%5)*13)%23;
   let tex=texCache[n]||(texCache[n]=fanPortrait(n));
   let wave=ramp(t,swish+.03+.13*sin(i*.34),8.11+.09*sin(.34*i)),bounce=wave*(.5+.5*sin(11*t+idx*3.775));
   let lean=.02*sin(t*4+i*3.7)+.105*bounce*cos(idx*3.08);
   let h=.16+(idx%6)*.019+.037*sin(idx*1.34+t*5)+wave*.13+bounce*.204;
   let z=min(S,180)*(.00445+.00015*(idx%4));
   let Y=y-h*S;
   coords(c,x,Y,lean,z,z*max(.69,cos(m.b)));
   let arm= (u,fac)=>{
    let up=((idx*43+u*19)%11>7)?.8:.03;
    let a=(.32+max(up,wave)*(1.47+.78*bounce)+up*(.32*sin(idx*1.2+6*t)+.29));
    coords(c,41*u,53,-a*u,u,1);
    rect(c,-11,-5,22,65,10,tex.skin);
    rect(c,-15,-22,29,46,9,tex.shirt);
    oval(0,63,13,15,tex.skin);
    if(idx%3===0){
     rect(c,-6,71,13,67,5,'#e1f3ff');rect(c,-5,76,11,59,4,idx%2===0?'#ffb936':color);
     rect(c,-2,82,4,52,2,'#fffad9');
    }
    c.restore()
   }
   if(idx%2===0||wave>0)arm(-1);arm(1);
   c.drawImage(tex.canvas,-78,-63);c.restore();
  }
  band(.01,-.36,.854,-.36,'#08274d');
  let tint=alt?'#b92216':'#007c96';
  band(.12,-.36,.71,-.36,i%3===1?tint:'#0b3567');
  band(.71,-.36,.855,-.36,'#143259');
  band(.858,-.36,.858,-.028,'#b6d0d5');

  rail(.78,-.36,'#dcffff',.053);rail(.09,-.36,color,.05);
  let [X,Y,W]=P(...pos(i+.5,-.36,.405));
  if(W<290&&W>0){
    if(i%3===1)star(c,X,Y,W*.202,.04,'#ffe171');
    else{
     for(let p=0;p<4;p++){
      let k=i+.08+.22*p;
      let stripe=(p===2?color:p===3?'#e8fcff':'#90e8ff99');
      panel(stripe,pos(k,-.361,.224),pos(k+.104,-.361,.224),pos(k+.215,-.361,.612),pos(k+.11,-.361,.612));
     }
    }
  }
  band(8.61,7.7,9,7.67,'#022141');rail(8.59,7.61,color,.13);
  band(9,7.66,9.23,5.43,'#286098');band(9.23,5.43,9.57,5.43,'#062244');
  rail(9.33,5.43,'#eaffff',.09);rail(9.08,7.61,'#a7dcff',.071);
  rod(pos(i,5.4,9.27),pos(i+1,7.58,9.06),'#143855',.132);
  if(!near&&d>2){
   // Secondary crown and diagonal truss work above the upper deck.
   band(9.57,5.43,10.19,5.12,'#031326');
   rail(9.83,5.28,color,.085);
   rail(10.24,5.14,'#15477b',.138);
   rail(11.34,4.93,'#144475',.127);
   rail(11.41,4.93,'#7ca8ca',.034);
   for(let p=0;p<2;p++){
    let k=i+p*.5;
    rod(pos(k,5.16,10.24),pos(k+.25,4.93,11.34),'#195383',.108);
    rod(pos(k+.25,4.93,11.34),pos(k+.5,5.16,10.24),'#134375',.108)
   }
   if(i%4===0){
    let [x,y,S,D]=P(...pos(i+.5,4.9,11.41));
    if(D>1){oval(x,y,S*.08,S*.08,'#d2f5ff');flare(x,y,S*1.12,S*1.12,color+'ac',color+'00')}
   }
  }
  if(i%2===0){
   let [x,y,s,D]=P(...pos(i+.5,5.66,9.15));
   if(D>.93&&abs(x)<800&&abs(y)<1100){
    let f=.82+.18*cos(i+q*6);
    coords(c,x,y,0,min(160,s)*.0147);
    rect(c,-60,-10,120,23,3,'#276c98');
    for(let n=-5;n<=5;n++)for(let k=-1;k<=1;k+=2)oval(n*10,k*5,4.25,4.25,'#fff');
    c.globalAlpha=.87*f;
    flare(0,0,221,114,'#ffffff','#c5ffff95','#38aeff00');
    flare(0,0,340,21,'#ffffffd8',alt?'#ffc5835e':'#8ce7ff5e','#38aeff00');
    flare(0,0,124,174,'#ffffff77','#bbfaff24','#38aeff00');

    c.restore();
    if(!near){
     let v=sin(i+q*3)*3.1,aim=P(v,0,2.5*cos(i*3+q*3));
     if(aim[3]<.7||abs(aim[0])>2500)continue;
     c.save();c.globalAlpha=.15*f;
     fill(path(p=>{p.moveTo(x-s*.68,y);p.lineTo(x+s*.68,y);p.lineTo(aim[0]+137,aim[1]);p.lineTo(aim[0]-132,aim[1]);p.closePath()}),linear(x,y,aim[0],aim[1],'#ffffff','#8dfdff00'));c.restore()
    }
   }
  }
  let r=seed(271+i);
  for(let j=0;j<12;j++){
   let u=r()*7.8,k=r(),b=sin(r()*tau+q*(5+j%3))**26;
   if(b>.08){
     let [x,y,s,D]=P(...pos(i+k,u,u+.9));
     if(D>.8&&s<221&&abs(x)<650&&abs(y)<1000){
      let hue=(j%3===1?'#ffe78a':alt?'#ffb47b':'#7afcff'),p=s*b*(.105+.118*lift);
      flare(x,y,p*2.05,p*2.05,hue+'bd',hue+'00');
      if(j%4===0)gleam(c,x,y,p*.88,.09);
      else oval(x,y,.18*p,.18*p,'#ffffff')
     }
    }
  }
 }
}
function stadium(c,m){
 nightCity(c,m);parquet(c,m);bowl(c,m)
}

// @art nets
function basket(c,m,layer){
 const {P,t}=m,{panel,polygon,rod,patch}=fieldTools(c,m),{linear,radial,oval,fill,flare,line}=brushes(c);
 const L=5.43,H=3.07,post=6.08,R=.523,[u,v,w,depth]=P(L,H,0);
 if(depth<.87||abs(u)>800+w*1.53||abs(v)>1080+w*3.84)return;
 const dt=t-swish,lit=t>=zero&&t<9.6,score=dt>=.09,signal=score?color:'#ff3818',trim=alt?'#e8381a':'#008aa3';
 const high=w>84;
 if(!layer){
  function block(x,y,z,dx,dy,dz,front,side,top){
   const a=[x,y,z],b=[x,y+dy,z],d=[x,y+dy,z+dz],e=[x,y,z+dz],back=p=>[p[0]+dx,p[1],p[2]];
   const p=m.eye[2]>z+dz?[e,d]:[a,b];
   panel(side,p[0],p[1],back(p[1]),back(p[0]));
   if(m.eye[1]>y+dy)panel(top,b,d,back(d),back(b));
   else if(m.eye[1]<y)panel(side,a,e,back(e),back(a));
   panel(front,a,b,d,e)
  }
  function beam(a,b,wid){
   rod(a,b,'#071733',wid);rod(a,b,'#265279',wid*.82);
   const U=p=>[p[0]-.017,p[1]+.02,p[2]-.016];
   rod(U(a),U(b),'#7aa5c0',wid*.33);
   rod(U(a),U(b),'#bcdef1',wid*.14)
  }
  // Anchored two-tone post, braces and padded base.
  for(let h of [1,.8,.6])shade(c,m,6.9,.08,.92*h,.87*h,'#02122738');
  block(6.43,0,-.505,.87,.17,1.01,'#082236','#031930','#275079');
  block(6.5,.15,-.35,.54,1.48,.7,'#13385a','#071f45','#2d7190');
  block(6.48,.22,-.36,.57,.059,.72,trim,'#173659','#153857');
  block(6.48,1.49,-.36,.57,.052,.72,color,trim,'#e6f5fe');
  for(let j of [-1,1]){
   rod([6.49,.29,j*.304],[6.49,1.46,j*.304],'#6fbddd',.01);
   for(let k=0;k<3;k++)rod([6.485,1.04-k*.153,j*.215],[6.485,.94-k*.153,0],k===0?color:'#366989',.039)
  }
  beam([6.76,1.61,0],[6.76,3.22,0],.22);
  for(let z of [-.26,.26]){
   beam([6.76,2.43,0],[6.13,3.28,z],.083);
   beam([6.76,3.18,0],[6.13,3.18,z],.11)
  }
  block(6.11,2.945,-.35,.09,.393,.7,'#133c5b','#123257','#4085a6');
  // Translucent laminated glass. Reflections walk across the pane as the camera swings.
  const a=[post,2.82,-1.45],b=[post,2.82,1.45],d=[post,4.62,1.45],e=[post,4.62,-1.45];
  const A=P(...a),D=P(...d),C=P(post,3.77,0);
  panel(linear(A[0],A[1],D[0],D[1],'#022849d6','#105981ac','#89ddf69d','#196594bf','#0b3a68c1'),a,b,d,e);
  if(high&&C[3]>.57){
   c.save();c.clip(polygon([a,b,d,e]));
   let axis=.77*m.C+.26*m.K;
   for(let [z,k,co] of [[-1.3,.07,'#a8edff42'],[-1.18,.36,'#e4fdff29'],[.16,.07,'#d3fcff3b'],[.32,.72,'#ebffff1c'],[1.2,.1,'#ffffff44']]){
    z+=axis;panel(co,[post,2.81,z],[post,4.63,z+.79],[post,4.63,z+.79+k],[post,2.81,z+k])
   }
   for(let j of [-1,1]){
    let [X,Y,S,Z]=P(post,4.49,.95*j+axis);
    if(Z>.5)flare(X,Y,S*.83,S*.35,'#e5ffff50','#d1faff00')
   }
   if(lit){
    let [x,y,s,z]=P(post,H,0);
    if(z>.5)flare(x,y,.86*s,.54*s,signal+'8d',signal+'00')
   }
   c.restore()
  }
  if(high){
   const shadow=[[post,3.093,-.128],[post,3.093,.29],[post,2.89,.44],[post,2.89,-.054]];
   panel('#13254149',...shadow)
  }
  function frame(y,h,z,k,col,thick,x=post){
   let p=[[x,y,z],[x,y+h,z],[x,y+h,z+k],[x,y,z+k]];
   for(let i=0;i<4;i++)rod(p[i],p[(i+1)%4],col,thick)
  }
  frame(3.08,.864,-.71,1.42,'#1532518a',.072);
  frame(3.08,.864,-.71,1.42,'#f6ffff',.049);
  for(let q of [-1,1]){
   block(post+.004,2.8,q*1.45-.051,.089,1.88,.102,'#0d2440','#284665','#84c7dd');
  }
  block(post-.02,4.57,-1.49,.141,.108,2.98,'#2a496a','#0d2142','#79b5dc');
  block(post-.047,2.724,-1.51,.207,.147,3.02,'#0e2c4c','#081637','#50789a');
  frame(2.82,1.8,-1.45,2.9,'#061932',.128);
  frame(2.82,1.8,-1.45,2.9,'#4c7fa4',.103);
  frame(2.82,1.8,-1.45,2.9,'#d0f3fd',.067);
  if(lit){
   frame(2.82,1.8,-1.45,2.9,signal+'1e',.27);
   frame(2.82,1.8,-1.45,2.9,signal+'4f',.167);
   frame(2.82,1.8,-1.45,2.9,signal,.092);
   frame(2.82,1.8,-1.45,2.9,score?'#faffdf':'#ffb049',.04);
   frame(2.82,1.8,-1.45,2.9,'#ffefcd',.012);
   for(let pt of [a,b,d,e]){
    let [x,y,sc,Z]=P(...pt);
    if(Z>.62)flare(x,y,sc*.46,sc*.4,signal+'a5',signal+'00')
   }
  }
  if(high)for(let j of [-1,1]){
   for(let h of [2.934,4.51]){
    let [x,y,s,z]=P(post,h,j*1.339);
    if(z<.62)continue;
    oval(x,y,s*.024,s*.024,'#1a3a55');oval(x,y-s*.005,s*.015,s*.016,'#b8e5f8')
   }
   for(let j2 of [-1,1]){
    let z1=j*(.91+j2*.188);
    rod([post-.052,2.751,z1-.147],[post-.052,2.751,z1+.147],trim,.018)
   }
  }
  // Bolted breakaway hinge.
  block(6.016,2.892,-.189,.061,.269,.378,'#8f2011','#631d15','#ff8e35');
  block(5.923,2.928,-.123,.158,.149,.246,'#eb4211','#b12110','#ff8b22');
  for(let j of [-1,1]){
   rod([6.017,2.939,j*.115],[5.924,3.033,j*.114],'#ce2b0d',.056);
   rod([6.015,3.122,j*.139],[6.011,3.122,j*.139],'#591710',.045);
   rod([6.01,3.128,j*.139],[6.006,3.128,j*.139],'#f7d79d',.028)
  }
  rod([5.964,3.021,-.145],[5.964,3.021,.145],'#74220b',.079);
  rod([5.958,3.027,-.146],[5.958,3.027,.146],'#ff7013',.056)
 }
 // The net deforms in rings. A travelling bulge follows the ball, while
 // the last ring whips back toward the rim just after the ball clears it.
 const active=dt>-.28&&dt<.56&&typeof flight==='function';
 const bp=active?flight(t):[L,H,0],ballD=active?m.raw(...bp)[2]:depth;
 const inFront=(A,D)=>active?(m.raw(...A)[2]+m.raw(...D)[2])*.5<ballD:
  (A[0]+D[0]-2*L)*m.S+(A[2]+D[2])*m.C<0;
 if(layer&&!active)return;
 if(layer){
  const [cx,cy,z]=P(...bp);
  if(ballD<.29)return;
  c.save();c.beginPath();c.arc(cx,cy,z*.288,0,tau);c.clip()
 }
 const pull=peak(dt,.156,.151),snap=peak(dt,.264,.077),back=peak(dt,.368,.097);
 let grid=[];
 for(let k=0;k<=6;k++){
  let h=k/6,Y=H-.039-h*(.824+.18*pull-.193*snap+.039*back);
  let r=R-h*.293-.114*sin(h*PI)+h*.065*pull+h*.074*snap;
  const ballRadius=sqrt(max(0,.308**2-(Y-bp[1])**2));
  if(active)r=max(r,ballRadius);
  let dx=h*(.112*pull+.209*snap-.087*back),dz=h*(.025*pull-.046*snap);
  if(active&&k>0){
   let near=peak(Y,bp[1],.352);
   dx=mix(dx,bp[0]-L,near);dz=mix(dz,bp[2],near)
  }
  for(let j=0;j<24;j+=2){
   let a=(j+k%2)*tau/24+.148*h*snap-.098*h*pull;
   grid[k*24+j]=[L+dx+cos(a)*r,Y+h*.066*snap*sin(a+1.2),dz+sin(a)*r]
  }
 }
 const braid=new Path2D(),knots=new Path2D();
 function strand(A,D){
  if(layer&&!inFront(A,D))return;
  let [x,y,f,Z]=P(...A),[X,Y,g,Q]=P(...D);
  if(min(Q,Z)<.36)return;
  braid.moveTo(x,y);braid.lineTo(X,Y);
  knots.moveTo(x,y);knots.lineTo(x+.006*f,y+.006*f)
 }
 for(let k=0;k<=6;k++)for(let j=0;j<24;j+=2){
  let A=grid[k*24+j];
  if(k===6)strand(A,grid[k*24+(j+2)%24]);
  else{
   strand(A,grid[(k+1)*24+j]);
   strand(A,grid[(k+1)*24+(j+(k%2?2:22))%24])
  }
  if(k===0)strand(A,[A[0],H,A[2]])
 }
 const glow=peak(dt,.165,.112);
 if(glow>.04)line(braid,color+Math.round(glow*75).toString(16).padStart(2,'0'),w*.033);
 line(braid,'#062048ac',max(.87,w*.0185));line(braid,'#f3fbff',max(.56,w*.0117));
 if(high)line(knots,'#ffffff',w*.019);
 // Continuous lacquer finish, undercut and traveling metallic highlight.
 const n=high?72:36;
 let arcs=[],tabs=[];
 for(let j=0;j<=n;j++){
  let a=j*tau/n;
  arcs.push([L+R*cos(a),H,R*sin(a)]);
  if(j%(n/12)===0&&j<n)tabs.push([L+R*cos(a),H-.042,R*sin(a)])
 }
 for(let a of tabs){
  let b=[a[0],H,a[2]];
  if(layer&&!inFront(a,b))continue;
  rod(a,b,'#ac240e',.032);
  if(high)rod([a[0],H-.037,a[2]],a,'#ffeab9',.018)
 }
 for(let [dy,dr,wid,cl] of [[-.006,0,.092,'#751718'],[0,0,.078,'#df320e'],[.01,.001,.058,'#ff6319'],[.024,-.006,.022,'#ffbd3e'],[.027,.005,.007,'#fff0b8']]){
  let pathR=new Path2D(),pen=false,p0;
  for(let j=0;j<=n;j++){
   let A=arcs[j],a=j*tau/n,[x,y,s,Z]=P(A[0]+dr*cos(a),H+dy,A[2]+dr*sin(a));
   if(j===0||(layer&&!inFront(arcs[j-1],A))||Z<.32||p0[2]<.32)pen=false;
   else{
    if(!pen)pathR.moveTo(p0[0],p0[1]);
    pathR.lineTo(x,y);pen=true
   }
   p0=[x,y,Z]
  }
  line(pathR,cl,max(.38,w*wid))
 }
 if(high){
  let a=-m.a-PI*.31+.57*sin(t*1.38),p=[L+R*cos(a),H+.025,R*sin(a)];
  if(!layer||inFront(p,p)){
   let [x,y,f,Z]=P(...p);
   if(Z>.48)gleam(c,x,y,f*(.035+.034*sin(t*6)**4+.068*glow),.19)
  }
 }
 if(layer)c.restore()
}

// @art action
function sizeRem(m,t){
 let o=player(t),[x,y,f,D]=m.P(o.x,o.y,o.z);
 return {x,y,f,D,o,z:f*o.sc,ang:o.lean,squash:1-.31*sat(m.b)}
}
function held(m,t,s){
 const [a,b,r]=s.o.ball;
 let [x,y]=point(s.x,s.y,s.ang,s.z,a,b*s.squash),{o}=s;
 if(t<4.65){
  let {h}=bounceAt(t),k=(1-h)**1.5*(1-ramp(t,4.28,4.55));
  const [U,V]=m.P(o.x+m.C*a*o.sc,.276,o.z-m.S*a*o.sc);
  x=mix(x,U,k);y=mix(y,V,k)
 }
 return [x,y,r*s.z]
}
function rem(c,m,t){
 let s=sizeRem(m,t),{x,y,z,f,D,ang,o,squash}=s;
 if(D<1.1||x< -337*z-540||x>337*z+540||y< -1080||y>865+647*z)return;
 if(t>=6.13&&t<cut)return;
 if(t>5.73&&t<cut&&m.b>.4)return;
 for(let j=0;j<9;j++)shade(c,m,o.x,o.z,.98-j*.1,.47-j*.042,'#05113013');
 for(let [a,b] of o.feet){
  let h=sat((b+102)/75)*(1-sat(o.y*2));
  if(h>.03){c.save();c.globalAlpha=h;for(let j=0;j<3;j++)shade(c,m,o.x+m.C*a/238,o.z-m.S*a/238,.26-j*.046,.216-j*.04,'#0412394b');c.restore()}
 }
 if(t<=shoot){
  let h=-o.ball[1]/238,a=o.ball[0]*o.sc;
  for(let j=0;j<6;j++)shade(c,m,o.x+m.C*a,o.z-m.S*a,(.293+.04*h)*(1-j*.135),(.268+.024*h)*(1-j*.135),'#13162e26');
 }
 coords(c,x,y,ang,z,z*squash);athlete(c,o);c.restore();
 if(t<=shoot)ball(c,...held(m,t,s),o.ball[3]);
 coords(c,x,y,ang,z,z*squash);athlete(c,o,true);c.restore()
}
let first=null;
function launchPt(){
 if(first)return first;
 let m=camera(shoot),s=sizeRem(m,shoot),[a,b,r]=held(m,shoot,s),o=s.o;
 let u=(a-s.x)*s.D/m.F,v=-(b-s.y)*s.D/m.F;
 return first=[o.x+m.C*u+m.S*m.K*v,o.y+m.H*v,o.z-m.S*u+m.C*m.K*v];
}
function flight(t){
 let u=sat((t-shoot)/(swish-shoot)),v=.5+.5*((2*u-1)*.594+.406*(2*u-1)**3),a=launchPt();
 if(t<=swish)return [mix(a[0],5.43,v),mix(a[1],3.07,v)+4*v*(1-v)*(alt?1.59:1.46),mix(a[2],0,v)+.08*sin(v*PI)];
 let h=t-swish;
 return [5.43+.27*h,3.07-4.35*h-3.16*h*h,.15*h]
}
function shotPos(m,t){
 let [x,y,s]=m.P(...flight(t));
 return [x,y,s*66/238]
}
function flying(c,m,t){
 if(t<=shoot||t>=cut)return;
 let [x,y,r]=shotPos(m,t),k=ramp(t,shoot+.055,shoot+.34),power=k-ramp(t,7.17,7.58);
 const {line,oval,flare,fill,linear}=brushes(c);
 if(power>.004){
  let prev=[x,y];
  for(let j=1;j<=22;j++){
   let u=t-.012*j,v=flight(u),[xx,yy]=m.P(...v),g=j/22;
   xx=mix(x,xx,k);yy=mix(y,yy,k);
   c.save();c.globalAlpha=power*(1-g)*.54;
   line(path(p=>{p.moveTo(...prev);p.lineTo(xx,yy)}),color,1.4*r*(1-g*.73));
   line(path(p=>{p.moveTo(...prev);p.lineTo(xx,yy)}),'#ffffd7',r*.45*(1-g*.88));
   if(j%4===2)gleam(c,xx+r*sin(j*2+t*7)*.65,yy+r*cos(j+t*4)*.7,.11*r);
   c.restore();prev=[xx,yy]
  }
  c.save();c.globalAlpha=power;flare(x,y,1.37*r,1.37*r,'#fffcd7',color+'85','#ffa11100');c.restore()
 }
 ball(c,x,y,r,13.148+(t-shoot)*(alt?4.88:4.41))
}
function tunnel(c,m){
 const {t}=m;
 if(t>2.06)return;
 const {linear,line,fill,oval,flare,radial}=brushes(c);
 const {panel,rod,patch,polygon}=fieldTools(c,m);
 for(let i=0;i<11;i++){
  let x=-11-1.53*i,X=x-1.53;if(m.raw(x,1,0)[2]<.38)continue;
  patch(i%2?'#03182955':'#05162552',X,-2.6,1.53,5.2);
  patch('#001423',X,-2.6,1.53,5.2,4.03);
  rod([X,3.96,-.75],[x,3.96,-.75],'#0f3955',.15);rod([X,3.96,.75],[x,3.96,.75],'#0f3955',.15);
  for(let j of [-1,1]){
   let z=j*2.6;
   panel(i%2?'#06152a':'#113047',[x,0,z],[X,0,z],[X,4,z],[x,4,z]);
   rod([x,0,z*.98],[x,4,z*.98],'#061123',.25);
   rod([x,3.58,z],[X,3.58,z],'#007fb7',.081);
   rod([x,.18,z],[X,.18,z],'#00ffff',.042);
   rod([x,.01,z*.72],[X,.01,z*.72],'#0279a8',.064);
   for(let k=0;k<2;k++){
    let a=x-.4-k*.43;
    rod([a-.33,1.15,z*.98],[a,1.57,z*.98],'#0098c9',.076);rod([a-.33,1.99,z*.98],[a,1.57,z*.98],'#0098c9',.076)
   }
   rod([x,0,z*.959],[x,0,z*.43],'#2bfafc1e',.162);
   rod([x,0,z*.959],[x,0,z*.62],'#059acc78',.048);
   let A=[x,.24,z*.959],D=[x,3.58,z*.959],F=[x,4,0];
   for(let [u,w] of [[A,D],[D,F]]){
    rod(u,w,'#0abfec4a',.26);rod(u,w,'#17fbff',.085);rod(u,w,'#fff',.034)
   }
   let [wx,wy,sc,deep]=m.P(x,.16,z*.974);
   if(deep>.82&&abs(wx)<678){
    let p=.56+.44*cos(t*9.26-i*.66);
    flare(wx,wy,sc*(.41+p*.52),sc*.14,'#c1ffff','#0ecdffc1','#26f0fa00');
    flare(wx,wy,sc*.119,sc*.39,'#c1ffffcc','#0ecdff00')
   }
   let [xx,yy,sz]=m.P(x,3.57,z);
   if(sz<900)flare(xx,yy,sz*1.04,sz*.69,'#ebffffdb','#09cdff65','#23baff00')
  }
 }
}
function rushLines(c,m,t){
 const {line,linear,flare}=brushes(c);
 let v=peak(t,1.96,.76)+peak(t,5.96,.56)+peak(t,8.43,.42)*.54;
 if(v<=.003)return;
 c.save();c.globalAlpha=v*.44;
 const rng=seed(2402);
 for(let i=0;i<54;i++){
  let a=tau*rng(),r=frac(1.89*t+rng()),d=.56+r*.6,b=d+.046+.29*rng(),x=462*cos(a),y=900*sin(a);
  if(abs(x*d)<246&&abs(y*d)<470)continue;
  let A=[x*d,y*d],D=[x*b,y*b],u=(i%3===0?'#ffffff':'#57ffff');
  line(path(q=>{q.moveTo(...A);q.lineTo(...D)}),linear(...A,...D,u+'00',u+'b8',u+'00'),1.1+.9*rng())
 }
 c.restore()
}
function confetti(c,m,t){
 let rand=seed(781),q=t*PI/5,{linear,oval,line}=brushes(c),p=(t-7.71)/5.28;
 if(p<=0||p>=1)return;
 let arr=['#ffd127','#ffe28c','#fc4c26','#ffffff','#36ffc6','#41b6ff'];
 for(let i=0;i<210;i++){
  let s=i%2?1:-1,k=(p-rand()*.29)*1.27,a=rand(),b=rand(),j=rand(),v=rand(),u=rand(),r=rand();
  if(k<=0||k>=1)continue;
  let x=s*(421-790*a*k)+sin(q*5+8*j)*93*k,y=258+240*u-(3663+1163*b)*k+4410*k*k;
  if(y<-510||y>625||abs(x)>475)continue;
  let f=(1-smooth((k-.65)/.35))*smooth(k/.084)*smooth((y+510)/129)*smooth((625-y)/115);
  if(abs(x)<240&&y> -350&&y<56)f=0;
  if(f<.035)continue;
  coords(c,x,y,8*t+v*9);c.globalAlpha=f;
  if(i%8===0)star(c,0,0,8+11*r);else if(i%5===0)gleam(c,0,0,6+15*j);else rect(c,-6,-4,10+r*14,.9+7*abs(sin(q*12+v*6)),2,arr[Math.floor(v*arr.length)]);c.restore()
 }
}
function truss(c,m){
 if(m.t>1.81)return;
 let {panel,rod}=fieldTools(c,m),{flare,oval}=brushes(c);
 for(let [z,h,w] of [[11.6,7.39,7],[9.9,6.88,7]]){
  if(m.eye[2]<z-.63)continue;
  for(let x=-w;x<w;x+=.8){
   let a=[x,h,z],b=[x+.81,h,z],d=[x,h+.6,z];
   rod(a,b,'#061a37',.15);rod(a,d,'#345977',.061);rod(d,b,'#1c3555',.072);rod([x,h+.6,z],[x+.81,h+.6,z],'#ffb847',.073);
   if(abs(x+2)<1.42)continue;
   let [X,Y,S,D]=m.P(x,h,z);if(D<.9||abs(X)>550||abs(Y)>950)continue;
   flare(X,Y,.72*S,.48*S,'#fff7c8','#ffca5879','#ff704100');oval(X,Y,S*.079,S*.08,'#fff')
  }
 }
}
function impactDetails(c,m,t){
 const {line,linear,radial,flare,oval}=brushes(c);
 let sp=sizeRem(m,t),o=sp.o,{P}=m;
 if(t<4.51){
  let {i,u}=bounceAt(t),d=t-hits[i-1];
  if(d>=0&&d<.161){
   let k=d/.161,p=player(hits[i-1]),b=p.ball[0]/238;
   let [x,y,s]=P(p.x+b*m.C,.012,p.z-b*m.S);
   c.save();c.globalAlpha=(1-k)**2*.66;
   flare(x,y,s*(.2+.39*k),s*.082,'#fffbd9','#ffaf1599','#ffe82000');
   for(let f of [-1,1]){
    coords(c,x,y,.011,f*s,s);
    line(path(q=>{q.moveTo(.16+k*.12,0);q.quadraticCurveTo(.32+.18*k,-.013,.37+.23*k,-.061)}),'#ffed8a',.014);
    line(path(q=>{q.moveTo(.20+k*.12,-.064);q.lineTo(.37+.21*k,-.31*k-.068)}),'#fff9d2',.023);
    c.restore()
   }
   c.restore()
  }
 }
 for(let [a,h] of [[4.62,.9],[5.04,.57],[8.48,1],[9.47,1.26]]){
  let k=(t-a)/.34;if(k<0||k>=1)continue;
  let p=player(a);
  for(let j of [-1,1]){
   let [x,y,s]=P(p.x+m.C*j*.36,.017,p.z-m.S*j*.36),rng=seed(112+j);
   coords(c,x,y,0,s*j,s);
   for(let i=0;i<21;i++){
    let dx=(.41+rng()*.77)*k+.06,dy=-(.03+.34*rng())*k*(1.56-k),r=(.02+.06*rng())*k;
    c.globalAlpha=.68*h*(1-k)**1.7;
    flare(dx,dy,r*2,r*1.3,'#fff','#ffffe382','#fff0c900')
   }
   c.globalAlpha=.48*h*(1-k)**1.5;
   let z=smooth(k);
   line(path(v=>{v.moveTo(.06+z*.19,-.01);v.quadraticCurveTo(.6+.49*z,-.032,.79+z*.49,-.16)}),'#fff2ca',.017);c.restore()
  }
 }
}
function scenery(c,t){
 let m=camera(t);
 coords(c,360,780,m.r);
 stadium(c,m);
 const {flare:fillGlow,linear:skyGrad,radial:lens}=brushes(c);
 if(t>=2&&t<5.82||t>=cut){
   let tension=ramp(t,3.93,4.76)-ramp(t,5.21,5.61),stage=t>=cut;
   if(stage||tension>0){
    c.save();c.globalAlpha=stage?.86:tension*.91;
    c.fillStyle=lens(0,-34,885,'#06112900',[.33,'#07173316'],[.62,'#06143976'],'#00091fe0');c.fillRect(-770,-1090,1540,2180);
    c.restore()
   }
   if(stage){
    let stars=seed(479);
    for(let side of [-1,1]){
     fillGlow(327*side,-179,247,436,'#ffe99968',color+'19','#ffd24600');
     for(let i=0;i<12;i++){
      let k=frac(.38*t+stars()),X=side*(208+173*stars()),Y=423-k*810;
      let v=(1-abs(k-.5)*2);
      if(v>.03)gleam(c,X,Y,11*v*v*(1+.61*sin(t*7+i)),.04+side*k)
     }
    }
   }
   impactDetails(c,m,t)
 }
 if(t>7.59&&t<cut){
  let [x,y,r]=m.P(5.43,3.07,0);
  let amt=peak(t,7.75,.16);
  c.save();c.globalAlpha=amt*.7;
  fillGlow(x,y,.98*r,.97*r,'#fff4ae','#ffba5f78','#ffdc9000');
  burst(c,(t-7.616)/.52,x,y,1.33*r,'#ffcc31',41);
  c.restore()
 }
 if(t<cut){
 basket(c,m,0);
 if(t<7.34)basket(c,m,1);
 }
 if(t<cut)rem(c,m,t);
 flying(c,m,t);
 if(t>=7.34&&t<cut)basket(c,m,1);

 if(!alt)tunnel(c,m);else truss(c,m);
 rushLines(c,m,t);
 if(t>=cut){
  let h=ramp(t,cut,8.45),{flare}=brushes(c);
  for(let side of [-1,1]){
   burst(c,(t-7.86)/1.185,285*side,-107,357,'#ffbd22',43);
   flare(side*389,-273,143,571,'#fffef711',color+'0f',color+'00')
  }
 }
 confetti(c,m,t);if(t>=cut)rem(c,m,t);c.restore()
 let flash=peak(t,cut,.098);
 if(flash>0){c.save();c.globalAlpha=flash;let {radial}=brushes(c);c.fillStyle=radial(360,780,975,'#ffffff','#fff9d5','#ffc652');c.fillRect(0,0,720,1560);c.restore()}
}

// @art clock
function digits(c,t,x,y,scale,red=false){
 const {line,fill,oval,linear,flare}=brushes(c);
 coords(c,x,y,0,scale);
 const rem=max(0,Math.ceil((zero-t)*10-.00001)),str='0'+Math.floor(rem/10)+rem%10;
 let digits=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
 let col=red?'#ff5224':'#fff7ce';
 for(let i=0;i<3;i++){
  let d=digits[+str[i]];
  coords(c,[-46,-5,47][i],0,0,1);
  c.transform(1,0,-.063,1,0,0);
  for(let [k,X,Y,X1,Y1] of [['a',-11,-29,11,-29],['g',-11,0,11,0],['d',-11,29,11,29],['b',15,-24,15,-5],['c',15,4,15,24],['f',-15,-24,-15,-5],['e',-15,5,-15,24]]){
   let p=path(z=>{z.moveTo(X,Y);z.lineTo(X1,Y1)});
   if(d.includes(k)){
    line(p,red?'#ff380932':'#feb22826',10);
    line(p,col,5.5);line(p,red?'#ffc452':'#ffffff',2)
   }else line(p,'#aabaff16',4.8)
  }
  c.restore()
 }
 oval(22,28,3.8,3.8,col);
 c.restore()
}
function timer(c,t){
 let k=ramp(t,1.74,2.17)-ramp(t,5.79,6.13);
 if(k<=0)return;
 const {linear,radial,line,oval,flare}=brushes(c);
 let y=158-82*(1-k),red=t>=zero-1,pulse=peak(t,zero,.24)+peak(t,zero-1,.16)*.6;
 coords(c,360,y,0,1+.11*pulse);
 c.globalAlpha*=k;
 let col=red?'#ff471b':color;
 flare(0,0,235,143,col+'50',col+'00');
 rect(c,-139,-67,278,134,26,linear(0,-74,0,79,col,'#101b41',col));
 rect(c,-136,-64,272,128,23,'#031129');
 rect(c,-131,-59,262,116,18,linear(0,-65,0,69,'#112552','#030d1c','#021122'));
 for(let i=0;i<28;i++)rect(c,-117+i*8.42,44,6,4,1,i<28*sat((zero-t)/3.56)?col:'#51607755');
 for(let i=0;i<3;i++){
  for(let s of [-1,1]){coords(c,s*(155+i*19),0,0,s,1);line('M8 -24 L0 0 L8 24',red?'#ff5736':color,7);c.restore()}
 }
 digits(c,t,0,-6,1.21,red);
 c.restore()
}

// @art view
function ui(c,t,amount,pressed=0){
 const {linear,oval,fill,flare,line}=brushes(c);
 const Y=(a,b,...v)=>linear(0,a,0,b,...v),B=(x,d)=>smooth(1-abs(t-x)/d);
 function label(str,y,size,col,width=1,w=635){
 c.save();c.direction=textDirection;c.font=awardFont(size);c.textAlign='center';c.textBaseline='alphabetic';let b=c.measureText(str);
 c.translate(360,y+(b.actualBoundingBoxAscent-b.actualBoundingBoxDescent)/2);
 c.scale(min(1,w/b.width),1);c.fillStyle=c.strokeStyle=col;c.lineWidth=width;if(width)c.strokeText(str,0,0);c.fillText(str,0,0);c.restore()
 }
 const appear=ramp(t,win+.046,win+.356);if(!appear)return; c.save();c.globalAlpha*=appear;
 let dusk=linear(0,0,0,514,'#021633fb','#03152eea',[.64,'#051b3a85'],'#03112700');
 c.fillStyle=dusk;c.fillRect(0,0,720,514);
 const phrase=localizedPhrase;
 const shadow=['#052043','#051a39','#4e2114'][variant],zw=(.4+.6*appear)+.077*B(win+.26,.261);
 c.save();c.translate(360,241);c.scale(zw,zw);c.translate(-360,-241);
 label(headline,164,69,shadow,6);
 label(headline,158,69,'#fffef6',2.7);
 const size=min(110,115*12/(phrase.length+.1));
 label(phrase,274,size,shadow,13,620);
 label(phrase,270,size,'#783215',7,620);
 label(phrase,266,size,'#c65b05',6.1,620);
 label(phrase,261,size,Y(-size*.43,size*.31,'#fffcd0','#ffe778','#ffc228'),4.5,620);
 c.restore();
 c.save();c.font=awardFont(size);
 let ww=min(620,c.measureText(phrase).width);
 gleam(c,360-ww*.5+11,240,15*B(.76,.45)+18*B(8.41,.38));
 gleam(c,360+ww*.5-9,230,17*B(9.17,.47)+16*B(1.31,.53));c.restore();
 c.restore()
}
function paint(c,t,amount,pressed=0){
 c.save();let z=c.canvas.width/720;c.scale(z,z);c.lineJoin=c.lineCap='round';
 c.save();
 const shot=alt&&t>=4.61666&&t<5.03333;
 if(shot){
  const m=camera(t),s=sizeRem(m,t),o=s.o;
  let [x,y]=point(360,780,m.r,1,...point(s.x,s.y,s.ang,s.z,o.look.hx,o.look.hy*s.squash));
  let a=2.26+.51*ramp(t,4.6,5.08);
  c.translate(338+23*ramp(t,4.6,5.08),744);c.scale(a,a);c.translate(-x,-y)
 }
 scenery(c,t);c.restore();
 const {linear,radial,flare}=brushes(c);
 if(shot){
   c.fillStyle=radial(360,723,969,'#08143200',[.26,'#08143200'],[.6,'#01111f79'],'#031323aa');c.fillRect(0,0,720,1560);
   flare(610,543,441,6,'#ffffcd67','#ffe62900');flare(570,543,146,102,'#fbeaaf55','#f3ab3600')
 }
 c.fillStyle=linear(0,0,0,408,"#04143086","#02214361","#051f3811","#001a3a00");c.fillRect(0,0,720,408);timer(c,t);ui(c,t,amount,pressed);c.restore()
}



return paint;
};
