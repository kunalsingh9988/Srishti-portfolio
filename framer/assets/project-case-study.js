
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