// ASCII Oxford skyline: a shaded illustration drawn off-screen, sampled per cell into characters.
// Usage: const sky = Skyline(canvas, {ink:'#f2f5f9', glow:'#ff5b3a'}); sky.size(); sky.draw(t);
window.Sky3=(cv,o={})=>{
 const g=cv.getContext('2d'),off=document.createElement('canvas'),ox=off.getContext('2d',{willReadFrequently:true});
 const ink=o.ink||'242,245,249',glow=o.glow||'255,91,58',RAMP=' .`:-=+*#%@';
 const MONO='ui-monospace,"SF Mono",Menlo,Consolas,monospace';
 let W=0,H=0,dpr=1,cw=8,ch=12,cols=0,rows=0,L=null,win=null,mouse={x:-1e4,y:-1e4};
 const hash=(a,b)=>{let h=Math.sin(a*127.1+b*311.7)*43758.5453;return h-Math.floor(h)};
 cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top});
 cv.addEventListener('pointerleave',()=>{mouse.x=mouse.y=-1e4});
 const paint=()=>{
  const w=cols*3,h=rows*3;off.width=w;off.height=h;const U=h,gy=h*.93;
  const c=ox;c.fillStyle='#000';c.fillRect(0,0,w,h);
  // sky glow near horizon and moon
  let gr=c.createLinearGradient(0,0,0,gy);gr.addColorStop(0,'rgb(0,0,0)');gr.addColorStop(1,'rgb(16,16,16)');c.fillStyle=gr;c.fillRect(0,0,w,gy);
  const mx=w*.82,my=U*.2,mr=U*.075;
  gr=c.createRadialGradient(mx,my,mr*.8,mx,my,mr*4);gr.addColorStop(0,'rgba(90,90,90,1)');gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(0,0,w,gy);
  c.fillStyle='rgb(235,235,235)';c.beginPath();c.arc(mx,my,mr,0,7);c.fill();
  c.fillStyle='rgb(190,190,190)';c.beginPath();c.arc(mx-mr*.3,my+mr*.2,mr*.22,0,7);c.arc(mx+mr*.35,my-mr*.3,mr*.14,0,7);c.fill();
  // stone with light from the moon (right side brighter)
  const stone=(x0,x1)=>{const s=c.createLinearGradient(x0,0,x1,0);s.addColorStop(0,'rgb(105,105,105)');s.addColorStop(.55,'rgb(160,160,160)');s.addColorStop(1,'rgb(215,215,215)');return s};
  const R=(cx,wd,y0,y1)=>{const x0=cx-wd*U/2,x1=cx+wd*U/2;c.fillStyle=stone(x0,x1);c.fillRect(x0,gy-y1*U,x1-x0,(y1-y0)*U)};
  const T=(cx,wd,y0,y1)=>{c.fillStyle=stone(cx-wd*U/2,cx+wd*U/2);c.beginPath();c.moveTo(cx-wd*U/2,gy-y0*U);c.lineTo(cx,gy-y1*U);c.lineTo(cx+wd*U/2,gy-y0*U);c.fill()};
  const D=(cx,wd,y0,ht)=>{c.fillStyle=stone(cx-wd*U/2,cx+wd*U/2);c.beginPath();c.ellipse(cx,gy-y0*U,wd*U/2,ht*U,0,Math.PI,0);c.fill()};
  const crenel=(x0,x1,y)=>{for(let x=x0;x<x1;x+=U*.03)c.fillRect(x,gy-y*U-U*.018,U*.015,U*.018)};
  const W_=(cx,wd,y0,y1,n,m)=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++){const x=cx-wd*U/2+(i+.5)*wd*U/n,y=gy-(y0+(j+.5)*(y1-y0)/m)*U;const on=hash(x,y)>.6;c.fillStyle=on?'rgb(255,60,40)':'rgb(30,30,30)';c.fillRect(x-U*.006,y-U*.012,U*.012,U*.024)}};
  const X=f=>w*f;
  // background college ranges
  for(const [a,b,hh] of [[0,.19,.15],[.15,.32,.18],[.5,.66,.16],[.64,.8,.2],[.78,1,.16]]){c.fillStyle=stone(X(a),X(b));c.fillRect(X(a),gy-hh*U,X(b)-X(a),hh*U);crenel(X(a),X(b),hh);W_((X(a)+X(b))/2,(X(b)-X(a))/U*.9,.03,hh-.03,Math.max(2,Math.round((b-a)*30)),2)}
  // Magdalen Tower
  let x=X(.07);R(x,.11,0,.66);c.fillStyle=stone(x-U*.06,x+U*.06);for(const d of [-.05,-.017,.017,.05])c.fillRect(x+d*U-U*.008,gy-.76*U,U*.016,U*.1);crenel(x-U*.055,x+U*.055,.66);W_(x,.08,.3,.6,2,3);
  // St Mary's spire
  x=X(.23);R(x,.09,0,.42);for(const d of [-.04,.04]){c.fillRect(x+d*U-U*.008,gy-.5*U,U*.016,U*.08)}T(x,.07,.42,.92);W_(x,.06,.2,.38,2,2);
  // Radcliffe Camera
  x=X(.4);R(x,.46,0,.16);c.fillStyle=stone(x-.2*U,x+.2*U);c.fillRect(x-.19*U,gy-.33*U,.38*U,.17*U);
  for(let i=-8;i<=8;i++){c.fillStyle=i%2?'rgb(45,45,45)':'rgb(170,170,170)';c.fillRect(x+i*.022*U-U*.004,gy-.32*U,U*.008,U*.15)}
  R(x,.34,.33,.37);crenel(x-.17*U,x+.17*U,.37);D(x,.31,.37,.19);
  c.strokeStyle='rgb(40,40,40)';c.lineWidth=U*.005;for(const k of [-.6,-.3,0,.3,.6]){c.beginPath();c.ellipse(x,gy-.37*U,Math.abs(k)*.155*U+.001,.19*U,0,Math.PI*(k<0?1:1.5),Math.PI*(k<0?1.5:2));c.stroke()}
  R(x,.04,.55,.63);D(x,.045,.63,.03);T(x,.012,.66,.7);W_(x,.42,.03,.13,9,1);
  // Sheldonian
  x=X(.58);R(x,.26,0,.24);c.fillStyle=stone(x-.13*U,x+.13*U);c.beginPath();c.moveTo(x-.14*U,gy-.24*U);c.lineTo(x-.04*U,gy-.31*U);c.lineTo(x+.04*U,gy-.31*U);c.lineTo(x+.14*U,gy-.24*U);c.fill();
  R(x,.08,.31,.39);D(x,.08,.39,.05);T(x,.012,.44,.48);W_(x,.22,.05,.2,5,2);
  // Tom Tower
  x=X(.73);R(x,.24,0,.22);crenel(x-.12*U,x+.12*U,.22);R(x,.11,.22,.4);R(x,.085,.4,.5);
  c.fillStyle=stone(x-.045*U,x+.045*U);c.beginPath();c.moveTo(x-.045*U,gy-.5*U);c.quadraticCurveTo(x-.05*U,gy-.6*U,x,gy-.66*U);c.quadraticCurveTo(x+.05*U,gy-.6*U,x+.045*U,gy-.5*U);c.fill();
  T(x,.01,.66,.72);for(const d of [-.06,.06])T(x+d*U,.018,.4,.47);W_(x,.08,.26,.38,2,2);
  // two more spires
  for(const [f,hh] of [[.88,.36],[.95,.3]]){x=X(f);R(x,.07,0,hh);T(x,.055,hh,hh+.32);W_(x,.05,.12,hh-.04,1,2)}
  // trees
  for(let i=0;i<60;i++){const tx=hash(i,1)*w,r=U*(.03+.05*hash(i,2));c.fillStyle=`rgb(${25+20*hash(i,3)},${25+20*hash(i,3)},${25+20*hash(i,3)})`;c.beginPath();c.arc(tx,gy-r*.5,r,0,7);c.fill()}
  c.fillStyle='rgb(18,18,18)';c.fillRect(0,gy,w,h-gy);
  // sample to cells
  const d=ox.getImageData(0,0,w,h).data;L=new Float32Array(cols*rows);win=new Uint8Array(cols*rows);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){let s=0,red=0;for(let b=0;b<3;b++)for(let a=0;a<3;a++){const k=((j*3+b)*w+(i*3+a))*4;s+=d[k+1];if(d[k]-d[k+1]>120)red++}L[j*cols+i]=s/9/255;win[j*cols+i]=red>=3?1:0}
 };
 let CH=null,AL=null,KIND=null;
 const build=()=>{
  const n=cols*rows;CH=new Array(n).fill('');AL=new Float32Array(n);KIND=new Uint8Array(n);
  const B=k=>L[k]>.3||win[k];const top=new Int32Array(cols).fill(rows);
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++)if(B(j*cols+i)){top[i]=j;break}
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const k=j*cols+i;
   if(win[k]){KIND[k]=2;continue}
   if(B(k)){
    const up=j>0&&!B(k-cols),lf=i>0&&!B(k-1),rt=i<cols-1&&!B(k+1);
    if(up){const tl=i>0?top[i-1]:rows,tr=i<cols-1?top[i+1]:rows;CH[k]=(tl>j&&tr>j)?'^':(tl<j&&tr>j)?'\\':(tl>j&&tr<j)?'/':'_';AL[k]=1}
    else if(lf||rt){CH[k]='|';AL[k]=.95}
    else{const v=L[k],r=hash(i,j);const ramp=' .:-=+*';const q=Math.min(6,Math.floor(v*7+r*.6));CH[k]=ramp[q];AL[k]=.2+.55*v}
    KIND[k]=1;continue}
   if(L[k]>.55){CH[k]='@';AL[k]=.95;KIND[k]=3;continue}
   if(L[k]>.16){CH[k]=L[k]>.3?'o':'.';AL[k]=L[k];KIND[k]=3;continue}
   if(hash(i,j)>.988&&j<rows*.7){CH[k]=hash(j,i)>.5?'+':'.';AL[k]=.5;KIND[k]=4}
  }
 };
 const size=()=>{dpr=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cw=W<600?7:9;ch=cw*1.5;cols=Math.ceil(W/cw);rows=Math.ceil(H/ch);paint();build()};
 const draw=t=>{
  if(!CH)return;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
  g.font=`500 ${ch*.82}px ${MONO}`;g.textAlign='center';g.textBaseline='middle';
  const R2=(Math.min(W,H)*.3)**2,ts=t/1000;
  for(let j=0;j<rows;j++){const y=(j+.5)*ch;for(let i=0;i<cols;i++){
   const k=j*cols+i,kd=KIND[k];if(!kd)continue;const x=(i+.5)*cw;
   if(kd===2){const on=hash(i,j+Math.floor(ts/(6+hash(i,j)*14)))>.3;if(on){g.fillStyle=`rgb(${glow})`;g.fillText('#',x,y)}else{g.fillStyle=`rgba(${ink},.3)`;g.fillText(':',x,y)}continue}
   let a=AL[k];if(kd===4)a*=.35+.65*Math.abs(Math.sin(ts*.8+i*3.1+j));
   const dx=x-mouse.x,dy=y-mouse.y,d2=dx*dx+dy*dy;if(d2<R2&&kd===1)a=Math.min(1,a+.5*(1-d2/R2));
   g.fillStyle=`rgba(${ink},${a})`;g.fillText(CH[k],x,y);
  }}
 };
 return{size,draw};
};
