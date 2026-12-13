const c=document.querySelector('canvas'),x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let w,h,p=[];
function size(){w=c.width=innerWidth;h=c.height=innerHeight;p=Array.from({length:Math.min(110,w*h/14000|0)},()=>({x:Math.random()*w,y:Math.random()*h,a:Math.random()*.4-.2,b:Math.random()*.4-.2}))}
function draw(){x.clearRect(0,0,w,h);p.forEach((d,i)=>{d.x=(d.x+d.a+w)%w;d.y=(d.y+d.b+h)%h;x.fillStyle='#6ee7ff';x.fillRect(d.x,d.y,1.6,1.6);
for(let j=i+1;j<p.length;j++){const e=p[j],r=Math.hypot(d.x-e.x,d.y-e.y);if(r<130){x.strokeStyle=`rgba(140,130,255,${(1-r/130)*.35})`;x.beginPath();x.moveTo(d.x,d.y);x.lineTo(e.x,e.y);x.stroke()}}});
if(!still)requestAnimationFrame(draw)}
onresize=size;size();draw();
