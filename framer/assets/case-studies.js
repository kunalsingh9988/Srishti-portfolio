
export function initCaseStudies(){
 const page=document.querySelector('.cs-page');if(!page||page.dataset.csReady)return;page.dataset.csReady='true';
 const menu=page.querySelector('.cs-menu'),nav=page.querySelector('#cs-navigation');
 const closeMenu=()=>{nav?.classList.remove('is-open');menu?.setAttribute('aria-expanded','false');};
 menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});
 nav?.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.cs-header'))closeMenu();});
 const chapters=[...page.querySelectorAll('.cs-chapter')],links=[...page.querySelectorAll('[data-chapter-link]')],progress=page.querySelector('.cs-progress>div');
 let queued=false;const update=()=>{queued=false;const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=(max?Math.min(100,scrollY/max*100):0)+'%';let current=chapters[0];for(const section of chapters){if(section.getBoundingClientRect().top<=170)current=section;}if(max-scrollY<3)current=chapters[chapters.length-1];for(const link of links){if(link.dataset.chapterLink===current?.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}};
 addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update);}},{passive:true});addEventListener('resize',update);update();

 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(!reduced.matches){
  if(matchMedia('(hover: hover) and (pointer: fine)').matches)for(const card of page.querySelectorAll('.cs-study-card')){
   let frame;card.addEventListener('pointermove',e=>{if(reduced.matches)return;cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(1600px) rotateX(${-y*1.8}deg) rotateY(${x*1.8}deg)`;});});
   card.addEventListener('pointerleave',()=>{cancelAnimationFrame(frame);card.style.transform='';});
  }
  const entrance=[...page.querySelectorAll('.cs-collection-top,.cs-reader-top,.cs-index-intro h1,.cs-index-copy,.cs-reader-intro>div,.cs-study-jumps')];
  entrance.forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'translateY(0)'}],{duration:850,delay:i*85,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}));
  const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;observer.unobserve(entry.target);if(reduced.matches)continue;entry.target.animate([{opacity:0,transform:'translateY(28px)'},{opacity:1,transform:'translateY(0)'}],{duration:900,easing:'cubic-bezier(.16,1,.3,1)'});}},{threshold:0,rootMargin:'0px 0px -35px 0px'});
  page.querySelectorAll('.cs-study-card,.cs-chapter-heading,.cs-board figcaption,.cs-study-end').forEach(el=>observer.observe(el));
 }
 const viewer=page.querySelector('.cs-viewer');if(!viewer)return;
 const boards=[...page.querySelectorAll('.cs-board')],image=viewer.querySelector('img'),scroller=viewer.querySelector('.cs-viewer-scroll'),title=viewer.querySelector('.cs-viewer-title'),zoom=viewer.querySelector('[data-viewer-zoom]');let selected=0,trigger;
 const render=()=>{const source=boards[selected].querySelector('img');image.src=source.src;image.alt=source.alt;image.classList.remove('is-zoomed');zoom.textContent='Zoom in';zoom.setAttribute('aria-pressed','false');title.textContent=String(selected+1).padStart(2,'0')+' / '+boards.length+' — '+boards[selected].querySelector('figcaption>span').textContent.trim().slice(3);scroller.scrollTo(0,0);viewer.querySelector('[data-viewer-prev]').disabled=selected===0;viewer.querySelector('[data-viewer-next]').disabled=selected===boards.length-1;};
 for(const button of page.querySelectorAll('[data-open-board]'))button.addEventListener('click',()=>{selected=Number(button.dataset.openBoard)-1;trigger=button;render();viewer.showModal();});
 viewer.querySelector('[data-viewer-close]').addEventListener('click',()=>viewer.close());viewer.addEventListener('close',()=>{image.removeAttribute('src');trigger?.focus({preventScroll:true});});
 const move=delta=>{const next=selected+delta;if(next>=0&&next<boards.length){selected=next;render();}};
 viewer.querySelector('[data-viewer-prev]').addEventListener('click',()=>move(-1));viewer.querySelector('[data-viewer-next]').addEventListener('click',()=>move(1));
 zoom.addEventListener('click',()=>{const enabled=image.classList.toggle('is-zoomed');zoom.setAttribute('aria-pressed',String(enabled));zoom.textContent=enabled?'Fit width':'Zoom in';});
 viewer.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();viewer.close();}if(e.key==='ArrowRight'){e.preventDefault();move(1);}if(e.key==='ArrowLeft'){e.preventDefault();move(-1);}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initCaseStudies,{once:true});else initCaseStudies();
