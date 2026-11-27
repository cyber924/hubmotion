(()=>{'use strict';
const scenes=[
 {k:'01 — KINETIC TYPOGRAPHY',t:'MAKE<br>IT <em>MOVE.</em>',d:'이미지에서 시작하는 새로운 이야기',c:'#d4fa60'},
 {k:'02 — BRAND STORY',t:'BUILD<br><em>YOUR</em> STORY.',d:'브랜드의 가치를 움직이는 장면으로',c:'#f3bd88'},
 {k:'03 — CREATIVE TRANSITION',t:'FRAME<br>BY <em>FRAME.</em>',d:'장면과 장면을 연결하는 감각적인 전환',c:'#a9d7e3'},
 {k:'04 — AI MOTION STUDIO',t:'IMAGINE.<br><em>CREATE.</em>',d:'AI와 함께 완성하는 나만의 모션그래픽',c:'#d4fa60'}
];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('[data-motion-stage]').forEach(stage=>{
 const canvas=stage.querySelector('canvas'),ctx=canvas.getContext('2d'),copy=stage.querySelector('.hm-stage-copy'),toggle=stage.querySelector('[data-hm-toggle]'),progress=stage.querySelector('[data-hm-progress]');
 let width=1,height=1,index=0,elapsed=0,last=0,raf=0,visible=false,paused=reduced.matches,phase=0,mx=0,my=0;
 function resize(){const r=stage.getBoundingClientRect(),d=Math.min(devicePixelRatio,1.5);width=r.width;height=r.height;canvas.width=Math.max(1,Math.round(width*d));canvas.height=Math.max(1,Math.round(height*d));if(ctx)ctx.setTransform(d,0,0,d,0,0);draw();}
 function draw(){if(!ctx)return;ctx.clearRect(0,0,width,height);const cx=width*.74+mx*15,cy=height*.48+my*12,r=Math.min(width,height)*.34,c=scenes[index].c;
 ctx.save();ctx.translate(cx,cy);ctx.rotate(phase*.18);
 for(let n=0;n<9;n++){ctx.beginPath();ctx.ellipse(0,0,r*(.45+n*.07),r*(.17+n*.065),n*.41+phase*.25,0,Math.PI*2);ctx.strokeStyle=c;ctx.globalAlpha=.09+n*.025;ctx.lineWidth=1;ctx.stroke();}
 for(let n=0;n<64;n++){const a=n*2.399+phase*.25,rad=r*(.45+(n%13)/20);const x=Math.cos(a)*rad,y=Math.sin(a)*rad*.75;ctx.globalAlpha=.2+(n%5)*.13;ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,n%7===0?2.4:1,0,Math.PI*2);ctx.fill();}
 ctx.globalAlpha=.7;ctx.strokeStyle=c;ctx.lineWidth=1.6;for(let n=0;n<4;n++){ctx.beginPath();for(let i=0;i<=6;i++){const a=i*Math.PI/3+phase*.3+n*.24,rr=r*(.35+n*.14);const x=Math.cos(a)*rr,y=Math.sin(a)*rr*.72;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.stroke();}ctx.restore();}
 function select(n){index=(n+scenes.length)%scenes.length;elapsed=0;const x=scenes[index];stage.querySelector('[data-hm-count]').textContent='0'+(index+1)+' / 04';stage.querySelector('[data-hm-kicker]').textContent=x.k;stage.querySelector('[data-hm-title]').innerHTML=x.t;stage.querySelector('[data-hm-description]').textContent=x.d;copy.classList.remove('hm-change');void copy.offsetWidth;copy.classList.add('hm-change');progress.style.transform='scaleX(0)';draw();}
 function tick(t){raf=0;if(!visible||document.hidden||paused)return;const dt=last?Math.min(t-last,70):0;last=t;elapsed+=dt;phase+=dt*.001;if(elapsed>=4800)select(index+1);progress.style.transform='scaleX('+elapsed/4800+')';draw();raf=requestAnimationFrame(tick);}
 function sync(){stage.classList.toggle('is-paused',paused);toggle.textContent=paused?'▶':'Ⅱ';toggle.setAttribute('aria-label',paused?'쇼릴 재생':'쇼릴 일시정지');if(!paused&&visible&&!document.hidden&&!raf){last=0;raf=requestAnimationFrame(tick);}else if((paused||!visible||document.hidden)&&raf){cancelAnimationFrame(raf);raf=0;}}
 toggle.addEventListener('click',()=>{paused=!paused;sync();});stage.querySelector('[data-hm-prev]').addEventListener('click',()=>select(index-1));stage.querySelector('[data-hm-next]').addEventListener('click',()=>select(index+1));
 stage.addEventListener('pointermove',e=>{if(reduced.matches)return;const r=stage.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*2-1;my=(e.clientY-r.top)/r.height*2-1;stage.style.setProperty('--mx',mx*7+'px');stage.style.setProperty('--my',my*5+'px');if(paused)draw();});
 stage.addEventListener('pointerleave',()=>{mx=my=0;stage.style.setProperty('--mx','0px');stage.style.setProperty('--my','0px');if(paused)draw();});
 if('ResizeObserver'in window)new ResizeObserver(resize).observe(stage);else window.addEventListener('resize',resize);
 if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync();},{threshold:.1}).observe(stage);else visible=true;
 document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',()=>{paused=reduced.matches;sync();});resize();sync();
});
if('IntersectionObserver'in window&&!reduced.matches){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('hm-visible');io.unobserve(e.target);}}),{threshold:.1});document.querySelectorAll('.solutions .solution-section .section-intro,.solutions .solution-grid article,.solutions .steps>div,.solutions .solution-contact,.process .steps>div').forEach((el,i)=>{el.classList.add('hm-reveal');el.style.setProperty('--hm-delay',Math.min(i%4*70,210)+'ms');io.observe(el);});}
})();