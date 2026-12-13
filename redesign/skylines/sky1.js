// Oxford skyline in ASCII: the original version (solid silhouette, dense glyphs, slow flicker).
// API: const s=Skyline(canvas); s.size(); s.draw(t); s.setLit(bool)
window.Sky1=(cv)=>{
 const sx=cv.getContext('2d');
 const MONO='ui-monospace,"SF Mono",Menlo,Consolas,monospace';
 let SW=0,SH=0,dpr=1,lit=false;
 const hash=(x,y)=>{let h=Math.sin(x*127.1+y*311.7)*43758.5453;return h-Math.floor(h)};
 const tri=(u,c,w,h)=>Math.abs(u-c)<w?h*(1-Math.abs(u-c)/w):0;
 const box=(u,a,b,h)=>u>=a&&u<=b?h:0;
 const dome=(u,c,w,base,h)=>Math.abs(u-c)<w?base+h*Math.sqrt(1-((u-c)/w)**2):0;
 const sky=u=>Math.max(
  .16+.03*Math.sin(u*40),
  box(u,.03,.11,.30),tri(u,.07,.012,.52),box(u,.055,.085,.36),
  box(u,.15,.23,.26),box(u,.17,.21,.40),tri(u,.19,.022,.62),
  box(u,.30,.44,.30),dome(u,.37,.06,.30,.20),box(u,.364,.376,.56),tri(u,.37,.006,.62),
  box(u,.47,.52,.28),box(u,.485,.505,.46),dome(u,.495,.012,.46,.06),
  box(u,.56,.64,.24),tri(u,.565,.006,.34),tri(u,.635,.006,.34),
  box(u,.67,.71,.34),tri(u,.69,.03,.78),box(u,.684,.696,.44),
  box(u,.76,.86,.27),box(u,.79,.83,.45),tri(u,.79,.004,.5),tri(u,.83,.004,.5),
  box(u,.90,.97,.24),tri(u,.935,.016,.44)
 );
 const dense='#%@&$',mid='+=*x';
 const size=()=>{dpr=Math.min(devicePixelRatio||1,2);SW=cv.clientWidth;SH=cv.clientHeight;cv.width=SW*dpr;cv.height=SH*dpr};
 const draw=t=>{
  sx.setTransform(dpr,0,0,dpr,0,0);sx.clearRect(0,0,SW,SH);
  const cs=SW<600?10:12;sx.font=`500 ${cs*.9}px ${MONO}`;sx.textAlign='center';sx.textBaseline='middle';
  for(let y=cs/2;y<SH;y+=cs)for(let x=cs/2;x<SW;x+=cs){
   const h=sky(x/SW)*SH,top=SH-h,depth=(y-top)/cs;
   const r=hash(x,y),flick=hash(x+Math.floor(t/700),y);
   if(y>=top){
    const edge=depth<1.2;const ch=edge?'#':(depth<4?mid:dense)[Math.floor(flick*4)];
    const on=(lit?r>.9:r>.985)&&depth>2&&y<SH-cs*2;
    sx.fillStyle=on?'#ff5b3a':`rgba(242,245,249,${edge?.9:.28+.35*(1-Math.min(1,depth/18))})`;sx.fillText(on?'■':ch,x,y);
   }else if(r>.992){sx.fillStyle=`rgba(169,187,209,${.25+.5*flick})`;sx.fillText(flick>.5?'·':'+',x,y)}
  }
 };
 return{size,draw,setLit:v=>{lit=v}};
};
