/* typing */
(function(){
  const words=["Aspiring AI/ML engineer","Python + MySQL builder","Hackathon participant","ECE student at UIET"];
  const el=document.getElementById('typed');let w=0,i=0,del=false;
  (function tick(){
    const word=words[w];el.textContent=word.slice(0,i);
    if(!del&&i===word.length){del=true;return setTimeout(tick,1500)}
    if(del&&i===0){del=false;w=(w+1)%words.length}
    i+=del?-1:1;setTimeout(tick,del?35:70);
  })();
})();

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* 3D tilt on scrapbook pieces */
document.querySelectorAll('[data-tilt]').forEach(el=>{
  const t=el.classList.contains('piece')?el:el.querySelector('.piece');
  if(!t)return;
  el.addEventListener('mousemove',e=>{
    const r=el.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    t.style.setProperty('--ry',(x*10)+'deg');
    t.style.setProperty('--rx',(-y*10)+'deg');
  });
  el.addEventListener('mouseleave',()=>{t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')});
});

/* copy email */
document.getElementById('copy').addEventListener('click',function(){
  const b=this;
  const done=()=>{b.textContent='Copied ✓';setTimeout(()=>b.textContent='Copy email',1800)};
  if(navigator.clipboard)navigator.clipboard.writeText('ankitakarwasra12@gmail.com').then(done).catch(done);else done();
});

/* sparkle cursor trail */
if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  let last=0;
  window.addEventListener('mousemove',e=>{
    const n=performance.now();if(n-last<45)return;last=n;
    const s=document.createElement('span');s.className='spark';s.textContent=Math.random()>.5?'✦':'✧';
    s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';
    s.style.setProperty('--dx',(Math.random()*50-25)+'px');s.style.setProperty('--dy',(Math.random()*40+10)+'px');
    s.style.color=['#ffcf6b','#7ef0d4','#ff7ac8'][Math.floor(Math.random()*3)];
    document.body.appendChild(s);setTimeout(()=>s.remove(),900);
  });
}

/* living night-sky background */
(function(){
  const cv=document.getElementById('sky'),ctx=cv.getContext('2d');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W,H,dpr,stars=[],nodes=[],flies=[],shoot=[],floats=[];
  const mouse={x:-9999,y:-9999};
  const syms=['{ }','</>','01','Ω','Σ','λ','π','≈','()','#','∞','→'];

  function resize(){
    dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;
    cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    stars=Array.from({length:Math.floor(W*H/6000)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.2,p:Math.random()*6.28,s:Math.random()*.025+.006}));
    nodes=Array.from({length:Math.min(70,Math.floor(W*H/17000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3}));
    flies=Array.from({length:Math.min(34,Math.floor(W/40))},()=>({x:Math.random()*W,y:Math.random()*H,a:Math.random()*6.28,sp:Math.random()*.5+.2,ph:Math.random()*6.28}));
    floats=Array.from({length:Math.min(18,Math.floor(W/70))},()=>({x:Math.random()*W,y:Math.random()*H,t:syms[Math.floor(Math.random()*syms.length)],sp:Math.random()*.25+.08,a:Math.random()*.16+.06,sz:Math.random()*14+14,ph:Math.random()*6.28}));
  }
  function spawn(){shoot.push({x:Math.random()*W*.8+W*.2,y:Math.random()*H*.35,vx:-(Math.random()*5+7),vy:Math.random()*2.5+3.5,l:1})}

  function frame(){
    ctx.clearRect(0,0,W,H);
    for(const s of stars){s.p+=s.s;ctx.fillStyle=`rgba(255,244,214,${.3+.7*Math.abs(Math.sin(s.p))})`;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.283);ctx.fill()}

    ctx.textAlign='center';
    for(const f of floats){
      if(!reduce){f.y-=f.sp;f.ph+=.01;f.x+=Math.sin(f.ph)*.2;if(f.y<-30){f.y=H+30;f.x=Math.random()*W}}
      ctx.font=`700 ${f.sz}px 'DM Sans',monospace`;ctx.fillStyle=`rgba(154,134,255,${f.a})`;ctx.fillText(f.t,f.x,f.y);
    }

    for(const n of nodes){if(!reduce){n.x+=n.vx;n.y+=n.vy}if(n.x<0||n.x>W)n.vx*=-1;if(n.y<0||n.y>H)n.vy*=-1}
    for(let i=0;i<nodes.length;i++){
      const a=nodes[i];
      for(let j=i+1;j<nodes.length;j++){const b=nodes[j],d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d<130){ctx.strokeStyle=`rgba(154,134,255,${(1-d/130)*.28})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
      const dm=Math.hypot(a.x-mouse.x,a.y-mouse.y);
      if(dm<180){ctx.strokeStyle=`rgba(126,240,212,${(1-dm/180)*.8})`;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(mouse.x,mouse.y);ctx.stroke()}
      ctx.fillStyle='rgba(126,240,212,.8)';ctx.beginPath();ctx.arc(a.x,a.y,1.9,0,6.283);ctx.fill();
    }

    for(const f of flies){
      if(!reduce){f.a+=(Math.random()-.5)*.25;f.x+=Math.cos(f.a)*f.sp;f.y+=Math.sin(f.a)*f.sp;f.ph+=.04;
        if(f.x<0)f.x=W;if(f.x>W)f.x=0;if(f.y<0)f.y=H;if(f.y>H)f.y=0}
      const al=.35+.65*Math.abs(Math.sin(f.ph));
      const g=ctx.createRadialGradient(f.x,f.y,0,f.x,f.y,13);
      g.addColorStop(0,`rgba(255,226,120,${al})`);g.addColorStop(1,'rgba(255,226,120,0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,f.y,13,0,6.283);ctx.fill();
    }

    for(let i=shoot.length-1;i>=0;i--){
      const s=shoot[i];s.x+=s.vx;s.y+=s.vy;s.l-=.012;
      const g=ctx.createLinearGradient(s.x,s.y,s.x-s.vx*10,s.y-s.vy*10);
      g.addColorStop(0,`rgba(255,235,170,${s.l})`);g.addColorStop(1,'rgba(255,235,170,0)');
      ctx.strokeStyle=g;ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(s.x-s.vx*10,s.y-s.vy*10);ctx.stroke();
      if(s.l<=0||s.x<-60||s.y>H+60)shoot.splice(i,1);
    }
    if(!reduce)requestAnimationFrame(frame);
  }
  addEventListener('resize',resize);
  addEventListener('mousemove',e=>{mouse.x=e.clientX;mouse.y=e.clientY});
  addEventListener('mouseleave',()=>{mouse.x=mouse.y=-9999});
  resize();frame();
  if(!reduce)(function loop(){spawn();setTimeout(loop,3000+Math.random()*3500)})();
})();
