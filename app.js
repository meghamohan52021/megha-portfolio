const $=id=>document.getElementById(id), stage=$('stage'), camera=$('camera'), panel=$('panel');const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const mobile=()=>innerWidth<=600;let active=0,filter='Featured',closed=false,cvMode=false,resumeAvailable=false,mouseX=0,mouseY=0,rx=0,ry=0,W=0,H=0,wideScale=1,wideY=0,lastY=0,readOpen=false,pose=null,jump=null;
const scenes=[{name:'Studio',x:.5,y:.5,z:1},{name:'About',x:.566,y:.56,z:2.7},{name:'AWS',x:.57,y:.21,z:2.15},{name:'Titan',x:.66,y:.21,z:2.15},{name:'UEA',x:.57,y:.26,z:2.15},{name:'Education',x:.745,y:.16,z:3.6},{name:'Projects',x:.337,y:.327,z:2.25},{name:'Skills',x:.835,y:.51,z:2.8},{name:'Certificates',x:.66,y:.38,z:3.05},{name:'Contact',x:.71,y:.585,z:3.9},{name:'Finish',x:.5,y:.5,z:1}];
const lastScene=scenes.length-1;
const isExperience=n=>n>=2&&n<=4;
const isBoard=n=>isExperience(n)||n===5||n===8;
const navItems=[{name:'Studio',scene:0},{name:'About',scene:1},{name:'Experience',scene:2},{name:'Education',scene:5},{name:'Projects',scene:6},{name:'Skills',scene:7},{name:'Certificates',scene:8},{name:'Contact',scene:9},{name:'Finish',scene:10}];
function experienceSection(i){
  const item=experiences[i];
  const tabs=readOpen?'':`<div class="tabrow experience-tabs">${['AWS','Titan','UEA'].map((name,j)=>`<button data-go="${j+2}" aria-pressed="${i===j}">${name}</button>`).join('')}</div>`;
  return `<div class="eyebrow">Experience ${i+1} of 3</div><h2>${item.company}</h2>${tabs}<h3>${item.role}</h3><p>${item.period} | ${item.type}</p><p>${item.description}</p>${chips(item.tech)}${i===0?'<a class="action" target="_blank" rel="noopener" href="https://github.com/meghamohan52021/sample-ai-powered-sdlc-patterns-with-aws">View AWS project</a>':''}`;
}
const chips=a=>`<div class="chips">${a.map(t=>`<span class="chip">${t}</span>`).join('')}</div>`;const sections={1:()=>`<div class="eyebrow">About</div><h2>Hi, I'm Megha.</h2><p>I graduated from the University of East Anglia with First-Class Honours in Computing Science. My interests are software engineering, cloud infrastructure and applied AI.</p><div class="note"><p>I enjoy building applications, working with backend systems and exploring new technologies.</p></div>${chips(['Software engineering','Cloud','AI / ML','Full stack'])}`,2:()=>experienceSection(0),3:()=>experienceSection(1),4:()=>experienceSection(2),5:()=>`<div class="eyebrow">Education</div><h2>${education.degree}</h2><h3>${education.university}</h3><p>${education.period} | ${education.credits} credits</p><div class="degree-result"><div><span>Degree classification</span><strong>${education.classification}</strong></div></div><h3>Modules taken</h3>${education.years.map(y=>`<div class="module-year"><h4>${y.title}</h4><ul>${y.modules.map(m=>`<li>${m}</li>`).join('')}</ul></div>`).join('')}`,6:()=>`<div class="eyebrow">Projects</div><h2>Things I've built.</h2><div class="tabrow">${['Featured','All','AI/ML','Cloud','Mobile','Full Stack'].map(n=>`<button data-filter="${n}" aria-pressed="${filter===n}">${n}</button>`).join('')}</div>${projects.filter(p=>filter==='All'||(filter==='Featured'?['AI Feedback','AI-Powered SDLC Patterns with AWS','AI Train Bot','Sign Language Recognition'].includes(p.title):p.filters.includes(filter))).map(p=>`<div class="list-item"><h3>${p.title}</h3><p>${p.description}</p><a href="${p.github}" target="_blank" rel="noopener">View on GitHub</a></div>`).join('')}`,7:()=>`<div class="eyebrow">Skills</div><h2>Technical skills.</h2>${skills.map(s=>`<h3>${s.category}</h3>${chips(s.items)}`).join('')}`,8:()=>`<div class="eyebrow">Certifications</div><h2>Cloud credentials.</h2>${certifications.map(c=>`<div class="list-item"><h3>${c.title}</h3><p>${c.issued}</p><a href="${c.link}" target="_blank" rel="noopener">Verify credential</a></div>`).join('')}`,9:()=>`<div class="eyebrow">Contact</div><h2>Let's connect.</h2><p>I'm open to software engineering, cloud and AI opportunities.</p><a class="action" href="mailto:meghamohan52021@gmail.com">Email</a><a class="action" href="https://github.com/meghamohan52021" target="_blank" rel="noopener">GitHub</a><a class="action" href="https://www.linkedin.com/in/2004meghamohan/" target="_blank" rel="noopener">LinkedIn</a><button class="action" data-cv>CV</button>`};
const closeHTML='<button class="close" id="close" aria-label="Close content">×</button>';const resumePath = 'assets/resume.pdf';
function cvHTML(){
  return `<div class="eyebrow">Curriculum vitae</div><h2>My CV.</h2>${resumeAvailable ? `<p>Download a copy of my CV for details about my background, projects and experience.</p><a class="action" download="Megha_Mohan_CV.pdf" href="${resumePath}">Download CV (PDF)</a>` : '<p>My CV is available on request.</p><a class="action" href="mailto:meghamohan52021@gmail.com?subject=CV%20request">Request CV</a>'}<a class="action" href="https://www.linkedin.com/in/2004meghamohan/" target="_blank" rel="noopener">LinkedIn</a>`;
}
// GitHub Pages serves the PDF when it is added at assets/resume.pdf.
// Missing PDF has a working contact fallback.
async function checkResume(){
  if(location.protocol === 'file:') return;
  try {
    const response = await fetch(resumePath,{method:'HEAD',cache:'no-cache'});
    resumeAvailable=response.ok && (response.headers.get('content-type')||'').includes('application/pdf');
    if(cvMode) renderPanel();
  } catch { resumeAvailable=false; }
}

function sectionNav(){
  const prev=active-1,next=active+1;
  return {
    top:`<div class="panel-top"><button class="studio-return" data-go="0">Back to studio</button></div>`,
    bottom:`<nav class="panel-nav" aria-label="Explore portfolio"><button class="panel-prev" data-go="${prev}" aria-label="Previous section: ${scenes[prev].name}">Previous</button><button class="panel-next" data-go="${next}" aria-label="Next section: ${scenes[next].name}">Next</button></nav>`
  };
}
function renderPanel(){
  const shown=cvMode||((active>0&&active<lastScene)&&!closed);
  panel.classList.toggle('visible',shown);panel.inert=!shown;
  if(shown){
    if(cvMode){panel.innerHTML=`<div class="panel-top"><button class="studio-return" data-go="0">Back to studio</button>${closeHTML}</div><div class="panel-body">${cvHTML()}</div>`;}
    else{const nav=sectionNav();panel.innerHTML=nav.top+`<div class="panel-body">${sections[active]()}</div>`+nav.bottom;}
    panel.scrollTop=0;
  }
  document.querySelectorAll('.badge-lift').forEach((e,i)=>e.classList.toggle('active',isExperience(active)&&i===active-2));
}
function setActive(n){
  if(n===active)return;
  active=n;closed=false;cvMode=false;stage.dataset.scene=n;stage.dataset.explore=n===0||n===lastScene?"wide":isBoard(n)?"board":"detail";
  $('hero-title').textContent=n===lastScene?'Thanks for stopping by.':'Inside my little studio.';if(n===0||n===lastScene)measure();
  const hint=$('hint');hint.textContent=n===lastScene?'Explore again':'Start tour';hint.dataset.go=n===lastScene?0:1;hint.disabled=n!==0&&n!==lastScene;
  document.querySelectorAll('#nav button').forEach((b,i)=>{const target=navItems[i].scene;if(target===active||(target===2&&isExperience(active)))b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
  renderPanel();
}
function maxScroll(){return $('tour').offsetHeight-stage.offsetHeight}
function go(n){
  n=Math.max(0,Math.min(lastScene,n));closed=false;cvMode=false;
  const target=maxScroll()*n/lastScene;
  // Direct navigation animates straight to the chosen object, not through all intervening sections.
  jump=reduced?null:{from:pose||frame(active),target,scene:n,start:Date.now(),duration:690};
  window.scrollTo({top:target,behavior:'instant'});
  if(active===n)renderPanel();else setActive(n);
}

$('nav').innerHTML=navItems.map(s=>`<button data-go="${s.scene}" ${s.scene===0?'aria-current="step"':''}>${s.name}</button>`).join('');
const lifts=[{x:.509,y:.112,w:.094,h:.112,shape:'polygon(0% 50%,12% 24%,29% 22%,36% 0%,66% 0%,78% 20%,91% 29%,100% 58%,96% 88%,79% 100%,20% 95%,0% 83%)'},{x:.611,y:.113,w:.09,h:.107,shape:'polygon(2% 26%,49% 0%,98% 22%,99% 77%,50% 100%,0% 77%)'},{x:.51,y:.235,w:.096,h:.085,shape:'polygon(0% 20%,10% 0%,85% 0%,100% 20%,100% 80%,85% 100%,12% 100%,0% 80%)'}];$('lifts').innerHTML=lifts.map((b,i)=>`<div class="badge-lift" style="--bl:${b.x*100}%;--bt:${b.y*100}%;--shape:${b.shape}"></div>`).join('');
function wideLayout(screenH,introBottom,footerH,hintH,artH){
  const gap=12;
  const top=introBottom+gap;
  const bottom=screenH-footerH-hintH-2*gap;
  const room=Math.max(1,bottom-top);
  return {scale:Math.min(1,room/Math.max(1,artH)),y:(top+bottom)/2-screenH/2};
}
function measure(){
  const footer=stage.querySelector('.footer'),intro=stage.querySelector('.intro'),hint=$('hint');
  const screenH=stage.clientHeight||innerHeight, footerH=footer?.offsetHeight||64;
  stage.style.setProperty('--footer-space',footerH+'px');
  let availW=innerWidth*(mobile()?.98:.92),availH=screenH*(mobile()?.62:.70);
  W=Math.min(availW,availH*1672/941);H=W*941/1672;
  const introBottom=intro?intro.offsetTop+intro.offsetHeight:(mobile()?125:155);
  const layout=wideLayout(screenH,introBottom,footerH,hint?.offsetHeight||38,H);
  wideScale=layout.scale;wideY=layout.y;
  camera.style.setProperty('--w',W+'px');camera.style.setProperty('--h',H+'px');
  document.querySelectorAll('.badge-lift').forEach((e,i)=>{const b=lifts[i];for(const [k,v] of Object.entries({bw:b.w*W,bh:b.h*H,bx:-b.x*W,by:-b.y*H}))e.style.setProperty('--'+k,v+'px')});
}
function frame(n){const s=scenes[n], ending=n===0||n===lastScene;let z=ending?wideScale:s.z*(mobile()?.8:1);let tx=ending?0:(innerWidth*(mobile()?0:-.225)-(s.x-.5)*W*z);let ty=ending?wideY:(innerHeight*(mobile()?-.215:-.005)-(s.y-.5)*H*z);return [z,tx,ty]}
const mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t);
function tick(){
  if(!readOpen){
    const p=Math.max(0,Math.min(lastScene,window.scrollY/Math.max(1,maxScroll())*lastScene));
    const i=Math.min(lastScene-1,Math.floor(p)),t=p-i;
    const f1=frame(i),f2=frame(i+1);
    const blend=reduced?(t>.5?1:0):ease(Math.max(0,Math.min(1,(t-.18)/.64)));
    let nextPose=f1.map((v,j)=>mix(v,f2[j],blend));
    if(jump){
      if(Math.abs(window.scrollY-jump.target)>8)jump=null;
      else{
        const q=Math.min(1,(Date.now()-jump.start)/jump.duration);
        const end=frame(jump.scene);
        nextPose=jump.from.map((v,j)=>mix(v,end[j],ease(q)));
        if(q>=1)jump=null;
      }
    }
    pose=nextPose;
    const [z,x,y]=pose;
    if(!reduced){rx=mix(rx,mouseX,.07);ry=mix(ry,mouseY,.07)}
    camera.style.transform=`translate(-50%,-50%) translate3d(${x+rx*(z===1?8:2)}px,${y+ry*(z===1?6:2)}px,0) scale(${z})`;
    setActive(Math.round(p));$('progress').style.width=(p/lastScene*100)+'%';
  }
  requestAnimationFrame(tick);
}

window.addEventListener('resize',measure);window.addEventListener('pointermove',e=>{mouseX=e.clientX/innerWidth-.5;mouseY=e.clientY/innerHeight-.5});window.addEventListener('pointerleave',()=>{mouseX=mouseY=0});
function readMode(on){readOpen=on;const r=$('readmode');r.classList.toggle('open',on);r.inert=!on;stage.inert=on;document.body.style.overflow=on?'hidden':'';if(on){$('readcontent').innerHTML=Array.from({length:lastScene-1},(_,i)=>i+1).map(n=>`<section>${sections[n]()}</section>`).join('');$('exitread').focus()}else $('quick').focus()}
function showCV(){if(readOpen)readMode(false);cvMode=true;closed=false;renderPanel();panel.querySelector('.action')?.focus({preventScroll:true})}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-go'))go(+b.dataset.go);if(b.id==='close'){cvMode=false;closed=false;renderPanel()}if(b.id==='cv'||b.hasAttribute('data-cv'))showCV();if(b.id==='quick')readMode(true);if(b.id==='exitread')readMode(false);if(b.hasAttribute('data-filter')){filter=b.dataset.filter;readOpen?readMode(true):renderPanel()}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(readOpen)readMode(false);else if(cvMode){cvMode=false;renderPanel()}else go(0)}});measure();renderPanel();tick();checkResume();
