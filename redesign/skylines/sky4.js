// Oxford at night as an ASCII picture.
// A detailed moonlit illustration is painted off-screen, then each character cell takes its
// brightness and is drawn with a glyph from a 70-step density ramp. No outlines.
// API: const s=Skyline(canvas); s.size(); s.draw(t); s.setLit(bool)
window.Sky4=(cv,o={})=>{
 const g=cv.getContext('2d');
 const RAMP=" .'`,:;~-=+*oxX#%&8@";
 const MONO='ui-monospace,"SF Mono",Menlo,Consolas,monospace';
 let W=0,H=0,dpr=1,cw=7,ch=10,cols=0,rows=0,L=null,WIN=null,PH=null,STAR=null,lit=false,t0=null,mouse={x:-1e4,y:-1e4};
 const hash=(a,b)=>{let h=Math.sin(a*127.1+b*311.7)*43758.5453;return h-Math.floor(h)};
 cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top});
 cv.addEventListener('pointerleave',()=>{mouse.x=mouse.y=-1e4});

 const paint=()=>{
  const off=document.createElement('canvas');off.width=W;off.height=H;const c=off.getContext('2d',{willReadFrequently:true});
  const U=Math.min(H*1.05,W*.42),gy=H*.97,X=f=>W*f;
  const grey=v=>{const k=Math.round(Math.max(0,Math.min(1,v))*255);return `rgb(${k},${k},${k})`};
  // sky: deep at top, faint glow at the horizon, moon with halo, a few long thin clouds
  let gr=c.createLinearGradient(0,0,0,gy);gr.addColorStop(0,grey(0));gr.addColorStop(.75,grey(.05));gr.addColorStop(1,grey(.14));c.fillStyle=gr;c.fillRect(0,0,W,H);
  const mx=X(.86),my=H*.2,mr=U*.06;
  gr=c.createRadialGradient(mx,my,mr,mx,my,mr*6);gr.addColorStop(0,grey(.32));gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(0,0,W,H);
  c.fillStyle=grey(.97);c.beginPath();c.arc(mx,my,mr,0,7);c.fill();
  c.fillStyle=grey(.78);for(const [a,b,r] of [[-.3,.15,.22],[.3,-.28,.14],[.1,.35,.1],[-.35,-.35,.08]]){c.beginPath();c.arc(mx+a*mr,my+b*mr,r*mr,0,7);c.fill()}
  c.globalAlpha=.10;c.fillStyle=grey(1);for(const [x,y,w,h] of [[.05,.16,.32,.035],[.22,.27,.28,.025],[.52,.12,.22,.03],[.62,.3,.18,.02]]){c.beginPath();c.ellipse(X(x)+X(w)/2,H*y,X(w)/2,H*h,0,0,7);c.fill()}c.globalAlpha=1;
  // stone shading: moonlight from the right
  const stone=(x0,x1,lo=.42,hi=.86)=>{const s=c.createLinearGradient(x0,0,x1,0);s.addColorStop(0,grey(lo));s.addColorStop(.6,grey((lo+hi)/2+.05));s.addColorStop(1,grey(hi));return s};
  const Y=v=>gy-v*U;
  const rect=(cx,w,y0,y1,lo,hi)=>{const x0=cx-w*U/2;c.fillStyle=stone(x0,x0+w*U,lo,hi);c.fillRect(x0,Y(y1),w*U,(y1-y0)*U)};
  const tri=(cx,w,y0,y1,lo,hi)=>{c.fillStyle=stone(cx-w*U/2,cx+w*U/2,lo,hi);c.beginPath();c.moveTo(cx-w*U/2,Y(y0));c.lineTo(cx,Y(y1));c.lineTo(cx+w*U/2,Y(y0));c.fill()};
  const dome=(cx,w,y0,h,lo,hi)=>{c.fillStyle=stone(cx-w*U/2,cx+w*U/2,lo,hi);c.beginPath();c.ellipse(cx,Y(y0),w*U/2,h*U,0,Math.PI,0);c.fill()};
  const dark=(v=.12)=>c.fillStyle=grey(v);
  const arch=(x,y,w,h)=>{c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x-w/2,y-h+w/2);c.arc(x,y-h+w/2,w/2,Math.PI,0);c.lineTo(x+w/2,y);c.fill()};
  const lancet=(x,y,w,h)=>{c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x-w/2,y-h*.7);c.quadraticCurveTo(x-w/2,y-h,x,y-h);c.quadraticCurveTo(x+w/2,y-h,x+w/2,y-h*.7);c.lineTo(x+w/2,y);c.fill()};
  const crenel=(x0,x1,yv,lo=.5,hi=.85)=>{c.fillStyle=stone(x0,x1,lo,hi);const s=U*.018;for(let x=x0;x<x1-s*.5;x+=s*2)c.fillRect(x,Y(yv)-s,s,s)};
  const pin=(x,y0,h,w=.012,lo=.5,hi=.9)=>{c.fillStyle=stone(x-w*U,x+w*U,lo,hi);c.fillRect(x-w*U/2,Y(y0+h*.6),w*U,h*.6*U);c.beginPath();c.moveTo(x-w*U*.7,Y(y0+h*.6));c.lineTo(x,Y(y0+h));c.lineTo(x+w*U*.7,Y(y0+h*.6));c.fill()};
  const win=(x,y,w,h,shape)=>{const on=hash(x,y)>.45;c.fillStyle=on?'rgb(255,40,20)':grey(.1);shape(x,y,w,h)};
  // far ranges
  for(const [a,b,hh] of [[0,.14,.14],[.12,.36,.12],[.46,.62,.15],[.6,.72,.13],[.84,1,.13]]){c.fillStyle=stone(X(a),X(b),.26,.5);c.fillRect(X(a),Y(hh),X(b)-X(a),hh*U);crenel(X(a),X(b),hh,.26,.5);
   for(let x=X(a)+U*.03;x<X(b)-U*.02;x+=U*.045)win(x,Y(hh*.25),U*.014,U*.05,lancet)}
  // Magdalen Tower
  let x=X(.07);rect(x,.11,0,.6);
  dark(.16);lancet(x-U*.022,Y(.42),U*.022,U*.14);lancet(x+U*.022,Y(.42),U*.022,U*.14);
  for(const yv of [.18,.28])win(x,Y(yv),U*.02,U*.06,lancet);
  c.fillStyle=grey(.3);c.fillRect(x-U*.056,Y(.44),U*.112,U*.006);
  crenel(x-U*.055,x+U*.055,.6);for(const d of [-.05,-.017,.017,.05])pin(x+d*U,.6,.12,.014);
  // St Mary's
  x=X(.235);rect(x,.09,0,.36);win(x,Y(.2),U*.03,U*.09,lancet);dark(.15);lancet(x,Y(.31),U*.024,U*.07);
  for(const d of [-.042,-.016,.016,.042])pin(x+d*U,.36,.13,.013);
  tri(x,.07,.36,.9,.45,.92);
  for(let k=1;k<9;k++){const yv=.36+k*.058,hw=.035*(1-(yv-.36)/.54);c.fillStyle=grey(.92);c.fillRect(x+hw*U-1,Y(yv),U*.008,U*.008);c.fillStyle=grey(.4);c.fillRect(x-hw*U-U*.006,Y(yv),U*.007,U*.008)}
  // Radcliffe Camera
  x=X(.41);rect(x,.44,0,.13,.4,.82);
  dark(.13);for(let k=-3;k<=3;k++)arch(x+k*U*.058,Y(.01),U*.03,U*.09);
  c.fillStyle=grey(.25);for(const yv of [.04,.08,.12])c.fillRect(x-U*.22,Y(yv),U*.44,1.5);
  rect(x,.37,.13,.29,.45,.86);
  for(let k=-8;k<=8;k++){const px=x+k*U*.021;c.fillStyle=k%2?grey(.2):grey(.62+.025*k);c.fillRect(px-U*.0045,Y(.285),U*.009,U*.15)}
  for(let k=-3;k<=3;k++)win(x+k*U*.042+U*.021,Y(.15),U*.016,U*.05,arch);
  rect(x,.39,.29,.315,.5,.9);c.fillStyle=grey(.2);for(let k=-18;k<=18;k++)c.fillRect(x+k*U*.0105,Y(.31),U*.004,U*.014);
  for(let k=-4;k<=4;k++){c.fillStyle=grey(.85);c.fillRect(x+k*U*.045-2,Y(.335),4,U*.02)}
  rect(x,.27,.315,.37,.42,.84);dark(.14);for(let k=-3;k<=3;k++)arch(x+k*U*.034,Y(.325),U*.014,U*.034);
  dome(x,.28,.37,.18,.38,.95);
  c.strokeStyle=grey(.2);c.lineWidth=Math.max(1,U*.004);for(const k of [-.75,-.45,-.15,.15,.45,.75]){c.beginPath();c.ellipse(x,Y(.37),Math.abs(k)*.14*U+.5,.18*U,0,k<0?Math.PI:Math.PI*1.5,k<0?Math.PI*1.5:Math.PI*2);c.stroke()}
  rect(x,.05,.545,.6,.5,.92);dark(.15);for(const d of [-.012,0,.012])c.fillRect(x+d*U-1,Y(.59),3,U*.035);dome(x,.055,.6,.03,.5,.95);
  c.fillStyle=grey(.95);c.beginPath();c.arc(x,Y(.645),U*.008,0,7);c.fill();c.fillRect(x-1,Y(.68),2,U*.03);
  // All Souls twin towers
  for(const f of [.535,.575]){x=X(f);rect(x,.034,0,.42,.45,.88);win(x,Y(.22),U*.012,U*.05,lancet);dark(.15);lancet(x,Y(.36),U*.012,U*.05);
   for(const d of [-.014,0,.014])pin(x+d*U,.42,.07+(d?0:.03),.008)}
  rect(X(.555),.06,0,.2,.4,.75);crenel(X(.555)-U*.03,X(.555)+U*.03,.2);
  // Sheldonian
  x=X(.665);rect(x,.22,0,.2,.42,.84);for(let k=-3;k<=3;k++)win(x+k*U*.03,Y(.07),U*.016,U*.07,arch);
  c.fillStyle=stone(x-U*.12,x+U*.12,.35,.8);c.beginPath();c.moveTo(x-U*.115,Y(.2));c.lineTo(x-U*.04,Y(.26));c.lineTo(x+U*.04,Y(.26));c.lineTo(x+U*.115,Y(.2));c.fill();
  rect(x,.075,.26,.33,.45,.9);dark(.14);for(const d of [-.022,0,.022])arch(x+d*U,Y(.27),U*.012,U*.045);
  dome(x,.08,.33,.05,.45,.95);c.fillStyle=grey(.95);c.fillRect(x-1,Y(.42),2,U*.04);
  // Tom Tower
  x=X(.79);rect(x,.27,0,.18,.42,.82);crenel(x-U*.135,x+U*.135,.18);dark(.12);arch(x,Y(0),U*.05,U*.12);
  for(const d of [-.09,-.055,.055,.09])win(x+d*U,Y(.08),U*.016,U*.05,lancet);
  rect(x,.1,.18,.34,.45,.86);win(x,Y(.21),U*.034,U*.1,lancet);
  rect(x,.08,.34,.43,.5,.9);dark(.15);for(const d of [-.02,0,.02])lancet(x+d*U,Y(.35),U*.012,U*.06);
  c.fillStyle=stone(x-U*.045,x+U*.045,.45,.95);c.beginPath();c.moveTo(x-U*.042,Y(.43));c.bezierCurveTo(x-U*.05,Y(.5),x-U*.004,Y(.5),x,Y(.56));c.bezierCurveTo(x+U*.004,Y(.5),x+U*.05,Y(.5),x+U*.042,Y(.43));c.fill();
  c.fillStyle=grey(.95);c.fillRect(x-1,Y(.6),2,U*.045);
  for(const d of [-.06,.06]){const tx=x+d*U;rect(tx,.024,.34,.4,.45,.85);c.fillStyle=stone(tx-U*.012,tx+U*.012,.45,.9);c.beginPath();c.moveTo(tx-U*.012,Y(.4));c.quadraticCurveTo(tx,Y(.42),tx,Y(.46));c.quadraticCurveTo(tx,Y(.42),tx+U*.012,Y(.4));c.fill()}
  // All Saints and one more spire
  x=X(.915);rect(x,.07,0,.28,.42,.85);win(x,Y(.14),U*.018,U*.06,lancet);
  for(let k=-3;k<=3;k++){c.fillStyle=k%2?grey(.2):grey(.85);c.fillRect(x+k*U*.009-1,Y(.36),3,U*.08)}
  rect(x,.06,.36,.38,.5,.9);tri(x,.05,.38,.62,.45,.92);
  x=X(.975);rect(x,.05,0,.22,.4,.8);tri(x,.04,.22,.42,.42,.88);
  // trees and meadow
  for(let i=0;i<140;i++){const tx=hash(i,7)*W,base=gy+U*.01,r=U*(.025+.05*hash(i,3));const v=.14+.16*hash(i,5);const tg=c.createRadialGradient(tx+r*.4,base-r*1.1,r*.1,tx,base-r*.7,r*1.3);tg.addColorStop(0,grey(v+.14));tg.addColorStop(1,grey(v*.6));c.fillStyle=tg;c.beginPath();c.arc(tx,base-r*.7,r,0,7);c.fill()}
  c.fillStyle=grey(.06);c.fillRect(0,gy,W,H-gy);
  // sample cells
  const d=c.getImageData(0,0,W,H).data;L=new Float32Array(cols*rows);WIN=new Uint8Array(cols*rows);PH=new Float32Array(cols*rows);STAR=new Uint8Array(cols*rows);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){let s=0,n=0,red=0;const x0=Math.floor(i*cw),y0=Math.floor(j*ch),x1=Math.min(W,Math.floor((i+1)*cw)),y1=Math.min(H,Math.floor((j+1)*ch));
   for(let y=y0;y<y1;y++)for(let xx=x0;xx<x1;xx++){const k=(y*W+xx)*4;s+=d[k+1];n++;if(d[k]-d[k+1]>150)red++}
   const k=j*cols+i;L[k]=n?s/n/255:0;WIN[k]=red>n*.12?1:0;PH[k]=hash(i,j)*6.28;STAR[k]=L[k]<.06&&j<rows*.6&&hash(j,i)>.985?1:0}
 };
 const size=()=>{dpr=Math.min(devicePixelRatio||1,2);W=Math.max(1,cv.clientWidth|0);H=Math.max(1,cv.clientHeight|0);cv.width=W*dpr;cv.height=H*dpr;cw=W<600?5.5:W<1100?6.5:7.2;ch=cw*1.42;cols=Math.ceil(W/cw);rows=Math.ceil(H/ch);paint();t0=null};
 const setLit=v=>{lit=v};
 const draw=t=>{
  if(!L)return;if(t0==null)t0=t;const rv=(t-t0)/1600,ts=t/1000;
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);g.font=`600 ${ch*.95}px ${MONO}`;g.textAlign='center';g.textBaseline='middle';
  const R2=(Math.min(W,H)*.32)**2,N=RAMP.length-1;
  for(let j=0;j<rows;j++){const y=(j+.5)*ch;for(let i=0;i<cols;i++){
   const k=j*cols+i,x=(i+.5)*cw;
   const p=rv-((i/cols)*.55+hash(i,j)*.25);if(p<0)continue;
   if(WIN[k]){const on=lit||Math.sin(ts*.35+PH[k])>-.55;const a=on?(lit?1:.75+.25*Math.sin(ts*.9+PH[k])):.3;g.fillStyle=on?`rgba(255,${120+Math.floor(50*Math.sin(PH[k]))},70,${a})`:'rgba(120,140,170,.35)';g.fillText(on?'█':'·',x,y);continue}
   if(STAR[k]){const tw=.4+.6*Math.abs(Math.sin(ts*.7+PH[k]));g.fillStyle=`rgba(220,230,245,${.5*tw})`;g.fillText(PH[k]>3?'*':'.',x,y);continue}
   let v=L[k];const dx=x-mouse.x,dy=y-mouse.y,d2=dx*dx+dy*dy;if(d2<R2&&v>.1)v=Math.min(1,v+.22*(1-d2/R2));
   if(v<.035)continue;
   v=Math.min(1,Math.max(0,(v-.04)/.78));let q=Math.min(N,Math.round(Math.pow(v,.85)*N));
   if(p<.35)q=1+Math.floor(hash(i+Math.floor(ts*20),j)*(N-1));
   if(q<1)continue;
   g.fillStyle=`rgba(${110+145*v|0},${135+120*v|0},${175+80*v|0},${Math.min(1,.5+.6*v)})`;g.fillText(RAMP[q],x,y);
  }}
 };
 return{size,draw,setLit};
};
