// @ts-nocheck
// Mesin gambar film "Feedforward: Detektif -> Arsitek".
// Kode ini sama dengan yang dipakai untuk merender MP4 final (canvas 2D, 1920x1080).
// renderFrame(ctx, t) menggambar satu frame pada detik t; tidak menyimpan status antar-frame,
// jadi aman untuk render paralel Remotion.

const W=1920,H=1080, TAU=Math.PI*2;
let M=null;
let g=null;
const mk=()=>{const c=document.createElement('canvas'); c.width=W; c.height=H; return c;};
const CA=mk(), CB=mk(), CO=mk(); const XA=CA.getContext('2d'), XB=CB.getContext('2d'), XO=CO.getContext('2d');
function withCtx(ctx,fn){ const old=g; g=ctx; g.setTransform(1,0,0,1,0,0); g.globalAlpha=1; g.globalCompositeOperation='source-over'; g.filter='none'; g.clearRect(0,0,W,H); fn(); g.setTransform(1,0,0,1,0,0); g=old; }
let seed=1; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647; const R=(a,b)=>a+rnd()*(b-a);
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const P=(t,t0,d=.4)=>clamp((t-t0)/d);
const eo=x=>1-Math.pow(1-x,3), eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const ob=x=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2);};
const lerp=(a,b,p)=>a+(b-a)*p;
const SS=[0.25,1.95,5.14,6.84,8.05,9.02,10.35,13.56,18.02,20.45,21.05,22.05,23.03,25.01,27.73,33.4,37.24,39.25,41.59,44.65,46.33,48.25,49.53,51.62,52.45,53.85,55.51,60.09,64.7,67.26,69.85,70.78,71.65,72.05,72.85,73.96,78.59,82.19,87.85,89.04,90.89,96.52,98.38,102.72,103.97,105.45,107.98,110.61,112.05,113.44,115.06,118.45,120.54,125.93,128.65,131.29,135.85,137.25,139.26,141.78,145.4,148.24,149.25,150.67,151.85,153.49,156.34,156.85,157.25,160.28,163.83,166.85,167.52,169.76,173.4,176.01,180.16,181.28,184.65,186.94];
const C=i=>SS[i];
const LOGO=new Image();
let SUBS=[];
const ev=(...a)=>{};

// ---------------- fixed layers ----------------
function logo(t){ g.save(); g.globalAlpha=clamp(t/0.3); g.drawImage(LOGO,W-60-223,60,223,78); g.restore(); }
function subtitle(t){
  const s=SUBS.find(s=>t>=s[0]&&t<s[1]); if(!s) return; const src=s[2];
  const runs=src.split(/(\*[^*]+\*)/).filter(Boolean).map(s=>s.startsWith('*')?[s.slice(1,-1),true]:[s,false]);
  const f=it=>`${it?'italic ':''}600 34px Poppins`; let tw=0; runs.forEach(([s,it])=>{g.font=f(it); tw+=g.measureText(s).width;});
  let x=960-tw/2; g.save(); g.textBaseline='alphabetic'; g.lineJoin='round'; g.textAlign='left';
  for(const [s,it] of runs){ g.font=f(it);
    g.save(); g.shadowColor='rgba(0,0,0,.4)'; g.shadowOffsetY=2; g.shadowBlur=4; g.strokeStyle='#000'; g.lineWidth=6; g.strokeText(s,x,1000); g.restore();
    g.fillStyle='#fff'; g.fillText(s,x,1000); x+=g.measureText(s).width; }
  g.restore();
}

// ---------------- textures (pre-rendered once) ----------------
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hex(a),B=hex(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');};
const dark=(c,t)=>mix(c,'#000000',t), light=(c,t)=>mix(c,'#ffffff',t);
let PAT={}, CORK, BP, BLINDS, GRAINS=[], BRICK, SHELF;
function mkPat(w,h,fn){ const c=document.createElement('canvas'); c.width=w; c.height=h; fn(c.getContext('2d'),w,h); return c.getContext('2d').createPattern(c,'repeat'); }
function build(){
  seed=3;
  PAT.cork=mkPat(300,300,(x,w,h)=>{ for(let k=0;k<9000;k++){ const r=R(.5,3.2); x.fillStyle=rnd()<.55?`rgba(90,50,20,${R(.15,.5)})`:`rgba(240,200,140,${R(.15,.45)})`; x.beginPath(); x.arc(R(0,w),R(0,h),r,0,TAU); x.fill(); } });
  PAT.paper=mkPat(200,200,(x,w,h)=>{ for(let k=0;k<2500;k++){ x.fillStyle=`rgba(${rnd()<.5?'80,70,50':'255,255,255'},${R(.03,.1)})`; x.fillRect(R(0,w),R(0,h),R(1,2.5),R(1,2.5)); } });
  // cork board
  CORK=mk(); { const x=CORK.getContext('2d'); x.fillStyle='#B07A47'; x.fillRect(0,0,W,H); x.fillStyle=PAT.cork; x.fillRect(0,0,W,H);
    seed=5; for(let k=0;k<14;k++){ const gx=R(0,W),gy=R(0,H),gr=x.createRadialGradient(gx,gy,10,gx,gy,R(120,300)); gr.addColorStop(0,'rgba(70,40,15,.18)'); gr.addColorStop(1,'rgba(70,40,15,0)'); x.fillStyle=gr; x.fillRect(0,0,W,H);} }
  // blueprint
  BP=mk(); { const x=BP.getContext('2d'); x.fillStyle='#1F4F8F'; x.fillRect(0,0,W,H);
    const gr=x.createRadialGradient(960,480,200,960,540,1200); gr.addColorStop(0,'rgba(80,140,220,.35)'); gr.addColorStop(1,'rgba(5,20,50,.4)'); x.fillStyle=gr; x.fillRect(0,0,W,H);
    x.strokeStyle='rgba(220,235,255,.10)'; x.lineWidth=1; for(let i=0;i<W;i+=24){ x.beginPath(); x.moveTo(i,0); x.lineTo(i,H); x.stroke(); } for(let i=0;i<H;i+=24){ x.beginPath(); x.moveTo(0,i); x.lineTo(W,i); x.stroke(); }
    x.strokeStyle='rgba(220,235,255,.22)'; x.lineWidth=1.5; for(let i=0;i<W;i+=120){ x.beginPath(); x.moveTo(i,0); x.lineTo(i,H); x.stroke(); } for(let i=0;i<H;i+=120){ x.beginPath(); x.moveTo(0,i); x.lineTo(W,i); x.stroke(); }
    x.fillStyle=PAT.paper; x.globalAlpha=.6; x.fillRect(0,0,W,H); x.globalAlpha=1;
    x.globalAlpha=.12; x.strokeStyle='#C9A56A'; x.lineWidth=10; x.beginPath(); x.arc(1760,940,70,0,TAU); x.stroke(); x.globalAlpha=1; }
  // venetian blinds shadow
  BLINDS=mk(); { const x=BLINDS.getContext('2d'); x.filter='blur(10px)'; x.fillStyle='rgba(15,10,30,1)'; x.translate(960,540); x.rotate(-.28); for(let y=-1400;y<1400;y+=92) x.fillRect(-1600,y,3200,46); }
  // grain frames
  for(let k=0;k<4;k++){ const c=mk(), x=c.getContext('2d'); seed=77+k*13; for(let i=0;i<14000;i++){ x.fillStyle=rnd()<.5?'rgba(0,0,0,.13)':'rgba(255,255,255,.09)'; x.fillRect(rnd()*W,rnd()*H,1.7,1.7);} for(let i=0;i<3;i++){ x.fillStyle='rgba(255,255,255,.10)'; x.fillRect(R(0,W),0,1.2,H);} GRAINS.push(c); }
  // brick wall (night)
  BRICK=mk(); { const x=BRICK.getContext('2d'); x.fillStyle='#2A2230'; x.fillRect(0,0,W,H); seed=9;
    for(let r=0;r<H/48+1;r++) for(let c=-1;c<W/120+1;c++){ const bx=c*120+(r%2)*60, by=r*48; x.fillStyle=mix('#4A3236','#5E3E3A',rnd()); x.fillRect(bx+3,by+3,114,42); x.fillStyle='rgba(0,0,0,.15)'; x.fillRect(bx+3,by+36,114,9); }
    x.fillStyle=PAT.paper; x.globalAlpha=.5; x.fillRect(0,0,W,H); x.globalAlpha=1; }
  // warehouse shelves (sepia night)
  SHELF=mk(); { const x=SHELF.getContext('2d'); x.fillStyle='#2B231C'; x.fillRect(0,0,W,H); seed=21;
    for(let row=0;row<4;row++){ const y=60+row*190; x.fillStyle='#5A4636'; x.fillRect(0,y+170,W,14);
      for(let bx=10;bx<W;){ const w=R(110,220),h=R(90,165); x.fillStyle=mix('#8C6A48','#A88360',rnd()); x.fillRect(bx,y+170-h,w,h); x.fillStyle='rgba(220,190,140,.5)'; x.fillRect(bx+w/2-12,y+170-h,24,h*.45); x.fillStyle='rgba(30,20,10,.5)'; x.font='700 22px Kalam'; x.fillText(['STOK','MIE','RAK 3','SABUN','SNACK',''][Math.floor(rnd()*6)],bx+12,y+170-h*.25); bx+=w+R(6,16);} }
    for(let px=0;px<W;px+=480){ x.fillStyle='#3E3026'; x.fillRect(px,0,22,H); } }
}

// ---------------- shared look helpers ----------------
function cork(){ g.drawImage(CORK,0,0); }
function bp(){ g.drawImage(BP,0,0); }
function blinds(a=.4,t=0){ g.save(); g.globalCompositeOperation='multiply'; g.globalAlpha=a; g.drawImage(BLINDS,Math.sin(t*.3)*10,0); g.restore(); }
function grain(t,a=1){ g.save(); g.globalAlpha=a; g.drawImage(GRAINS[Math.floor(t*12)%4],0,0); g.restore(); }
function vignette(a=.55,col='8,5,15'){ const v=g.createRadialGradient(960,520,330,960,540,1200); v.addColorStop(0,`rgba(${col},0)`); v.addColorStop(1,`rgba(${col},${a})`); g.fillStyle=v; g.fillRect(0,0,W,H); }
function sepia(a=.7){ g.save(); g.globalCompositeOperation='saturation'; g.globalAlpha=a; g.fillStyle='#808080'; g.fillRect(0,0,W,H); g.globalCompositeOperation='multiply'; g.globalAlpha=a*.85; g.fillStyle='#E2C391'; g.fillRect(0,0,W,H); g.restore(); }
function noirLook(t,o={}){ blinds(o.blinds??.38,t); if(o.sepia) sepia(o.sepia); vignette(o.vig??.6); grain(t,o.grain??1); }
function cam(z,cx=960,cy=540,dx=0,dy=0,rot=0){ g.translate(960+dx,540+dy); g.rotate(rot); g.scale(z,z); g.translate(-cx,-cy); }
function shake(t,t0,amp=10,d=.3){ const p=P(t,t0,d); if(p<=0||p>=1) return [0,0]; const k=(1-p)*amp; return [Math.sin(t*90)*k,Math.cos(t*73)*k]; }
function pinAt(x,y,col='#C8372D',sc=1){ g.save(); g.shadowColor='rgba(0,0,0,.45)'; g.shadowBlur=6; g.shadowOffsetY=4; const gr=g.createRadialGradient(x-4,y-4,1,x,y,14*sc); gr.addColorStop(0,light(col,.5)); gr.addColorStop(1,col); g.fillStyle=gr; g.beginPath(); g.arc(x,y,13*sc,0,TAU); g.fill(); g.restore(); }
// item appears pinned: drop scale 1.25->1, alpha in; returns false if not yet
function pinned(t,t0,x,y,rot,fn,o={}){ if(t<t0) return false; const p=P(t,t0,.22), s=1+(1-eo(p))*.25;
  g.save(); g.translate(x,y); g.rotate(rot); g.scale(s,s); g.globalAlpha*=clamp(p*3); fn(); g.restore(); if(o.pin!==false&&p>=.9) pinAt(x+(o.px||0),y+(o.py??-((o.h||200)/2)+14),o.pinCol); if(!o.silent) once(t0,'pin'); return true; }
const ONCE=new Set(); function once(t0,k){ const key=k+t0; if(!ONCE.has(key)){ ONCE.add(key); ev(t0,k);} }
function paper(w,h,col='#F2EEE4'){ g.save(); g.shadowColor='rgba(0,0,0,.45)'; g.shadowBlur=14; g.shadowOffsetY=8; g.fillStyle=col; g.fillRect(-w/2,-h/2,w,h); g.restore(); g.save(); g.fillStyle=PAT.paper; g.fillRect(-w/2,-h/2,w,h); g.restore(); }
function typed(text,t,t0,cps=30){ if(t<t0) return ''; return text.slice(0,Math.floor((t-t0)*cps)); }
function txt(s,x,y,font,col='#1E1A18',align='left',base='alphabetic'){ g.save(); g.font=font; g.fillStyle=col; g.textAlign=align; g.textBaseline=base; g.fillText(s,x,y); g.restore(); }
function card(w,h,lines,font,lh,o={}){ paper(w,h,o.bg); if(o.title){ txt(o.title,-w/2+28,-h/2+44,'30px Elite',o.tcol||'#8E2B22'); }
  lines.forEach((l,i)=>txt(l,-w/2+28,-h/2+(o.title?100:62)+i*lh,font,o.col||'#1E1A18')); }
function polaroid(w,h,cap,photo){ paper(w,h); g.save(); g.beginPath(); g.rect(-w/2+16,-h/2+16,w-32,h-90); g.clip(); g.fillStyle='#2B2B33'; g.fillRect(-w/2,-h/2,w,h); photo(-w/2+16,-h/2+16,w-32,h-90); g.restore(); if(cap) txt(cap,0,h/2-28,'30px Elite','#1E1A18','center'); }
function stringLine(a,b,p=1,col='#B3221B'){ if(p<=0) return; const mx=(a[0]+b[0])/2, my=(a[1]+b[1])/2+30; g.save(); g.strokeStyle=col; g.lineWidth=4; g.shadowColor='rgba(0,0,0,.35)'; g.shadowBlur=4; g.shadowOffsetY=3; g.beginPath(); g.moveTo(...a);
  const N=24; for(let i=1;i<=Math.ceil(N*p);i++){ const u=Math.min(i/N,p); const x=(1-u)*(1-u)*a[0]+2*(1-u)*u*mx+u*u*b[0], y=(1-u)*(1-u)*a[1]+2*(1-u)*u*my+u*u*b[1]; g.lineTo(x,y);} g.stroke(); g.restore(); }
function stamp(t,t0,x,y,text,rot,fs=80,col='#C8372D'){ if(t<t0) return; const p=P(t,t0,.16), s=lerp(1.7,1,eo(p)); once(t0,'stamp');
  g.save(); g.translate(x,y); g.rotate(rot); g.scale(s,s); g.globalAlpha=clamp(p*2)*.88; g.font=`${fs}px "Archivo Black"`; const w=g.measureText(text).width;
  g.strokeStyle=col; g.lineWidth=fs*.09; g.strokeRect(-w/2-26,-fs*.78,w+52,fs*1.34); g.fillStyle=col; g.textAlign='center'; g.textBaseline='middle'; g.fillText(text,0,-fs*.06);
  g.globalCompositeOperation='destination-out'; seed=Math.round(x*7+y); for(let k=0;k<200;k++){ g.globalAlpha=R(.2,.7); g.fillRect(R(-w/2-30,w/2+30),R(-fs,fs*.7),R(2,7),R(1,3)); } g.restore(); }
function chalk(t,x,y,fs,rot=0,col='#F4F8FF',align='left',font='Kalam'){ g.save(); g.translate(x,y); g.rotate(rot); g.font=`700 ${fs}px ${font}`; g.fillStyle=col; g.textAlign=align; g.textBaseline='middle'; g.fillText(t,0,0); g.restore(); }
function chalkIn(t,t0,s,x,y,fs,rot=0,col='#F4F8FF',align='left',cps=34){ if(t<t0) return; if(P(t,t0,.01)>0) once(t0,'chalk'); chalk(typed(s,t,t0,cps),x,y,fs,rot,col,align); }
function line(pts,col,w,p=1,dash){ g.save(); g.strokeStyle=col; g.lineWidth=w; g.lineCap='round'; g.lineJoin='round'; if(dash) g.setLineDash(dash);
  let L=0; for(let i=1;i<pts.length;i++) L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); let rem=L*p; g.beginPath(); g.moveTo(...pts[0]);
  for(let i=1;i<pts.length&&rem>0;i++){ const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); const u=Math.min(1,rem/d); g.lineTo(lerp(pts[i-1][0],pts[i][0],u),lerp(pts[i-1][1],pts[i][1],u)); rem-=d; } g.stroke(); g.restore(); }
function dim(x1,y1,x2,y2,label,p=1){ if(p<=0) return; const xe=lerp(x1,x2,p), ye=lerp(y1,y2,p); g.save(); g.strokeStyle='#E8F0FF'; g.fillStyle='#E8F0FF'; g.lineWidth=2; g.beginPath(); g.moveTo(x1,y1); g.lineTo(xe,ye); g.stroke(); const a=Math.atan2(y2-y1,x2-x1);
  for(const [px,py,d] of [[x1,y1,1],[xe,ye,-1]]){ g.beginPath(); g.moveTo(px-Math.sin(a)*14,py+Math.cos(a)*14); g.lineTo(px+Math.sin(a)*14,py-Math.cos(a)*14); g.stroke(); }
  if(label&&p>.6){ g.globalAlpha=clamp((p-.6)*3); g.font='700 22px "Space Grotesk"'; g.textAlign='center'; g.fillText(label,(x1+x2)/2,(y1+y2)/2-12);} g.restore(); }

// ---------------- characters ----------------
// noir person, 3/4 front, origin = feet. o: role, armR (rad from down), head (tilt), mood, look, seated
const PAL={leader:{skin:'#C49A78',hair:'#1A1512',shirt:'#DAD3C4',shirtD:'#B4AB99',pants:'#2E2A30',tie:'#8E2B22'},
           staff:{skin:'#A77B5A',hair:'#16110E',shirt:'#5D7FA6',shirtD:'#4A6788',pants:'#2E2A30',vest:'#C9A04A'},
           young:{skin:'#B88A68',hair:'#1A1512',shirt:'#8EA6BF',shirtD:'#738BA4',pants:'#34303A'}};
function person(x,y,s,role,o={}){
  const c=PAL[role], f=o.face||1; g.save(); g.translate(x,y); g.scale(s*f,s);
  const rr=(x,y,w,h,r,col)=>{g.beginPath(); g.roundRect(x,y,w,h,r); g.fillStyle=col; g.fill();};
  if(!o.bust){ rr(-46,-250,40,250,16,c.pants); rr(6,-250,40,250,16,c.pants); rr(-58,-16,58,22,10,'#151215'); rr(4,-16,62,22,10,'#151215'); }
  const arm=(sx,ang,col,hand=true)=>{ g.save(); g.translate(sx,-470); g.rotate(ang); rr(-19,-8,38,178,18,col); if(hand){ g.beginPath(); g.arc(0,178,21,0,TAU); g.fillStyle=c.skin; g.fill(); } g.restore(); };
  arm(-64,o.armL??.12,c.shirtD);
  g.beginPath(); g.moveTo(-78,-500); g.lineTo(78,-500); g.lineTo(92,-240); g.lineTo(-92,-240); g.closePath(); const tg=g.createLinearGradient(-92,0,92,0); tg.addColorStop(0,dark(c.shirt,.25)); tg.addColorStop(.6,c.shirt); tg.addColorStop(1,light(c.shirt,.15)); g.fillStyle=tg; g.fill();
  if(c.vest){ g.fillStyle=c.vest; g.beginPath(); g.moveTo(-80,-478); g.lineTo(-20,-478); g.lineTo(-28,-244); g.lineTo(-90,-244); g.fill(); g.beginPath(); g.moveTo(80,-478); g.lineTo(20,-478); g.lineTo(28,-244); g.lineTo(90,-244); g.fill(); }
  if(c.tie){ g.fillStyle=c.tie; g.beginPath(); g.moveTo(-10,-492); g.lineTo(10,-492); g.lineTo(15,-340); g.lineTo(0,-322); g.lineTo(-15,-340); g.fill(); }
  rr(-18,-540,36,52,10,dark(c.skin,.15));
  g.save(); g.translate(0,-610); g.rotate(o.head||0); if(o.headDown) g.translate(0,o.headDown*14);
  const hg=g.createRadialGradient(20,-25,10,0,0,90); hg.addColorStop(0,light(c.skin,.12)); hg.addColorStop(1,dark(c.skin,.12)); g.fillStyle=hg; g.beginPath(); g.ellipse(0,0,74,84,0,0,TAU); g.fill();
  g.fillStyle=dark(c.skin,.2); g.beginPath(); g.ellipse(-72,8,14,22,0,0,TAU); g.ellipse(72,8,14,22,0,0,TAU); g.fill();
  if(o.hat==='detective'){ g.fillStyle='#1E1A1E'; g.beginPath(); g.ellipse(0,-54,128,24,0,0,TAU); g.fill(); g.beginPath(); g.moveTo(-74,-56); g.quadraticCurveTo(-66,-150,0,-148); g.quadraticCurveTo(66,-150,74,-56); g.fill(); g.fillStyle='#5A2A22'; g.fillRect(-72,-84,144,18); }
  else if(o.hat==='cap'){ g.fillStyle='#1B2238'; g.beginPath(); g.ellipse(0,-50,82,58,0,Math.PI,0); g.fill(); g.beginPath(); g.ellipse(14,-46,96,18,0,0,TAU); g.fill(); g.fillStyle='#C9A04A'; g.beginPath(); g.arc(0,-82,11,0,TAU); g.fill(); }
  else { g.fillStyle=c.hair; g.beginPath(); g.ellipse(0,-30,78,62,0,Math.PI,0); g.quadraticCurveTo(40,-40,-78,-24); g.fill(); }
  const lk=(o.look||0)*10, m=o.mood||'calm';
  g.fillStyle='#16110E'; g.beginPath(); g.arc(-26+lk,0,7,0,TAU); g.arc(26+lk,0,7,0,TAU); g.fill();
  g.strokeStyle='#16110E'; g.lineWidth=5; g.lineCap='round'; g.beginPath();
  if(m==='annoyed'){ g.moveTo(-44,-30); g.lineTo(-12,-20); g.moveTo(44,-30); g.lineTo(12,-20); g.moveTo(-18,42); g.lineTo(18,40); }
  else if(m==='nervous'){ g.moveTo(-42,-22); g.lineTo(-12,-30); g.moveTo(42,-22); g.lineTo(12,-30); g.moveTo(-20,44); for(let i=1;i<=4;i++) g.lineTo(-20+i*10,44+(i%2?-6:0)); }
  else if(m==='smile'){ g.moveTo(-40,-26); g.lineTo(-14,-28); g.moveTo(40,-26); g.lineTo(14,-28); g.moveTo(-22,34); g.quadraticCurveTo(0,56,22,34); }
  else if(m==='talk'){ g.moveTo(-40,-24); g.lineTo(-14,-26); g.moveTo(40,-24); g.lineTo(14,-26); g.stroke(); g.beginPath(); g.fillStyle='#4A1C16'; g.ellipse(0,42,14,8+Math.abs(Math.sin((o.t||0)*18))*8,0,0,TAU); g.fill(); g.beginPath(); }
  else if(m==='sad'){ g.moveTo(-40,-20); g.lineTo(-14,-30); g.moveTo(40,-20); g.lineTo(14,-30); g.moveTo(-18,46); g.quadraticCurveTo(0,34,18,46); }
  else { g.moveTo(-40,-26); g.lineTo(-14,-26); g.moveTo(40,-26); g.lineTo(14,-26); g.moveTo(-16,40); g.lineTo(16,40); }
  g.stroke();
  if(o.sweat){ g.fillStyle='rgba(190,225,245,.9)'; g.beginPath(); g.moveTo(66,-50); g.quadraticCurveTo(80,-26,66,-18); g.quadraticCurveTo(52,-26,66,-50); g.fill(); }
  g.restore();
  arm(64,o.armR??-.12,c.shirt);
  if(o.prop) { g.save(); g.translate(64,-470); g.rotate(o.armR??-.12); g.translate(0,178); o.prop(); g.restore(); }
  g.restore();
}
// satpam (night guard)
function satpam(x,y,s,o={}){
  g.save(); g.translate(x,y); g.scale(s*(o.face||1),s);
  const rr=(x,y,w,h,r,col)=>{g.beginPath(); g.roundRect(x,y,w,h,r); g.fillStyle=col; g.fill();};
  rr(-50,-250,44,250,16,'#1B2238'); rr(6,-250,44,250,16,'#1B2238'); rr(-60,-16,62,22,10,'#0E0E12'); rr(4,-16,64,22,10,'#0E0E12');
  const arm=(sx,ang,hand)=>{ g.save(); g.translate(sx,-470); g.rotate(ang); rr(-21,-8,42,180,20,'#26304F'); g.beginPath(); g.arc(0,180,22,0,TAU); g.fillStyle='#B48A66'; g.fill(); if(hand) hand(); g.restore(); };
  arm(-70,o.armL??.1);
  g.beginPath(); g.moveTo(-86,-505); g.lineTo(86,-505); g.lineTo(96,-240); g.lineTo(-96,-240); g.closePath(); const tg=g.createLinearGradient(-96,0,96,0); tg.addColorStop(0,'#1C2440'); tg.addColorStop(.6,'#2C3758'); tg.addColorStop(1,'#3A4670'); g.fillStyle=tg; g.fill();
  g.fillStyle='#C9A04A'; g.beginPath(); g.moveTo(30,-450); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, r=i%2?7:16; g.lineTo(44+Math.cos(a)*r,-440+Math.sin(a)*r);} g.fill();
  g.fillStyle='#0E0E12'; g.fillRect(-96,-270,192,22);
  rr(-18,-545,36,52,10,'#94704F');
  g.save(); g.translate(0,-615);
  const hg=g.createRadialGradient(20,-25,10,0,0,90); hg.addColorStop(0,'#C49A78'); hg.addColorStop(1,'#8E6A4C'); g.fillStyle=hg; g.beginPath(); g.ellipse(0,0,76,84,0,0,TAU); g.fill();
  g.fillStyle='#1B2238'; g.beginPath(); g.ellipse(0,-50,86,60,0,Math.PI,0); g.fill(); g.beginPath(); g.ellipse(16,-44,104,18,0,0,TAU); g.fill(); g.fillStyle='#C9A04A'; g.beginPath(); g.arc(0,-84,12,0,TAU); g.fill();
  g.fillStyle='#16110E'; const m=o.mood||'stern'; g.beginPath(); g.arc(-26,2,7,0,TAU); g.arc(26,2,7,0,TAU); g.fill();
  g.strokeStyle='#16110E'; g.lineWidth=6; g.lineCap='round'; g.beginPath();
  if(m==='smile'){ g.moveTo(-42,-22); g.lineTo(-14,-24); g.moveTo(42,-22); g.lineTo(14,-24); g.moveTo(-22,36); g.quadraticCurveTo(0,56,22,36); }
  else if(m==='angry'){ g.moveTo(-46,-32); g.lineTo(-12,-16); g.moveTo(46,-32); g.lineTo(12,-16); g.moveTo(-20,42); g.lineTo(20,42); }
  else { g.moveTo(-44,-26); g.lineTo(-12,-20); g.moveTo(44,-26); g.lineTo(12,-20); g.moveTo(-18,42); g.lineTo(18,42); }
  g.stroke(); g.fillStyle='#16110E'; g.beginPath(); g.ellipse(0,26,30,9,0,0,TAU); g.fill();
  g.restore();
  arm(70,o.armR??-.1,o.hand);
  g.restore();
}
function flashlight(){ g.fillStyle='#3A3A44'; g.fillRect(-12,160,24,60); g.fillStyle='#C9CED6'; g.fillRect(-16,214,32,14); }
// blueprint line figure
function lineFig(x,y,s,o={}){ g.save(); g.translate(x,y); g.scale(s*(o.face||1),s); g.strokeStyle=o.col||'#F4F8FF'; g.fillStyle=o.col||'#F4F8FF'; g.lineWidth=5/s; g.lineCap='round'; g.lineJoin='round';
  const p=o.p??1; g.globalAlpha*=clamp(p*2);
  g.save(); g.translate(0,-330); g.rotate(o.head||0); g.beginPath(); g.arc(0,0,46,0,TAU*Math.min(1,p*1.3)); g.stroke();
  if(o.helmet){ g.fillStyle='#F6C945'; g.beginPath(); g.arc(0,-12,52,Math.PI,0); g.closePath(); g.fill(); g.fillRect(-62,-16,124,10); g.fillStyle=o.col||'#F4F8FF'; }
  if(o.face!==0){ g.beginPath(); g.arc(14,6,4,0,TAU); g.arc(-12,6,4,0,TAU); g.fill(); g.beginPath(); if(o.mood==='sad') { g.arc(0,34,14,1.2*Math.PI,1.8*Math.PI); } else g.arc(0,16,15,.2*Math.PI,.8*Math.PI); g.stroke(); }
  g.restore();
  line([[-60,-270],[60,-270],[72,-110],[-72,-110],[-60,-270]],o.col||'#F4F8FF',5/s,clamp(p*1.5-.2));
  line([[-40,-110],[-44,0]],o.col||'#F4F8FF',5/s,clamp(p*2-1)); line([[40,-110],[44,0]],o.col||'#F4F8FF',5/s,clamp(p*2-1));
  const ar=o.arm||'down'; const R1=ar==='reach'?[[60,-262],[150,-200],[200,-160]]:ar==='hug'?[[60,-262],[150,-300],[260,-280]]:ar==='point'?[[60,-262],[170,-290],[260,-300]]:[[60,-262],[92,-150],[96,-60]];
  line(R1,o.col||'#F4F8FF',5/s,clamp(p*2-1)); line([[-60,-262],[-92,-150],[-96,-60]],o.col||'#F4F8FF',5/s,clamp(p*2-1));
  g.restore(); }
// detective hat & helmet icons
function detHat(x,y,s,col='#1E1A1E'){ g.save(); g.translate(x,y); g.scale(s,s); g.fillStyle=col; g.beginPath(); g.ellipse(0,0,150,30,0,0,TAU); g.fill(); g.beginPath(); g.moveTo(-88,-2); g.quadraticCurveTo(-80,-120,0,-118); g.quadraticCurveTo(80,-120,88,-2); g.fill(); g.fillStyle='#5A2A22'; g.fillRect(-86,-36,172,22); g.restore(); }
function helmet(x,y,s){ g.save(); g.translate(x,y); g.scale(s,s); g.fillStyle='#F6C945'; g.beginPath(); g.moveTo(-110,0); g.quadraticCurveTo(-100,-130,0,-130); g.quadraticCurveTo(100,-130,110,0); g.closePath(); g.fill(); g.fillStyle='#E0A21E'; g.fillRect(-150,-8,300,20); g.fillRect(-12,-128,24,120); g.restore(); }

// ===================================================== SCENES
// office photo content (noir), drawn full-frame
function officeScene(t){
  g.drawImage(SHELF,0,0); g.fillStyle='rgba(20,15,10,.35)'; g.fillRect(0,0,W,H);
  // window with blinds light
  g.fillStyle='#3B3A45'; g.fillRect(800,110,380,330); g.fillStyle='#A9A28E'; for(let i=0;i<7;i++) g.fillRect(810,120+i*46,360,28);
  // desk
  g.fillStyle='#3A2A1E'; g.fillRect(180,640,1100,60); g.fillStyle='#2A1E15'; g.fillRect(220,700,40,320); g.fillRect(1200,700,40,320);
  // lamp glow
  const lg=g.createRadialGradient(420,560,20,420,640,420); lg.addColorStop(0,'rgba(255,220,150,.55)'); lg.addColorStop(1,'rgba(255,220,150,0)'); g.fillStyle=lg; g.fillRect(0,200,1000,700);
  g.fillStyle='#1E1A18'; g.beginPath(); g.moveTo(360,520); g.lineTo(480,520); g.lineTo(450,470); g.lineTo(390,470); g.fill(); g.fillRect(414,520,10,120); g.fillRect(380,630,80,12);
  // report on desk
  if(t>C(1)){ const p=P(t,C(1),.3); g.save(); g.globalAlpha=p; g.translate(700,628); g.rotate(-.05); g.fillStyle='#EDE4CF'; g.fillRect(-120,-26,240,40); g.fillStyle='#8E2B22'; g.font='700 22px Kalam'; g.fillText('SELISIH',-100,0); g.restore(); }
  // leader seated (left, behind desk), staff standing right
  const talkL = t>C(2)&&t<C(4);
  person(620,1020,1.0,'leader',{bust:false,armR:t>C(3)?-1.15:-.5,mood:t>C(5)?'annoyed':(talkL?'talk':'calm'),t,look:1});
  g.fillStyle='#3A2A1E'; g.fillRect(180,640,1100,60);
  const stTalk=t>C(5)&&t<C(7);
  person(1500,1050,1.05,'staff',{face:-1,mood:stTalk?'talk':(t>C(4)?'nervous':'calm'),t,armR:stTalk?-.6-Math.sin(t*6)*.25:-.1,look:1,sweat:t>C(4)});
  // excuse strips flying out from the staff
  const ex=['"Kemarin itu..."','"Sebenarnya..."','"Soalnya..."','"Bukan gitu, Pak..."','"Tapi kan..."','"Situasinya..."'];
  ex.forEach((e,i)=>{ const t0=C(5)+i*.45; if(t<t0) return; const p=eo(P(t,t0,.6)); const x=lerp(1400,560+i*90,p), y=lerp(420,200+(i%3)*70,p);
    g.save(); g.translate(x,y); g.rotate(lerp(.4,(i%2?-.08:.06),p)); g.fillStyle='#F2EEE4'; g.shadowColor='rgba(0,0,0,.5)'; g.shadowBlur=10; g.shadowOffsetY=5; g.fillRect(-170,-30,340,60); g.shadowColor='transparent'; g.fillStyle='#1E1A18'; g.font='30px Elite'; g.textBaseline='middle'; g.fillText(e,-150,2); g.restore(); once(t0,'type'); });
}
function S1(t){
  cork();
  // case label
  pinned(t,0.3,330,150,-.02,()=>{ paper(480,80); txt(typed('BERKAS KASUS #128',t,.35,24),-210,14,'36px Elite'); },{h:80,pinCol:'#2B5DA8'});
  // the big polaroid with live office photo
  withCtx(XO,()=>officeScene(t));
  const PX=1000,PY=560,PW=1100,PH=740;
  // camera: 0-0.8 board, 0.8-2.2 push into photo, hold, 10.9-12 pull back
  const zin=eio(P(t,0.9,1.3)), zout=eio(P(t,10.9,1.1)); const k=zin*(1-zout);
  const photoW=PW-32, photoH=PH-90; const zFull=Math.max(W/photoW,H/photoH)*1.02; const z=lerp(1,zFull,k);
  const cx=lerp(960,PX,k), cy=lerp(540,PY-45,k);
  g.save(); cam(z,cx,cy);
  g.save(); g.translate(PX,PY); g.rotate(-.015*(1-k)); paper(PW,PH); g.save(); g.beginPath(); g.rect(-PW/2+16,-PH/2+16,photoW,photoH); g.clip(); g.drawImage(CO,-PW/2+16,-PH/2+16,photoW,photoH); g.restore();
  txt('Ruang evaluasi',0,PH/2-28,'32px Elite','#1E1A18','center'); g.restore();
  pinAt(PX,PY-PH/2+16);
  g.restore();
  stamp(t,12.0,PX+330,PY+230,'DEBAT',-.14,110);
  noirLook(t,{sepia:.25});
}
function S2(t){
  cork(); const [sx,sy]=shake(t,C(7)+3.2,6);
  g.save(); g.translate(sx,sy);
  pinned(t,C(7)+.1,420,330,-.05,()=>card(420,200,['ERROR'],'64px "Archivo Black"',0,{col:'#8E2B22',title:'Laporan:'}),{h:200});
  pinned(t,C(7)+1.4,460,720,.04,()=>card(460,200,['SELISIH','DATA'],'54px "Archivo Black"',56,{col:'#8E2B22'}),{h:200});
  stringLine([560,250],[1200,470],P(t,C(7)+2.3,.6)); stringLine([620,640],[1200,470],P(t,C(7)+2.6,.6));
  pinned(t,C(7)+3.2,1300,520,-.03,()=>{ paper(560,260,'#F2D24B'); txt('ADU',-240,-20,'90px "Archivo Black"'); txt('ARGUMEN',-240,80,'90px "Archivo Black"'); },{h:260});
  pinned(t,C(8)+.1,1460,200,.05,()=>card(400,140,['Maunya: kerjaan beres'],'700 34px Kalam',0,{bg:'#E9E1CC'}),{h:140});
  pinned(t,C(8)+1.2,860,880,-.04,()=>card(470,130,['Yang keluar: pembelaan diri'],'700 32px Kalam',0,{bg:'#E9E1CC',col:'#8E2B22'}),{h:130});
  g.restore();
  // lamp flicker
  const fl=(Math.sin(t*37)>.92&&t>C(7)+3)?.25:0; noirLook(t,{blinds:.4+fl,sepia:.2});
}
function S3(t){
  cork(); let sh=[0,0]; [C(9),C(10),C(11)].forEach(t0=>{ const s=shake(t,t0,12,.25); sh[0]+=s[0]; sh[1]+=s[1]; });
  g.save(); g.translate(...sh);
  const Q=[['"Bukan salah','saya, Pak."',C(9),520,380,-.06],['"Kemarin situasinya','begini, Bu."',C(10),1180,330,.05],['"Situasinya','begitu, Bu."',C(11),900,690,-.02]];
  for(const [a,b,t0,x,y,r] of Q){ if(t<t0) continue; const p=P(t,t0,.14), s=lerp(1.6,1,eo(p)); once(t0,'slam');
    g.save(); g.translate(x,y); g.rotate(r); g.scale(s,s); g.globalAlpha=clamp(p*2); paper(640,230); txt(a,-290,-20,'56px Elite'); txt(b,-290,52,'56px Elite'); g.restore(); if(p>=1) pinAt(x,y-100); }
  g.restore();
  noirLook(t,{sepia:.2});
}
function S4(t){
  cork(); const z=1+P(t,22.95,14)*.08; g.save(); cam(z);
  // folder behind
  const reveal=eio(P(t,C(14)+.2,.9));
  g.save(); g.translate(960,520); g.rotate(-.02); g.fillStyle='#C9A86C'; g.beginPath(); g.roundRect(-330,-250,660,500,10); g.fill(); g.fillStyle='#B8955A'; g.beginPath(); g.roundRect(-330,-290,240,60,10); g.fill(); g.fillStyle=PAT.paper; g.fillRect(-330,-290,660,540);
  g.fillStyle='#3A2A1E'; g.font='64px "Archivo Black"'; g.textAlign='center'; g.fillText('CITRA DIRI',0,-40); g.font='700 40px Kalam'; g.fillStyle='#5A3A22'; if(t>C(14)+2.6) { g.font='italic 700 40px Kalam'; g.fillText(typed('self-image',t,C(14)+2.6,20),0,20); } g.restore();
  // medals
  [['KOMPETEN',C(15)+.5,780,700,-.1,'#2B5DA8'],['BERHARGA',C(15)+2.2,1140,700,.08,'#8E2B22']].forEach(([s,t0,x,y,r,col])=>{ if(t<t0) return; const p=P(t,t0,.25); once(t0,'pop'); g.save(); g.translate(x,y); g.rotate(r); g.scale(ob(p),ob(p));
    g.fillStyle=col; g.beginPath(); g.moveTo(-30,-10); g.lineTo(-50,90); g.lineTo(-10,70); g.fill(); g.beginPath(); g.moveTo(30,-10); g.lineTo(50,90); g.lineTo(10,70); g.fill();
    const mg=g.createRadialGradient(-14,-14,6,0,0,70); mg.addColorStop(0,'#FFE38A'); mg.addColorStop(1,'#C98E1E'); g.fillStyle=mg; g.beginPath(); g.arc(0,0,70,0,TAU); g.fill(); g.fillStyle='#5A3A00'; g.font='22px "Archivo Black"'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(s,0,2); g.restore(); });
  // staff polaroid lifts away to reveal the folder
  if(reveal<1){ g.save(); g.translate(lerp(960,1560,reveal),lerp(500,380,reveal)); g.rotate(lerp(-.03,.25,reveal)); g.globalAlpha=1-reveal*.15;
    polaroid(460,540,'Si "pelaku"',(x,y,w,h)=>{ g.fillStyle='#4A4A55'; g.fillRect(x,y,w,h); g.save(); g.beginPath(); g.rect(x,y,w,h); g.clip(); person(x+w/2,y+h*.48+.9*610,0.9,'staff',{bust:true,mood:'nervous'}); g.restore(); sepia(.6); });
    g.restore(); pinAt(lerp(960,1560,reveal),lerp(250,130,reveal)); }
  // labels crossed
  [['ngeyel?',C(13)+.4,C(13)+1.5,330,300,-.05],['susah diatur?',C(13)+1.0,C(13)+2.1,330,470,.04]].forEach(([s,t0,tx,x,y,r])=>{ if(t<t0) return; g.save(); g.translate(x,y); g.rotate(r); g.globalAlpha=clamp(P(t,t0,.2)); paper(360,110,'#E9E1CC'); txt(s,-150,16,'700 46px Kalam');
    if(t>tx){ once(tx,'scratch'); line([[-160,6],[160,-6]],'#C8372D',9,P(t,tx,.25)); } g.restore(); });
  if(t>C(12)&&t<C(13)+.2){ g.save(); g.globalAlpha=clamp(P(t,C(12),.3))*(1-P(t,C(13),.2)); txt('?',1500,420,'260px "Archivo Black"','#F2EEE4','center'); g.restore(); }
  // magnifier sweeping over the polaroid
  if(t<C(14)+.2){ const p=P(t,C(12)+.3,4.2); const mx=lerp(700,1150,eio(p)), my=520+Math.sin(p*7)*60; g.save(); g.globalAlpha=1-P(t,C(14),.3);
    g.strokeStyle='#1A1512'; g.lineWidth=22; g.beginPath(); g.arc(mx,my,120,0,TAU); g.stroke(); g.fillStyle='rgba(220,235,245,.18)'; g.beginPath(); g.arc(mx,my,110,0,TAU); g.fill(); g.lineWidth=34; g.lineCap='round'; g.beginPath(); g.moveTo(mx+90,my+90); g.lineTo(mx+230,my+230); g.stroke(); g.restore(); }
  g.restore();
  noirLook(t,{sepia:.2});
}
// night street with gate EGO
function gateScene(t,o={}){
  g.drawImage(BRICK,0,0);
  // street lamp cone
  const lx=760; const lg=g.createRadialGradient(lx,120,20,lx,560,700); lg.addColorStop(0,'rgba(255,214,140,.55)'); lg.addColorStop(1,'rgba(255,214,140,0)'); g.fillStyle=lg; g.beginPath(); g.moveTo(lx-40,120); g.lineTo(lx+520,1000); g.lineTo(lx-560,1000); g.closePath(); g.fill();
  g.fillStyle='#14121A'; g.fillRect(lx-6,0,12,120); g.beginPath(); g.moveTo(lx-50,120); g.lineTo(lx+50,120); g.lineTo(lx+30,96); g.lineTo(lx-30,96); g.fill();
  // ground
  g.fillStyle='#1B1720'; g.fillRect(0,880,W,200); g.fillStyle='rgba(255,214,140,.10)'; g.beginPath(); g.ellipse(lx,900,520,60,0,0,TAU); g.fill();
  // vault behind gate
  g.save(); g.translate(1180,600); g.fillStyle='#4A4F5C'; g.beginPath(); g.roundRect(-190,-220,380,440,18); g.fill(); g.fillStyle='#5D6372'; g.beginPath(); g.roundRect(-160,-190,320,380,12); g.fill();
  g.strokeStyle='#C9A04A'; g.lineWidth=10; g.beginPath(); g.arc(0,-10,70,0,TAU); g.stroke(); for(let i=0;i<6;i++){ const a=i*TAU/6+t*.2; g.beginPath(); g.moveTo(Math.cos(a)*20,-10+Math.sin(a)*20); g.lineTo(Math.cos(a)*70,-10+Math.sin(a)*70); g.stroke(); }
  g.fillStyle='#E9E1CC'; g.fillRect(-120,120,240,50); g.fillStyle='#1E1A18'; g.font='30px "Archivo Black"'; g.textAlign='center'; g.fillText('HARGA DIRI',0,156); g.restore();
  // gate posts + leaves (closing amount c: 0 open .. 1 closed)
  const cl=o.closed??0;
  g.fillStyle='#2E2A36'; g.fillRect(870,360,60,530); g.fillRect(1430,360,60,530);
  const leaf=(x0,dir,frac)=>{ const w=250*frac; g.save(); g.fillStyle='#3A3646'; g.strokeStyle='#6E6A80'; g.lineWidth=6; for(let i=0;i<=6;i++){ const xx=x0+dir*w*i/6; g.beginPath(); g.moveTo(xx,430); g.lineTo(xx,880); g.stroke(); g.beginPath(); g.moveTo(xx-8,430); g.lineTo(xx,404); g.lineTo(xx+8,430); g.fillStyle='#6E6A80'; g.fill(); } g.beginPath(); g.moveTo(x0,470); g.lineTo(x0+dir*w,470); g.moveTo(x0,840); g.lineTo(x0+dir*w,840); g.stroke(); g.restore(); };
  leaf(930,1,lerp(.15,1,cl)); leaf(1430,-1,lerp(.15,1,cl));
  // sign EGO
  g.save(); g.translate(1180,215); g.fillStyle='#14121A'; g.fillRect(-150,-60,300,100); g.strokeStyle=o.alarm?'#FF4A3A':'#C9A04A'; g.lineWidth=6; g.strokeRect(-140,-50,280,80); g.fillStyle=o.alarm?'#FF6A5A':'#F0D58C'; g.shadowColor=g.fillStyle; g.shadowBlur=18; g.font='64px "Archivo Black"'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('EGO',0,-8); g.restore();
  if(o.lock){ const p=eo(P(t,o.lock,.3)); g.save(); g.translate(1180,lerp(520,650,p)); g.globalAlpha=clamp(p*3); g.strokeStyle='#C9A04A'; g.lineWidth=12; g.beginPath(); g.arc(0,-34,30,Math.PI,0); g.stroke(); g.fillStyle='#C9A04A'; g.beginPath(); g.roundRect(-46,-34,92,74,10); g.fill(); g.restore(); }
}
function S56(t){
  const closeP=eo(P(t,C(19)+.25,.35)), alarm=t>C(20);
  const [sx,sy]=shake(t,C(19)+.6,16,.4);
  g.save(); g.translate(sx,sy); const z=1+P(t,37.1,11)*.06; cam(z,960,560);
  gateScene(t,{closed:closeP,alarm,lock:t>C(19)+.8?C(19)+.8:0});
  // satpam
  const arms = t>C(19)? -1.4 : -.25-Math.sin(t*1.3)*.15;
  const beam = t<C(19);
  satpam(t>C(19)?1180:lerp(820,700,P(t,37.1,2)),930,0.92,{mood:t>C(18)?'angry':'stern',armR:t>C(19)?-1.5:-.9-Math.sin(t*.9)*.3,armL:t>C(19)?1.5:.1,face:t>C(19)?1:1,hand:beam?flashlight:null});
  if(beam){ const sx2=lerp(820,700,P(t,37.1,2))+0.92*70, ang=-.9-Math.sin(t*.9)*.3; g.save(); g.translate(sx2,930-0.92*470); g.rotate(ang); g.translate(0,0.92*220); const bg=g.createLinearGradient(0,0,0,700); bg.addColorStop(0,'rgba(255,240,180,.45)'); bg.addColorStop(1,'rgba(255,240,180,0)'); g.fillStyle=bg; g.beginPath(); g.moveTo(-14,0); g.lineTo(-160,700); g.lineTo(160,700); g.lineTo(14,0); g.fill(); g.restore(); }
  // words flying in
  const words=[['menyerang',C(18)+.1,520],['menghakimi',C(18)+.7,640],['mengungkit kesalahan',C(18)+1.5,760]];
  for(const [s,t0,y] of words){ if(t<t0) continue; const p=P(t,t0,.5); once(t0,'whoosh'); const x=lerp(-300,lerp(560,760,(y-520)/240),eo(p)); const hit=p>=1; const bounce=hit?P(t,t0+.5,.6):0;
    g.save(); g.translate(x-bounce*120,y+bounce*bounce*200); g.rotate(-.1+bounce*.8); g.globalAlpha=1-bounce*.85; g.fillStyle='#F2EEE4'; g.beginPath(); g.moveTo(-150,-36); g.lineTo(150,-30); g.lineTo(140,6); g.lineTo(160,34); g.lineTo(-140,38); g.lineTo(-160,0); g.closePath(); g.shadowColor='rgba(0,0,0,.5)'; g.shadowBlur=10; g.fill(); g.shadowColor='transparent'; g.fillStyle='#8E2B22'; g.font='34px Elite'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(s,0,2); g.restore(); }
  g.restore();
  // labels
  pinTag(t,C(16)+.2,90,110,'SATPAM EGO','#F2D24B');
  if(t>C(17)&&t<C(18)) { g.save(); g.globalAlpha=clamp(P(t,C(17),.3))*(1-P(t,C(18)-.3,.3)); g.translate(400,290); g.rotate(-.02); paper(620,140,'#F2EEE4'); txt('TUGAS:',-280,-18,'30px Elite','#8E2B22'); txt(typed('jaga harga diri tetap utuh',t,C(17)+.2,30),-280,38,'700 40px Kalam'); g.restore(); once(C(17),'pin'); }
  if(alarm){ const a=.18+.12*Math.sin(t*10); g.save(); g.globalCompositeOperation='screen'; g.fillStyle=`rgba(255,40,30,${a})`; g.fillRect(0,0,W,H); g.restore();
    g.save(); g.globalAlpha=clamp(P(t,C(20),.2)); g.translate(1540,820); g.fillStyle='#14121A'; g.fillRect(-250,-60,500,110); g.strokeStyle='#FF4A3A'; g.lineWidth=5; g.strokeRect(-240,-50,480,90); g.fillStyle='#FF6A5A'; g.shadowColor='#FF4A3A'; g.shadowBlur=20; g.font='44px "Archivo Black"'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('MODE DEFENSIF',0,-4); g.restore(); once(C(20),'alarm'); }
  noirLook(t,{blinds:.18,sepia:0,vig:.55});
}
function pinTag(t,t0,x,y,s,col){ if(t<t0) return; const p=P(t,t0,.25); once(t0,'pin'); g.save(); g.translate(x,y); g.rotate(-.03); g.globalAlpha=clamp(p*3); g.font='48px "Archivo Black"'; const w=g.measureText(s).width+60; g.fillStyle=col; g.shadowColor='rgba(0,0,0,.5)'; g.shadowBlur=12; g.shadowOffsetY=6; g.fillRect(0,0,w*eo(p),84); g.shadowColor='transparent'; g.fillStyle='#1E1A18'; g.textBaseline='middle'; g.save(); g.beginPath(); g.rect(0,0,w*eo(p),84); g.clip(); g.fillText(s,30,44); g.restore(); g.restore(); }
// warehouse flashback (used by S7 and the rewind in S19)
function gudangScene(t,o={}){
  g.drawImage(SHELF,0,0); g.fillStyle='rgba(15,10,5,.3)'; g.fillRect(0,0,W,H);
  const lg=g.createRadialGradient(960,300,30,960,620,640); lg.addColorStop(0,'rgba(255,220,150,.6)'); lg.addColorStop(1,'rgba(255,220,150,0)'); g.fillStyle=lg; g.fillRect(0,0,W,H);
  g.fillStyle='#14121A'; g.fillRect(956,0,8,240); g.beginPath(); g.moveTo(880,280); g.lineTo(1040,280); g.lineTo(1000,236); g.lineTo(920,236); g.fill();
  // table
  g.fillStyle='#3A2A1E'; g.fillRect(560,700,800,50); g.fillStyle='#2A1E15'; g.fillRect(600,750,30,300); g.fillRect(1290,750,30,300);
  const tap=o.tap||0;
  person(480,1060,1.0,'leader',{armR:-1.25+Math.sin(tap*20)*.08*(tap>0&&tap<1?1:0),mood:o.leaderMood||'annoyed',look:1,t});
  person(1460,1060,1.0,'staff',{face:-1,mood:o.staffMood||'sad',headDown:o.headDown??1,look:-1,sweat:o.sweat??true});
  g.save(); g.translate(960,690); g.rotate(-.04); g.fillStyle='#EDE4CF'; g.fillRect(-170,-40,340,58); g.fillStyle='#8E2B22'; g.font='700 34px Kalam'; g.fillText('SELISIH −128',-150,0); g.restore();
  g.fillStyle='#3A2A1E'; g.fillRect(560,700,800,50);
}
function S7(t){
  const z=1.0+P(t,48.15,6)*.05; g.save(); cam(z,960,560);
  gudangScene(t,{tap:P(t,C(23),.6)}); g.restore();
  if(t>C(24)){ const s='"Ini kenapa selisih stoknya banyak banget minggu lalu?"'; g.save(); g.translate(960,170); g.rotate(-.01); paper(1240,120); txt(typed(s,t,C(24),42),-590,14,'38px Elite'); g.restore(); once(C(24),'type'); }
  noirLook(t,{sepia:.75,blinds:.25});
  // film frame + scratches
  g.save(); g.strokeStyle='rgba(30,20,10,.7)'; g.lineWidth=26; g.strokeRect(13,13,W-26,H-26); g.restore();
  seed=Math.floor(t*12); g.save(); g.strokeStyle='rgba(255,240,210,.25)'; g.lineWidth=1.5; for(let k=0;k<3;k++){ const x=R(0,W); g.beginPath(); g.moveTo(x,0); g.lineTo(x+R(-20,20),H); g.stroke(); } g.restore();
}
function S8(t){
  // left: what we mean (cork), right: what the ego hears (night)
  cork();
  g.save(); g.beginPath(); g.rect(0,0,960,H); g.clip();
  pinned(t,53.95,470,300,-.03,()=>card(700,250,['pertanyaan evaluasi'],'700 56px Kalam',0,{title:'MAKSUD KITA:'}),{h:250});
  pinned(t,54.5,470,640,.02,()=>card(760,170,['"Ini kenapa selisih','stoknya banyak banget?"'],'34px Elite',44,{}),{h:170,pinCol:'#2B5DA8'});
  noirLook(t,{sepia:.2});
  g.restore();
  // right
  g.save(); g.beginPath(); g.rect(960,0,960,H); g.clip(); g.translate(560,0);
  g.drawImage(BRICK,0,0); const lg=g.createRadialGradient(960,200,20,960,600,700); lg.addColorStop(0,'rgba(255,214,140,.45)'); lg.addColorStop(1,'rgba(255,214,140,0)'); g.fillStyle=lg; g.fillRect(400,0,1200,H);
  const throwP=P(t,C(27)+1.4,.5);
  satpam(1000,1080,1.08,{mood:t>C(26)+3?'angry':'stern',armR:t>C(27)+1.4?lerp(-2.2,-.6,eo(throwP)):-1.25,armL:.1});
  // the paper read by satpam
  if(t<C(27)+.6){ const red=P(t,C(26)+1.2,.8); g.save(); g.translate(1230,470); g.rotate(.05); const crumple=P(t,C(27),.5); g.scale(1-crumple*.7,1-crumple*.7); paper(460,170);
    if(red<1){ g.globalAlpha=1-red; txt('"Ini kenapa selisih',-200,-20,'30px Elite'); txt('stoknya banyak banget?"',-200,24,'30px Elite'); }
    if(red>0){ g.globalAlpha=red; txt('"Kamu kerja becus',-200,-20,'34px Elite','#C8372D'); txt('nggak sih?!"',-200,30,'34px Elite','#C8372D'); }
    g.restore(); }
  // thrown ball of blame
  if(t>C(27)+1.4){ const p=eo(P(t,C(27)+1.4,.6)); once(C(27)+1.4,'whoosh'); g.save(); g.translate(lerp(1150,1700,p),lerp(420,180,p)-Math.sin(p*Math.PI)*120); g.rotate(p*8); g.fillStyle='#E9E1CC'; g.beginPath(); for(let i=0;i<12;i++){ const a=i*TAU/12, r=i%2?36:48; g.lineTo(Math.cos(a)*r,Math.sin(a)*r);} g.closePath(); g.fill(); g.restore(); }
  g.restore();
  noirLook(t,{blinds:.15,sepia:0});
  // labels
  pinTag(t,C(26)+.1,1000,90,'YANG TERDENGAR:','#F2D24B');
  if(t>C(27)+1.9){ g.save(); g.globalAlpha=clamp(P(t,C(27)+1.9,.3)); g.translate(1420,880); g.rotate(-.02); paper(620,90,'#F2EEE4'); txt('lempar kesalahan ke luar →',-280,14,'700 38px Kalam','#8E2B22'); g.restore(); }
  // torn divider
  g.save(); g.fillStyle='#EFE6D2'; g.beginPath(); g.moveTo(950,0); for(let y=0;y<=H;y+=40) g.lineTo(950+((y/40)%2?14:0),y); for(let y=H;y>=0;y-=40) g.lineTo(962+((y/40)%2?14:0),y); g.fill(); g.restore();
}
function alibiPhoto(kind){ return (x,y,w,h)=>{ g.fillStyle='#3B3B46'; g.fillRect(x,y,w,h); g.fillStyle='#8C8C99'; g.strokeStyle='#8C8C99'; g.lineWidth=6; const cx=x+w/2, cy=y+h/2;
  if(kind==='swap'){ g.beginPath(); g.arc(cx-50,cy-20,22,0,TAU); g.arc(cx+50,cy-20,22,0,TAU); g.fill(); g.fillRect(cx-74,cy+6,48,70); g.fillRect(cx+26,cy+6,48,70); g.beginPath(); g.moveTo(cx-20,cy-50); g.quadraticCurveTo(cx,cy-80,cx+20,cy-50); g.stroke(); g.fillStyle='#C8372D'; g.font='64px "Archivo Black"'; g.textAlign='center'; g.fillText('?',cx,cy+60); g.textAlign='left'; }
  if(kind==='crowd'){ for(let i=0;i<7;i++){ const px=x+24+i*36, py=cy+18+(i%2)*14; g.beginPath(); g.arc(px,py-30,15,0,TAU); g.fill(); g.fillRect(px-17,py-14,34,64); } }
  if(kind==='staff'){ g.save(); g.beginPath(); g.rect(x,y,w,h); g.clip(); person(cx,y+h*.48+.82*610,.82,'staff',{bust:true,mood:'nervous'}); g.restore(); } sepia(.5); }; }
function S9(t){
  cork(); g.save(); cam(1+P(t,64.6,5)*.05);
  pinned(t,64.75,960,560,.01,()=>{ paper(380,180,'#F2D24B'); txt('ALIBI',0,30,'90px "Archivo Black"','#8E2B22','center'); },{h:180});
  stringLine([540,300],[960,480],P(t,C(28)+.9,.5)); stringLine([1380,300],[960,480],P(t,C(29)+.5,.5));
  pinned(t,C(28)+.4,540,420,-.06,()=>polaroid(360,420,'Shift sebelumnya',alibiPhoto('swap')),{h:420});
  if(t>C(28)+1.4){ g.save(); g.translate(540,760); g.rotate(-.03); g.globalAlpha=clamp(P(t,C(28)+1.4,.2)); paper(480,90,'#E9E1CC'); txt('"nggak handover..."',-210,14,'700 38px Kalam'); g.restore(); }
  pinned(t,C(29)+.1,1380,420,.05,()=>polaroid(360,420,'Toko rame',alibiPhoto('crowd')),{h:420});
  if(t>C(29)+1.0){ g.save(); g.translate(1380,760); g.rotate(.03); g.globalAlpha=clamp(P(t,C(29)+1.0,.2)); paper(480,90,'#E9E1CC'); txt('"nggak kepegang..."',-210,14,'700 38px Kalam'); g.restore(); }
  g.restore(); noirLook(t,{sepia:.25});
}
function S10(t){
  cork(); const z=lerp(1.08,.98,eio(P(t,69.75,1.2))); g.save(); cam(z);
  // tangle of strings
  seed=44; const nodes=[]; for(let i=0;i<14;i++) nodes.push([R(200,1720),R(150,880)]);
  for(let i=0;i<22;i++){ const a=nodes[i%14], b=nodes[(i*5+3)%14]; stringLine(a,b,P(t,C(30)+i*.12,.5)); }
  nodes.forEach((n,i)=>{ if(t>C(30)+i*.1) pinAt(n[0],n[1]); });
  // chips
  [['DEBAT',C(30),360,220],['ALIBI',C(31),760,160],['WAKTU TERBUANG',C(32),1240,220]].forEach(([s,t0,x,y])=>pinned(t,t0,x,y,(x%3-1)*.04,()=>{ paper(s.length*34+80,100,'#F2EEE4'); txt(s,0,20,'54px "Archivo Black"','#1E1A18','center'); },{h:100}));
  // clock spinning
  if(t>C(32)){ g.save(); g.translate(1640,420); g.globalAlpha=clamp(P(t,C(32),.2)); g.fillStyle='#F2EEE4'; g.beginPath(); g.arc(0,0,110,0,TAU); g.fill(); g.strokeStyle='#1E1A18'; g.lineWidth=8; g.stroke(); const sp=(t-C(32))*9;
    g.beginPath(); g.moveTo(0,0); g.lineTo(Math.cos(sp)*80,Math.sin(sp)*80); g.moveTo(0,0); g.lineTo(Math.cos(sp/12)*55,Math.sin(sp/12)*55); g.stroke(); g.restore(); if(Math.floor(t*6)!==Math.floor((t-1/60)*6)) ev(t,'tick',.5); }
  // problem folder + stamp
  pinned(t,C(33),760,600,-.02,()=>{ g.fillStyle='#C9A86C'; g.fillRect(-260,-170,520,340); g.fillStyle='#B8955A'; g.fillRect(-260,-210,190,50); txt('MASALAH',0,-60,'70px "Archivo Black"','#3A2A1E','center'); },{h:340});
  stamp(t,C(34)+.2,780,640,'BELUM SELESAI',-.12,72);
  // excuse stack vs tiny fix note
  if(t>C(35)){ const n=Math.floor(clamp((t-C(35))/3.5)*9); for(let i=0;i<=n;i++){ g.save(); g.translate(1360+(i%2)*10,880-i*44); g.rotate((i%3-1)*.03); g.fillStyle='#F2EEE4'; g.shadowColor='rgba(0,0,0,.4)'; g.shadowBlur=6; g.fillRect(-150,-18,300,36); g.restore(); }
    txt('alasan',1360,880-n*44-50,'700 40px Kalam','#F2EEE4','center');
    g.save(); g.translate(1640,860); g.fillStyle='#F2EEE4'; g.fillRect(-70,-14,140,28); g.restore(); txt('perbaikan',1640,820,'700 30px Kalam','#F2EEE4','center'); }
  g.restore(); noirLook(t,{sepia:.25});
}
function S11(t){
  cork(); g.save(); cam(1.12+P(t,78.5,3.5)*.05,960,520);
  const fl=eio(P(t,C(36)+.25,.9)); const sx=Math.cos(fl*Math.PI);
  g.save(); g.translate(960,500); g.scale(sx,1); if(sx>0) polaroid(460,540,'',alibiPhoto('staff')); else { paper(460,540,'#E3DCCB'); } g.restore(); pinAt(960,250);
  if(t>C(36)+1.6){ g.save(); g.translate(960,740); g.globalAlpha=clamp(P(t,C(36)+1.6,.3)); paper(720,110,'#F2EEE4'); txt(typed('Mengakui = berisiko',t,C(36)+1.6,26),0,22,'60px "Archivo Black"','#8E2B22','center'); g.restore(); }
  g.restore(); noirLook(t,{sepia:.35,vig:.75});
}
function S12(t){
  cork(); const on=t>C(37)+.15; const fl=on?(Math.sin(t*45)>.6&&t<C(37)+.8?.5:0):.65;
  g.save(); cam(1.02);
  pinned(t,C(37)+.4,700,420,-.03,()=>card(820,300,['Marshall Goldsmith','pakar kepemimpinan','kelas dunia'],'40px Elite',52,{title:'SATU KONSEP:'}),{h:300});
  if(t>C(37)+3.3){ g.save(); g.translate(700,700); g.globalAlpha=clamp(P(t,C(37)+3.3,.3)); paper(700,90,'#E9E1CC'); txt('sederhana · luar biasa ',-300,14,'700 38px Kalam'); g.font='italic 700 38px Kalam'; g.fillStyle='#1E1A18'; g.fillText('impactful',100,14); g.restore(); }
  stamp(t,C(38),1260,560,'FEEDFORWARD',-.08,100,'#2B5DA8');
  g.restore();
  noirLook(t,{sepia:.2,blinds:.38+fl*.4,vig:.6+fl*.3});
  if(t>C(38)) { g.save(); g.globalAlpha=.25*P(t,C(38)+.6,.6); g.fillStyle='#1F4F8F'; g.globalCompositeOperation='screen'; g.fillRect(0,0,W,H); g.restore(); }
}
// tear helper: x of tear line at height y, with offset
function tearPath(x0,jag=1){ const pts=[]; seed=19; for(let y=-40;y<=H+40;y+=60){ pts.push([x0+(y-540)*-.22+R(-30,30)*jag,y]); } return pts; }
function corkSide(pts,fn){ g.save(); g.beginPath(); g.moveTo(-50,-50); pts.forEach(p=>g.lineTo(...p)); g.lineTo(-50,H+50); g.closePath(); g.shadowColor='rgba(0,0,0,.6)'; g.shadowBlur=30; g.shadowOffsetX=16; g.fillStyle='#B07A47'; g.fill(); g.shadowColor='transparent'; g.clip(); cork(); fn&&fn(); blinds(.3); grain(0,.8); g.restore();
  g.save(); g.strokeStyle='#EFE6D2'; g.lineWidth=12; g.lineJoin='round'; g.beginPath(); pts.forEach((p,i)=>i?g.lineTo(p[0]+6,p[1]):g.moveTo(p[0]+6,p[1])); g.stroke(); g.restore(); }
function S13(t){
  bp();
  const tp=eio(P(t,C(39)+.05,1.1)); const x0=lerp(2300,720,tp); const later=eio(P(t,C(41)+.2,.8)); const xt=x0-later*120;
  once(C(39)+.05,'tear');
  // blueprint content
  dim(820,200,1780,200,'180°',P(t,C(39)+.6,.8));
  if(t>C(39)+.8){ g.save(); g.strokeStyle='#F6C945'; g.lineWidth=8; g.lineCap='round'; const p=eio(P(t,C(39)+.8,.9)); g.beginPath(); g.arc(1300,470,170,Math.PI,Math.PI+Math.PI*p); g.stroke(); if(p>.95){ g.fillStyle='#F6C945'; g.beginPath(); g.moveTo(1470,470); g.lineTo(1450,430); g.lineTo(1494,438); g.fill(); } g.restore(); chalk('180°',1300,430,90,0,'#F4F8FF','center'); }
  chalkIn(t,C(40)+2.0,'BESOK',1120,640,64,-.02,'#F6C945');
  chalkIn(t,C(40)+3.9,'kendali penuh',1120,720,56,-.02);
  if(t>C(40)+3.9){ g.save(); g.translate(1560,690); g.strokeStyle='#F4F8FF'; g.lineWidth=6; const p=P(t,C(40)+3.9,.5); g.beginPath(); g.arc(0,0,60,0,TAU*p); g.stroke(); for(let i=0;i<6;i++){ const a=i*TAU/6+t*.6; g.beginPath(); g.moveTo(Math.cos(a)*16,Math.sin(a)*16); g.lineTo(Math.cos(a)*60*p,Math.sin(a)*60*p); g.stroke(); } g.restore(); }
  if(t>C(42)){ chalkIn(t,C(42)+.1,'FOKUS 100% → ESOK HARI',1120,860,58,-.02,'#F4F8FF'); line([[1120,900],[1800,890]],'#F6C945',7,P(t,C(42)+.8,.6)); }
  // cork side with past
  corkSide(tearPath(xt),()=>{
    if(tp<.6) { g.save(); g.globalAlpha=1-tp; stamp(t,0,1260,560,'FEEDFORWARD',-.08,100,'#2B5DA8'); g.restore(); }
    pinned(t,C(40)+2.0,280,500,-.04,()=>{ card(380,230,['tak bisa','dikontrol'],'700 46px Kalam',52,{title:'KEMARIN'}); },{h:230,silent:false});
    if(t>C(40)+2.4){ g.save(); g.translate(280,760); g.strokeStyle='#C9A04A'; g.lineWidth=14; g.beginPath(); g.arc(0,-40,38,Math.PI,0); g.stroke(); g.fillStyle='#C9A04A'; g.beginPath(); g.roundRect(-56,-40,112,86,10); g.fill(); g.restore(); }
    sepia(.35*later); });
  // curled flap at the tear (only while tearing)
  if(tp>0&&tp<1){ const pts=tearPath(xt); const p=pts[Math.floor(pts.length*.3)]; g.save(); g.beginPath(); g.moveTo(p[0],p[1]); g.quadraticCurveTo(p[0]+180,p[1]+80,p[0]+120,p[1]+260); g.lineTo(p[0]-40,p[1]+220); g.closePath(); const fg=g.createLinearGradient(p[0],p[1],p[0]+120,p[1]+260); fg.addColorStop(0,'#F4EBD8'); fg.addColorStop(1,'#B9AC8F'); g.fillStyle=fg; g.shadowColor='rgba(0,0,0,.4)'; g.shadowBlur=20; g.shadowOffsetX=10; g.fill(); g.restore(); }
}
function S14(t){
  bp();
  chalkIn(t,C(46)+.05,'FEEDFORWARD BERTANYA:',1060,300,36,-.02,'#F4F8FF','left',40);
  chalkIn(t,C(46)+.6,'"Besok kita bisa ngapain',1060,390,64,-.03,'#F4F8FF','left',40);
  chalkIn(t,C(46)+1.2,'biar hasilnya beda?"',1060,470,64,-.03,'#F4F8FF','left',40);
  line([[1060,520],[1300,510],[1720,516]],'#F6C945',7,P(t,C(46)+1.8,.5));
  if(t>C(47)){ dim(1060,640,1760,640,'BISA KITA ATUR',P(t,C(47),.7)); }
  corkSide(tearPath(560,.8),()=>{
    pinned(t,C(43)+1.25,330,360,-.04,()=>{ card(560,280,['"Kenapa kemarin','bisa begini?"'],'44px "Archivo Black"',58,{title:'FEEDBACK BERTANYA:'}); },{h:280});
    if(t>C(45)){ g.save(); g.translate(280,690); g.globalAlpha=clamp(P(t,C(45),.25)); once(C(45),'pin'); g.strokeStyle='#C9A04A'; g.lineWidth=14; g.beginPath(); g.arc(0,-40,38,Math.PI,0); g.stroke(); g.fillStyle='#C9A04A'; g.beginPath(); g.roundRect(-56,-40,112,86,10); g.fill(); g.restore();
      g.save(); g.translate(260,830); g.rotate(-.03); g.globalAlpha=clamp(P(t,C(45)+.3,.25)); paper(380,90,'#E9E1CC'); txt('tak bisa diubah',-160,14,'700 38px Kalam','#8E2B22'); g.restore(); }
    sepia(.3); });
  if(t<C(43)+1.2){ g.save(); g.globalAlpha=clamp(P(t,C(43)-.1,.3))*(1-P(t,C(43)+1.0,.2)); chalk('Perbedaannya halus tapi terasa.',1060,560,52,-.02,'#F6C945'); g.restore(); }
}
function S15(t){
  bp(); const slide=eio(P(t,112.0,.6));
  if(slide<1) corkSide(tearPath(lerp(560,-900,slide),.8),()=>sepia(.3));
  // floor plan
  const pp=P(t,112.2,1.2);
  g.save(); g.strokeStyle='#E8F0FF'; g.lineWidth=5; line([[560,200],[1640,200],[1640,760],[560,760],[560,560]],'#E8F0FF',5,pp); line([[560,420],[560,200]],'#E8F0FF',5,pp);
  g.lineWidth=3; if(pp>.8){ g.globalAlpha=P(t,113,.5); g.strokeRect(1180,250,400,180); g.strokeRect(1180,520,400,200); for(let i=0;i<3;i++) g.strokeRect(720+i*140,260,80,440); } g.restore();
  if(pp>.8){ chalk('GUDANG',1380,340,32,0,'#E8F0FF','center'); chalk('AREA INPUT',1380,620,32,0,'#E8F0FF','center'); }
  // polaroid flies into the doorway
  const fp=eo(P(t,C(48)+.2,.9)); const dx=lerp(-200,560,fp), dy=lerp(300,490,fp);
  g.save(); g.translate(dx,dy); g.rotate(lerp(-.6,0,fp)); g.scale(lerp(1.2,.5,fp),lerp(1.2,.5,fp)); polaroid(300,340,'−128',alibiPhoto('swap')); g.restore();
  if(t>C(49)){ g.save(); g.globalAlpha=clamp(P(t,C(49),.3)); g.strokeStyle='#F6C945'; g.lineWidth=6; g.setLineDash([12,10]); g.strokeRect(500,410,120,160); g.restore(); chalkIn(t,C(49),'Kesalahan = pintu masuk',140,330,44,-.03,'#F6C945'); }
  if(t>C(50)){ line([[640,490],[900,490],[1100,600],[1160,620]],'#F6C945',7,P(t,C(50)+.4,.9)); }
  chalkIn(t,C(50)+1.5,'✓ merancang perbaikan',700,860,48,-.02,'#F4F8FF');
  chalkIn(t,C(50)+2.4,'✗ mencari siapa yang salah',1240,860,48,-.02,'#FF9C8A');
  if(t>C(50)+3.0) line([[1240,864],[1800,852]],'#FF9C8A',5,P(t,C(50)+3.0,.3));
}
function S16(t){
  // noir again: detective at work, energy draining
  g.drawImage(SHELF,0,0); g.fillStyle='rgba(15,10,5,.35)'; g.fillRect(0,0,W,H);
  const z=1.04+P(t,118.35,10)*.06; g.save(); cam(z,860,560);
  // papers scattered (digging the past)
  seed=61; for(let i=0;i<16;i++){ const t0=C(52)+.6+i*.18; if(t<t0) continue; const p=eo(P(t,t0,.5)); const x=R(300,1300), y=R(560,860); g.save(); g.translate(lerp(820,x,p),lerp(700,y,p)); g.rotate(R(-.6,.6)*p); g.fillStyle='#EDE4CF'; g.shadowColor='rgba(0,0,0,.5)'; g.shadowBlur=8; g.fillRect(-60,-40,120,80); g.shadowColor='transparent'; g.fillStyle='rgba(40,30,20,.6)'; for(let k=0;k<4;k++) g.fillRect(-46,-26+k*14,80,5); g.restore(); }
  const slump=eio(P(t,C(53),1.5)); const lift=eio(P(t,C(54)-1.2,.9));
  g.save(); g.translate(0,slump*30);
  person(860,1080,1.1,'leader',{hat:lift>0.02?null:'detective',mood:t>C(53)?'sad':'annoyed',armR:-1.0+Math.sin(t*3)*.15,armL:lift>0?-2.6*lift:.3,head:slump*.12,
    prop:()=>{ g.strokeStyle='#1A1512'; g.lineWidth=12; g.beginPath(); g.arc(0,40,40,0,TAU); g.stroke(); g.fillStyle='rgba(220,235,245,.2)'; g.fill(); }});
  g.restore();
  if(lift>0.02){ detHat(860-140*lift,1080-1.1*720+slump*30-lift*120,.8); }
  g.restore();
  // energy meter
  if(t>C(52)){ const lv=lerp(1,.12,eio(P(t,C(52)+.5,6.5))); g.save(); g.translate(1560,420); g.globalAlpha=clamp(P(t,C(52),.3)); g.fillStyle='#F2EEE4'; g.shadowColor='rgba(0,0,0,.5)'; g.shadowBlur=12; g.fillRect(-140,-230,280,520); g.shadowColor='transparent';
    g.strokeStyle='#1E1A18'; g.lineWidth=8; g.strokeRect(-70,-150,140,360); g.fillStyle='#1E1A18'; g.fillRect(-26,-172,52,22); g.fillStyle=lv>.4?'#5E8B4F':'#C8372D'; g.fillRect(-60,200-340*lv,120,340*lv-0);
    txt('ENERGI',0,-190,'34px "Archivo Black"','#1E1A18','center'); txt(Math.round(lv*100)+'%',0,262,'40px "Archivo Black"','#1E1A18','center'); g.restore(); }
  pinTag(t,C(51)+.1,90,110,'MANFAAT BUAT LEADER?','#F2D24B');
  if(t>C(53)){ g.save(); g.translate(330,330); g.rotate(-.03); g.globalAlpha=clamp(P(t,C(53),.3)); paper(500,150,'#F2EEE4'); txt('Topi Detektif:',-220,-14,'34px Elite','#8E2B22'); txt('melelahkan',-220,42,'700 46px Kalam'); g.restore(); }
  noirLook(t,{sepia:.7,blinds:.3});
}
function teamPlan(t,t0){
  const pp=P(t,t0,1.0);
  line([[180,150],[1240,150],[1240,560],[180,560],[180,150]],'#E8F0FF',4,pp);
  if(pp>.6){ g.save(); g.globalAlpha=P(t,t0+.6,.5); g.strokeStyle='#E8F0FF'; g.lineWidth=3; g.strokeRect(220,190,300,130); g.strokeRect(220,380,300,150); for(let i=0;i<4;i++) g.strokeRect(600+i*140,200,80,320); g.restore();
    chalk('GUDANG',370,255,28,0,'#E8F0FF','center'); chalk('AREA INPUT',370,455,28,0,'#E8F0FF','center'); }
  dim(180,118,1240,118,'ALUR CLOSING',P(t,t0+.3,.8));
}
function S17(t){
  bp();
  // match cut: hat falls and morphs into helmet
  const m=eio(P(t,128.55,.9)); const y=lerp(-120,640,eo(P(t,128.55,.6)));
  const drawFig=P(t,129.4,1.0);
  teamPlan(t,129.6);
  // drafting table
  if(t>129.8){ line([[560,800],[1040,760],[1100,820],[620,870],[560,800]],'#F4F8FF',5,P(t,129.8,.8)); line([[640,866],[650,960]],'#F4F8FF',5,P(t,130.4,.3)); line([[1080,818],[1070,950]],'#F4F8FF',5,P(t,130.4,.3)); }
  if(drawFig>0){ lineFig(440,980,1.0,{helmet:m>=1,arm:'reach',p:drawFig}); lineFig(1220,970,.95,{face:-1,arm:'reach',p:P(t,C(55)+.1,1)}); lineFig(1380,980,.9,{face:-1,p:P(t,C(55)+.4,1)}); }
  if(m<1||t<129.6){ g.save(); g.globalAlpha=1-P(t,129.5,.3); const x=lerp(960,440,P(t,129.0,.5)), yy=lerp(y,980-1.0*(330+52),P(t,129.0,.5)); if(m<.5) detHat(x,yy,lerp(1.4,.5,m*2),mix('#1E1A1E','#F6C945',m*2)); else helmet(x,yy,lerp(1.0,.45,(m-.5)*2)); g.restore(); }
  chalkIn(t,C(54)+.2,'ARSITEK',1360,250,90,-.03,'#F6C945');
  chalkIn(t,C(55)+2.3,'"Apa yang bisa kita',1300,400,48,-.03);
  chalkIn(t,C(55)+2.9,'lakukan beda besok?"',1300,462,48,-.03);
}
function S18(t){
  bp();
  g.save(); g.strokeStyle='#E8F0FF'; g.lineWidth=4; const p=P(t,135.8,.7); line([[300,140],[1620,140],[1620,900],[300,900],[300,140]],'#E8F0FF',4,p);
  if(p>.9){ g.lineWidth=2; for(const y of [300,500,700]) line([[300,y],[1620,y]],'#E8F0FF',2,P(t,136.3,.5)); line([[480,140],[480,900]],'#E8F0FF',2,P(t,136.3,.5)); } g.restore();
  chalkIn(t,135.9,'MANFAAT · LEGENDA',960,220,56,0,'#F6C945','center');
  const rows=[['Hemat energi','tidak membuang waktu untuk berdebat',C(56),400],['Tumbuh trust','tim merasa didukung, bukan dihakimi',C(58)+.4,600],['Masalah dapat solusi','kerjaan jadi jauh lebih efektif',C(60),800]];
  rows.forEach(([a,b,t0,y],i)=>{ if(t<t0) return; chalkIn(t,t0,a,540,y-26,56,0,'#F4F8FF','left',40); if(i===1&&t>t0+.5){ /* italic trust */ }
    chalkIn(t,t0+.6,b,540,y+34,34,0,'#C9DBF5','left',50); stamp(t,t0+1.0,390,y,'✓',-.1,70,'#F6C945');
    // icons
    g.save(); g.translate(1460,y); g.globalAlpha=clamp(P(t,t0+.3,.4)); g.strokeStyle='#F4F8FF'; g.lineWidth=5;
    if(i===0){ g.strokeRect(-60,-30,110,60); g.fillStyle='#F6C945'; g.fillRect(-54,-24,98*P(t,t0+.3,1),48); g.fillStyle='#F4F8FF'; g.fillRect(50,-12,10,24); }
    if(i===1){ g.beginPath(); g.moveTo(-70,10); g.lineTo(-20,-20); g.lineTo(10,0); g.lineTo(60,-30); g.stroke(); g.beginPath(); g.arc(-20,-20,8,0,TAU); g.arc(10,0,8,0,TAU); g.stroke(); }
    if(i===2){ g.beginPath(); g.arc(0,0,40,0,TAU); g.stroke(); line([[-18,0],[-4,14],[22,-16]],'#F6C945',7,P(t,t0+.6,.4)); }
    g.restore(); });
}
function rewindFX(t,amt){ // tracking lines + rgb shift + jitter on current canvas
  if(amt<=0) return; seed=Math.floor(t*30);
  g.save(); g.globalCompositeOperation='screen'; for(let k=0;k<6;k++){ const y=(R(0,H)+t*900)%H; g.fillStyle=`rgba(255,255,255,${.12*amt})`; g.fillRect(0,y,W,R(4,18)); } g.restore();
  g.save(); g.globalAlpha=.25*amt; g.globalCompositeOperation='screen'; g.fillStyle='rgba(255,0,60,1)'; g.fillRect(0,0,W,H); g.restore();
}
function S19(t){
  const rw=P(t,148.2,1.4), frz=t>149.6&&t<150.6, redraw=eio(P(t,150.6,1.0));
  if(redraw<1){ withCtx(XO,()=>{ gudangScene(t,{tap:0,headDown:1}); sepia(.8); }); const jx=t<149.6?Math.sin(t*80)*14:0;
    g.drawImage(CO,jx,0); if(t<149.6){ g.save(); g.globalAlpha=.35; g.globalCompositeOperation='screen'; g.drawImage(CO,jx+10,0); g.restore(); }
    rewindFX(t,t<149.6?1:0); vignette(.6); grain(t);
    g.save(); g.fillStyle='#F2EEE4'; g.font='54px "Archivo Black"'; if(t<149.6){ g.fillText('◀◀  REWIND',90,140); once(148.2,'rewind'); } else if(redraw<=0) g.fillText('❚❚  REKAMAN',90,140); g.restore(); }
  if(redraw>0){ g.save(); g.beginPath(); g.rect(0,0,W*redraw,H); g.clip(); bp();
    line([[560,700],[1360,700]],'#F4F8FF',5,1); line([[600,700],[610,1000]],'#F4F8FF',5,1); line([[1320,700],[1310,1000]],'#F4F8FF',5,1);
    lineFig(470,1040,1.05,{arm:t>C(64)?'reach':'down',p:1}); lineFig(1460,1040,1.05,{face:-1,head:t>C(65)+1.2?0:.35,mood:t>C(65)+1.4?'smile':'sad',p:1});
    g.save(); g.translate(960,690); g.strokeStyle='#F4F8FF'; g.lineWidth=3; g.strokeRect(-150,-40,300,50); g.restore(); chalk('closing besok',960,672,30,0,'#F6C945','center');
    g.restore(); if(redraw<1){ g.fillStyle='#F6C945'; g.fillRect(W*redraw-4,0,8,H); }
    if(redraw>=1||t>151.6) chalkIn(t,151.6,'Skenario sama · pendekatan beda',90,140,48,-.02,'#F6C945');
    chalkIn(t,C(64)+.2,'"Oke, yang kemarin sudah lewat.',560,300,52,-.02);
    chalkIn(t,C(65)+.1,'Besok pas closing, apa yang bisa',560,380,46,-.02,'#C9DBF5');
    chalkIn(t,C(65)+1.0,'kita perbaiki di proses input?"',560,440,46,-.02,'#C9DBF5'); }
}
function S20(t){
  bp();
  chalkIn(t,C(66),'Berbeda, bukan?',960,170,64,-.02,'#F6C945','center');
  // memory polaroid (sepia), trembling young self; then a line-art arm hugs
  const hug=P(t,C(69)+1.9,1.2), tremble=t<C(69)+2.2?(t>C(69)?1:.4):0;
  pinnedBP(t,C(68),640,560,-.04,()=>{ polaroid(560,640,'Saya, masih Clerk',(x,y,w,h)=>{ g.fillStyle='#4A4A55'; g.fillRect(x,y,w,h); g.save(); g.beginPath(); g.rect(x,y,w,h); g.clip(); const j=Math.sin(t*40)*4*tremble; person(x+w/2+j,y+h*.46+.85*610,.85,'young',{bust:true,mood:hug>0.5?'smile':'nervous',sweat:hug<.5});
      if(hug>0){ line([[x+w+20,y+h*.70],[x+w*.72,y+h*.62],[x+w*.40,y+h*.68]],'#F4F8FF',12,hug); } g.restore(); sepia(.75*(1-hug*.6)); }); });
  if(t>C(69)+1.9) lineFig(1070,980,.9,{face:-1,arm:'hug',p:hug});
  if(t>C(70)) { g.save(); g.globalAlpha=clamp(P(t,C(70),.3)); chalk('leader idaman',1000,300,44,-.03,'#F4F8FF'); g.restore(); }
  // empty frame: our team today
  if(t>C(71)){ const p=P(t,C(71),.6); g.save(); g.translate(1460,560); g.strokeStyle='#F6C945'; g.lineWidth=6; g.setLineDash([16,12]); g.globalAlpha=p; g.strokeRect(-230,-280,460,560); g.restore(); chalkIn(t,C(71)+.2,'Leader tim kita',1460,360,40,0,'#F6C945','center'); chalkIn(t,C(71)+.7,'hari ini',1460,410,40,0,'#F6C945','center');
    if(t>C(72)){ g.save(); g.globalAlpha=clamp(P(t,C(72),.3)); chalk('?',1460,620,240,0,'#F4F8FF','center','Kalam'); g.restore(); } }
}
function pinnedBP(t,t0,x,y,rot,fn){ if(t<t0) return; const p=P(t,t0,.3); once(t0,'pin'); g.save(); g.translate(lerp(x-300,x,eo(p)),y); g.rotate(rot); g.globalAlpha=clamp(p*2); fn(); g.restore(); }
function S21(t){
  // dawn version of the gate: it opens, team walks in
  const op=eio(P(t,C(73)+.3,1.2));
  gateScene(t,{closed:1-op});
  g.save(); g.globalCompositeOperation='screen'; const dg=g.createLinearGradient(0,0,0,H); dg.addColorStop(0,`rgba(255,190,120,${.35*op})`); dg.addColorStop(1,'rgba(255,190,120,0)'); g.fillStyle=dg; g.fillRect(0,0,W,H); g.restore();
  // blueprint glow through the gate
  g.save(); g.globalAlpha=op; g.beginPath(); g.rect(930,430,500,450); g.clip(); bp(); g.restore();
  satpam(lerp(1180,700,op),930,.92,{mood:op>.5?'smile':'stern',armR:lerp(-1.5,-.2,op),armL:lerp(1.5,.6,op)});
  for(let i=0;i<3;i++){ const p=P(t,C(73)+1.0+i*.4,2.2); if(p<=0) continue; g.save(); g.globalAlpha=1-P(t,C(73)+2.6+i*.4,.6); lineFig(lerp(420+i*60,1180+i*40,eio(p)),900,.55,{face:1,p:1,arm:i===0?'hug':'down'}); g.restore(); }
  if(t>C(74)){ g.save(); g.translate(960,170); g.globalAlpha=clamp(P(t,C(74),.3)); paper(1180,110,'#F2EEE4'); txt('Pemimpin hebat: merangkul + fokus ke perbaikan',0,16,'44px "Archivo Black"','#1E1A18','center'); g.restore(); }
  noirLook(t,{blinds:.12,sepia:0,vig:.45,grain:.7});
}
function S22(t){
  bp();
  const a=P(t,C(75)+.2,.5);
  if(t>C(75)){ g.save(); g.globalAlpha=a; detHat(560,420,1.0,'#3A3A46'); g.restore(); if(t>C(75)+1.4){ line([[400,250],[720,480]],'#FF6A5A',14,P(t,C(75)+1.4,.25)); line([[720,250],[400,480]],'#FF6A5A',14,P(t,C(75)+1.6,.25)); }
    chalkIn(t,C(75)+1.4,'Berhenti jadi detektif',560,580,46,0,'#F4F8FF','center'); chalkIn(t,C(75)+2.0,'masa lalu',560,640,46,0,'#F4F8FF','center'); }
  if(t>C(75)+2.6){ g.save(); g.globalAlpha=P(t,C(75)+2.6,.4); helmet(1360,440,1.0); g.restore(); chalkIn(t,C(75)+2.8,'Mulai jadi arsitek',1360,580,46,0,'#F6C945','center'); chalkIn(t,C(75)+3.3,'hari esok',1360,640,46,0,'#F6C945','center'); }
  // fade the summary and unroll the next sheet
  const nx=eio(P(t,C(78),1.0));
  if(t>C(76)){ g.save(); g.globalAlpha=clamp(P(t,C(76),.4))*(1-nx); chalk('?',960,820,160,0,'#F6C945','center'); g.restore(); }
  if(nx>0){ g.save(); g.translate(lerp(W+700,960,nx),540); g.fillStyle='#EAF1FB'; g.shadowColor='rgba(0,0,0,.5)'; g.shadowBlur=30; g.fillRect(-700,-330,1400,660); g.shadowColor='transparent';
    g.strokeStyle='rgba(31,79,143,.25)'; g.lineWidth=1; for(let x=-700;x<=700;x+=30){ g.beginPath(); g.moveTo(x,-330); g.lineTo(x,330); g.stroke(); } for(let y=-330;y<=330;y+=30){ g.beginPath(); g.moveTo(-700,y); g.lineTo(700,y); g.stroke(); }
    g.fillStyle='#1F4F8F'; g.fillRect(-720,-350,40,700); txt('VIDEO BERIKUTNYA',-600,-200,'40px "Archivo Black"','#C8372D');
    txt('Evaluasi tanpa',-600,-60,'86px "Archivo Black"','#1F4F8F'); txt('membuat tim defensif',-600,50,'86px "Archivo Black"','#1F4F8F');
    if(t>C(79)) txt(typed('Penasaran? Yuk lanjut!',t,C(79)+.2,24),-600,200,'700 54px Kalam','#1E1A18');
    g.restore(); }
  const fade=P(t,188.4,.6); if(fade>0){ g.fillStyle=`rgba(0,0,0,${fade*.85})`; g.fillRect(0,0,W,H); }
}

// ----------------------------------------------------- timeline
const SC=[
  [0,13.4,S1,null],[13.4,20.35,S2,'pan'],[20.35,22.95,S3,'pan'],[22.95,37.1,S4,'pan'],[37.1,48.15,S56,'zoom'],
  [48.15,53.75,S7,'zoom'],[53.75,64.6,S8,'pan'],[64.6,69.75,S9,'pan'],[69.75,78.5,S10,'pan'],[78.5,82.1,S11,'zoom'],
  [82.1,88.95,S12,'pan'],[88.95,102.6,S13,null],[102.6,112.0,S14,null],[112.0,118.35,S15,null],[118.35,128.55,S16,'zoom'],
  [128.55,135.75,S17,null],[135.75,148.15,S18,'pan'],[148.15,156.25,S19,null],[156.25,169.65,S20,'pan'],[169.65,175.9,S21,'zoom'],[175.9,189.1,S22,'zoom']];
const TRD=.45;
export const DURATION=189.07;
export function renderFrame(ctx,t){ M=ctx;
  g=M; g.setTransform(1,0,0,1,0,0); g.filter='none'; g.globalAlpha=1; g.globalCompositeOperation='source-over'; g.fillStyle='#000'; g.fillRect(0,0,W,H);
  let i=SC.findIndex(s=>t>=s[0]&&t<s[1]); if(i<0) i=SC.length-1; const [t0,t1,fn,tr]=SC[i]; const lt=t-t0;
  if(tr&&i>0&&lt<TRD){
    const p=eio(lt/TRD); const prev=SC[i-1][2];
    withCtx(XA,()=>prev(t)); withCtx(XB,()=>fn(t));
    if(i>0&&lt<1/60) ev(t0,tr==='pan'?'whoosh':'zoom');
    if(tr==='pan'){ const dx=p*W; for(let k=0;k<4;k++){ g.globalAlpha=k?0.22:1; g.drawImage(CA,-dx-k*18,0); g.drawImage(CB,W-dx-k*18,0);} g.globalAlpha=1; }
    else { g.save(); g.globalAlpha=1-p; g.translate(960,540); g.scale(1+p*1.6,1+p*1.6); g.translate(-960,-540); g.drawImage(CA,0,0); g.restore();
           g.save(); g.globalAlpha=p; g.translate(960,540); g.scale(.82+.18*p,.82+.18*p); g.translate(-960,-540); g.drawImage(CB,0,0); g.restore(); }
  } else { g.save(); fn(t); g.restore(); }
  g.setTransform(1,0,0,1,0,0); g.filter='none'; g.globalAlpha=1; g.globalCompositeOperation='source-over';
  logo(t); subtitle(t);
}

let _ready=null;
export function setup(logoUrl,subs){
  if(_ready) return _ready;
  _ready=new Promise((res,rej)=>{ LOGO.onload=()=>{ SUBS=subs; build(); res(); }; LOGO.onerror=rej; LOGO.src=logoUrl; });
  return _ready;
}
