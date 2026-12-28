const button=document.querySelector('#activities button'),items=[...document.querySelectorAll('details')];
function expand(open){
 items.slice(3).forEach(item=>item.hidden=!open);
 button.setAttribute('aria-expanded',open);
 button.textContent=open?'Show fewer activities ↑':'Show all '+items.length+' activities ↓';
}
expand(false);
button.onclick=()=>expand(button.getAttribute('aria-expanded')==='false');
const c=document.querySelector('.hero canvas'),ctx=c.getContext('2d');
function draw(){
 const w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio,2);
 c.width=w*d;c.height=h*d;ctx.scale(d,d);
 function point(i,j){
 const x=i/96,z=j/46;
 const y=.62+.36*z-.26*Math.cos(8*x+4*z)*Math.sin(x*3.8+z*2.3)-.16*Math.sin(14*x-2*z)-.15*x;
 return [x*w,y*h]
 }
 ctx.lineWidth=.65;
 for(let j=0;j<46;j++){
 ctx.strokeStyle='rgba(226,153,100,'+(.43*(1-j/46))+')';ctx.beginPath();
 for(let i=0;i<=96;i++){
 ctx.lineTo(...point(i,j));ctx.lineTo(...point(i,j+1));ctx.moveTo(...point(i,j))
 }ctx.stroke()
 }
}
draw();window.addEventListener('resize',draw)


// Keep the current section highlighted during anchor navigation and manual scrolling.
;(()=>{
 const header=document.querySelector('header');
 const links=Array.from(header.querySelectorAll('nav a'));
 const sections=links.map(link=>document.querySelector(link.hash));
 let queued=false;
 function update(){
   queued=false;
   header.classList.toggle('compact',window.scrollY>16);
   const cutoff=header.offsetHeight+Math.min(100,innerHeight*.17);
   const tops=sections.map(section=>section.getBoundingClientRect().top);
   let active=0;
   tops.forEach((top,i)=>{if(top<=cutoff)active=i});
   if(scrollY>0 && scrollY+innerHeight>=document.documentElement.scrollHeight-2){
     const target=links.findIndex(link=>link.hash===location.hash);
     active=target===2 && tops[2]>=header.offsetHeight-2 ? 2 : links.length-1;
   }
   links.forEach((link,i)=>{
     if(i===active)link.setAttribute('aria-current','location');
     else link.removeAttribute('aria-current');
   })
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}
 for(const event of ['scroll','resize','hashchange','pageshow'])window.addEventListener(event,schedule,{passive:true});
 new ResizeObserver(schedule).observe(document.body);
 update()
})();

