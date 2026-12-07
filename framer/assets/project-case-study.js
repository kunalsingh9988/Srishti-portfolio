
(()=> {
const $$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const sections=$$('section[id]');
const rail=document.getElementById('rail');
sections.forEach((sec,i)=>{const a=document.createElement('a');a.className='rt';a.href='#'+sec.id;a.setAttribute('aria-label',sec.dataset.hud||sec.id);a.innerHTML='<i></i><span class="rt-lab">'+(sec.dataset.hud||sec.id)+'</span>';rail.append(a)});
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('seen')})},{threshold:.1});
$$('.reveal,.stagger,.ins,.conv').forEach(el=>observer.observe(el));
function progress(){const total=document.documentElement.scrollHeight-innerHeight;document.getElementById('progress').style.transform='scaleX('+(total>0?scrollY/total:0)+')';let index=0;sections.forEach((sec,i)=>{if(sec.getBoundingClientRect().top<innerHeight*.45)index=i});$$('.rt').forEach((el,i)=>el.classList.toggle('now',i===index))}
addEventListener('scroll',progress,{passive:true});progress();
$$('[data-scope]').forEach(button=>button.addEventListener('click',()=>{const key=button.dataset.scope;$$('[data-scope]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));$$('.scope-panel').forEach(el=>el.classList.toggle('active',el.dataset.panel===key))}));
$$('[data-audience]').forEach(button=>button.addEventListener('click',()=>{const target=document.getElementById('audience-'+button.dataset.audience);$$('[data-audience]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));$$('[data-audience-panel]').forEach(el=>el.hidden=el!==target)}));
$$('.t-tab').forEach(button=>button.addEventListener('click',()=>{button.closest('.t-col').classList.toggle('on');button.setAttribute('aria-expanded',String(button.closest('.t-col').classList.contains('on')))}));
$$('.lf').forEach(button=>button.addEventListener('click',()=>{button.classList.toggle('open');button.setAttribute('aria-expanded',String(button.classList.contains('open')));document.getElementById('lfCount').textContent=$$('.lf.open').length+' of '+$$('.lf').length+' opened'}));
document.getElementById('lfAll').addEventListener('click',()=>{$$('.lf').forEach(el=>{el.classList.add('open');el.setAttribute('aria-expanded','true')});document.getElementById('lfCount').textContent=$$('.lf').length+' of '+$$('.lf').length+' opened'});
$$('[data-filter]').forEach(button=>button.addEventListener('click',()=>{$$('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));$$('.wall-board .note').forEach(el=>el.hidden=button.dataset.filter!=='all'&&el.dataset.theme!==button.dataset.filter)}));
$$('.wall-board .note').forEach(note=>{let drag=null;note.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,tx:parseFloat(note.dataset.x)||0,ty:parseFloat(note.dataset.y)||0};note.setPointerCapture(e.pointerId);note.style.zIndex='5'});note.addEventListener('pointermove',e=>{if(!drag)return;const x=drag.tx+e.clientX-drag.x,y=drag.ty+e.clientY-drag.y;note.dataset.x=x;note.dataset.y=y;note.style.translate=x+'px '+y+'px'});note.addEventListener('pointerup',()=>{drag=null;note.style.zIndex=''})});
const lb=document.getElementById('lb'),lbImage=document.getElementById('lbImg');let prior=null;
function close(){lb.hidden=true;document.body.style.overflow='';prior?.focus()}
$$('.project-shot').forEach(img=>{img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','Enlarge '+img.alt);const open=()=>{prior=img;lbImage.src=img.src;lbImage.alt=img.alt;document.getElementById('lbCap').textContent=img.alt;lb.hidden=false;document.body.style.overflow='hidden';document.getElementById('lbClose').focus()};img.addEventListener('click',open);img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}})});
document.getElementById('lbClose').addEventListener('click',close);lb.addEventListener('click',e=>{if(e.target===lb)close()});addEventListener('keydown',e=>{if(e.key==='Escape'&&!lb.hidden)close()});
})();

(()=>{const cursor=document.querySelector('.case-cursor');addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;document.body.classList.add('has-case-cursor');cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px';cursor.style.visibility='visible'},{passive:true});document.addEventListener('mouseleave',()=>cursor.style.visibility='hidden');addEventListener('blur',()=>cursor.style.visibility='hidden')})();

(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  if (reducedMotion.matches) return;

  document.documentElement.classList.add('case-motion');

  const revealTargets = document.querySelectorAll(
    '.sec-head, .gaps > .gap, .res-grid > *, .ps-tabs, .ps-sheet, .wall, .conv-out, ' +
    '.ins, .ch-grid > .chc, .tree-stage, .case-steps > .gap, .gen-block, .ds-cols > .dsc, .learn2 > .lf, .end-h, .end-p'
  );
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('motion-in');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: .1, rootMargin: '0px 0px -32px 0px' });
  revealTargets.forEach(element => {
    element.classList.add('motion-reveal');
    const siblings = Array.from(element.parentElement.children);
    element.style.setProperty('--motion-order', siblings.indexOf(element) % 4);
    revealObserver.observe(element);
  });

  const heroImage = document.getElementById('heroImg');
  const previewMotion = heroImage.animate([
    { objectPosition: '12% 0%' },
    { objectPosition: '88% 100%' }
  ], { duration: 14000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
  let heroVisible = false;
  function updatePreviewMotion() {
    if (heroVisible && !document.hidden) previewMotion.play();
    else previewMotion.pause();
  }
  new IntersectionObserver(entries => {
    heroVisible = entries[0].isIntersecting;
    updatePreviewMotion();
  }, { threshold: .05 }).observe(heroImage);
  document.addEventListener('visibilitychange', updatePreviewMotion);

  if (finePointer.matches) {
    document.querySelectorAll('.enter .phone, .project-preview, .chc, .dsc').forEach(frame => {
      frame.classList.add('case-tilt');
      frame.addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse') return;
        const bounds = frame.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - .5;
        const y = (event.clientY - bounds.top) / bounds.height - .5;
        frame.style.setProperty('--tilt-x', (-y * 5).toFixed(2) + 'deg');
        frame.style.setProperty('--tilt-y', (x * 7).toFixed(2) + 'deg');
        frame.classList.add('is-pointing');
      });
      frame.addEventListener('pointerleave', () => {
        frame.style.setProperty('--tilt-x', '0deg');
        frame.style.setProperty('--tilt-y', '0deg');
        frame.classList.remove('is-pointing');
      });
    });
  }

  function enterPanel(panel) {
    if (!panel) return;
    panel.classList.add('motion-in');
    panel.getAnimations().forEach(animation => {
      if (animation.id === 'case-panel-enter') animation.cancel();
    });
    const animation = panel.animate([
      { opacity: .1, transform: 'translateY(12px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], { duration: 420, easing: 'cubic-bezier(.2,.7,.3,1)' });
    animation.id = 'case-panel-enter';
  }
  document.addEventListener('click', event => {
    if (event.target.closest('[data-scope]')) enterPanel(document.querySelector('.scope-panel.active'));
    if (event.target.closest('[data-audience]')) enterPanel(document.querySelector('[data-audience-panel]:not([hidden])'));
  });

  const affinity = document.querySelector('#affinity > .wrap');
  const result = affinity.querySelector('.conv-out');
  const svgNamespace = 'http://www.w3.org/2000/svg';
  const connections = document.createElementNS(svgNamespace, 'svg');
  connections.classList.add('case-connections');
  connections.setAttribute('aria-hidden', 'true');
  affinity.append(connections);
  let drawingQueued = false;
  function drawConnections() {
    drawingQueued = false;
    const bounds = affinity.getBoundingClientRect();
    const destination = result.getBoundingClientRect();
    const targetX = destination.left - bounds.left + destination.width / 2;
    const targetY = destination.top - bounds.top + 10;
    connections.setAttribute('viewBox', '0 0 ' + bounds.width + ' ' + bounds.height);
    connections.replaceChildren();
    affinity.querySelectorAll('.wall-board .note:not([hidden])').forEach((note, index) => {
      const start = note.getBoundingClientRect();
      const x = start.left - bounds.left + start.width / 2;
      const y = start.bottom - bounds.top;
      const curveY = y + (targetY - y) * .6;
      const path = document.createElementNS(svgNamespace, 'path');
      path.setAttribute('d', 'M ' + x + ' ' + y + ' C ' + x + ' ' + curveY + ', ' + targetX + ' ' + curveY + ', ' + targetX + ' ' + targetY);
      path.style.animationDelay = (-index * .7) + 's';
      connections.append(path);
    });
  }
  function queueConnections() {
    if (drawingQueued) return;
    drawingQueued = true;
    requestAnimationFrame(drawConnections);
  }
  new ResizeObserver(queueConnections).observe(affinity);
  affinity.addEventListener('pointermove', event => { if (event.buttons) queueConnections(); });
  affinity.addEventListener('pointerup', queueConnections);
  affinity.addEventListener('click', queueConnections);
  new IntersectionObserver(entries => {
    connections.classList.toggle('is-visible', entries[0].isIntersecting);
    if (entries[0].isIntersecting) queueConnections();
  }, { threshold: .05 }).observe(affinity);
  document.fonts.ready.then(queueConnections);

  const journey = document.querySelector('.case-steps');
  const steps = Array.from(journey.children);
  steps.forEach(step => {
    const progress = document.createElement('div');
    progress.className = 'journey-progress';
    progress.setAttribute('aria-hidden', 'true');
    progress.append(document.createElement('i'));
    step.append(progress);
  });
  let journeyTimer = null;
  let journeyVisible = false;
  let currentStep = 0;
  function showStep(index) {
    currentStep = index;
    steps.forEach((step, stepIndex) => step.classList.toggle('is-current', stepIndex === index));
  }
  function updateJourney() {
    clearInterval(journeyTimer);
    journeyTimer = null;
    if (!journeyVisible || document.hidden) return;
    showStep(currentStep);
    journeyTimer = setInterval(() => showStep((currentStep + 1) % steps.length), 4000);
  }
  new IntersectionObserver(entries => {
    journeyVisible = entries[0].isIntersecting;
    updateJourney();
  }, { threshold: .08 }).observe(journey);
  document.addEventListener('visibilitychange', updateJourney);

  reducedMotion.addEventListener('change', event => {
    if (!event.matches) return;
    previewMotion.cancel();
    clearInterval(journeyTimer);
    revealObserver.disconnect();
    document.documentElement.classList.remove('case-motion');
    document.querySelectorAll('.case-tilt').forEach(frame => {
      frame.style.setProperty('--tilt-x', '0deg');
      frame.style.setProperty('--tilt-y', '0deg');
    });
  });
})();
