const $=s=>document.querySelector(s)
const trial=$('#trial')
if(trial){
 const values=[[[40.24,30.06,21.30,26.32,5.41],[23.80,17.04,1.95,9.99,0]],[[41.30,25.10,21.98,33.41,7.24],[38.69,25.63,1.44,21.15,.16]]]
 trial.onchange=()=>{$('#bars').innerHTML=[1,2,3,5,10].map((v,j)=>'<section>'+v+' µm'+values[trial.selectedIndex].map((a,k)=>'<div class="bar">'+(k?'Sand + biochar':'Sand')+'<div style="width:'+a[j]*2+'%"></div>'+a[j].toFixed(2)+'%</div>').join('')+'</section>').join('')}
 trial.onchange()
}
if($('header')){
 const reduce=matchMedia('(prefers-reduced-motion:reduce)'),clip=x=>Math.max(0,Math.min(x,1)),ease=t=>t*t*(3-2*t)
 const scene=$('.stage'),depth=$('.deep'),pore=$('.pore'),ocean=$('.surface'),intro=$('.intro')
 const canvas=$('canvas'),ctx=canvas.getContext('2d')
 const points=Array.from({length:155},()=>[Math.random(),Math.random(),Math.random()])
 let progress=0,frame=0,last=0
 function dust(t){
 frame=0
 if(reduce.matches||progress<=.12||progress>=.92||document.hidden)return
 frame=requestAnimationFrame(dust)
 if(t-last<32)return
 last=t
 ctx.clearRect(0,0,canvas.width,canvas.height)
 ctx.fillStyle='#ddf7e3'
 for(const [x,y,z] of points){
 const s=1+progress*z*1.6
 ctx.globalAlpha=.12+.48*z
 ctx.beginPath();ctx.arc((.5+(x-.5)*s+.01*Math.sin(t*.0004+y*21))*canvas.width,((y+1+(t*.000012+progress*.18)*z)%1)*canvas.height,.5+z*z*2,0,7);ctx.fill()
 }}
 function scroll(){
 progress=reduce.matches?0:clip(-$('header').getBoundingClientRect().top/Math.max(1,$('header').offsetHeight-scene.offsetHeight))
 const p=progress,a=ease(clip((p-.06)/.32)),b=ease(clip((p-.56)/.32))
 intro.style.opacity=1-clip(p*5)
 intro.inert=p>.2
 ocean.style.transform='scale('+(1+.42*a)+')'
 depth.style.opacity=a;depth.style.transform='scale('+(1+p*.27)+')'
 pore.style.opacity=b;pore.style.transform='scale('+(1+.16*b)+')'
 $('.phrase').style.opacity=clip((p-.27)*9)*(1-clip((p-.51)*8))
 $('.second').style.opacity=clip((p-.74)*7)
 canvas.style.opacity=clip((p-.12)*6)*clip((.92-p)*6)
 $('#counter').textContent='0'+(p<.28?1:p<.69?2:3)
 $('meter').value=.33+p*.67
 if(!frame&&p>.12&&p<.92)frame=requestAnimationFrame(dust)
 }
 function resize(){canvas.width=innerWidth;canvas.height=innerHeight;scroll()}
 resize();addEventListener('resize',resize);addEventListener('scroll',scroll,{passive:true});reduce.addEventListener('change',scroll);document.addEventListener('visibilitychange',scroll)
 if(!reduce.matches){
 intro.animate([{opacity:0,translate:'0 24px'},{opacity:1,translate:'0 0'}],{duration:900,easing:'ease-out'})
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:0,translate:'0 32px'},{opacity:1,translate:'0 0'}],{duration:740,easing:'ease-out'});observer.unobserve(e.target)}}),{threshold:.12})
 document.querySelectorAll('.copy,.split>div,.outlook h2').forEach(el=>observer.observe(el))
 }
}
if('IntersectionObserver' in window){
 const draw=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('drawn',e.isIntersecting)),{threshold:.28})
 document.querySelectorAll('.drawing').forEach(el=>draw.observe(el))
}
