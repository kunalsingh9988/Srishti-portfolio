const screens=[{"app": "smart-switch", "src": "/framer/assets/app-interfaces/smart-switch/01-start.png", "title": "Launch screen", "wide": false}, {"app": "smart-switch", "src": "/framer/assets/app-interfaces/smart-switch/02-welcome.png", "title": "Sign in and create an account", "wide": false}, {"app": "smart-switch", "src": "/framer/assets/app-interfaces/smart-switch/03-automation.png", "title": "Smart automation onboarding", "wide": false}, {"app": "smart-switch", "src": "/framer/assets/app-interfaces/smart-switch/04-home.png", "title": "Home and connected devices", "wide": false}, {"app": "smart-switch", "src": "/framer/assets/app-interfaces/smart-switch/05-rooms.png", "title": "Room overview", "wide": false}, {"app": "smart-switch", "src": "/framer/assets/app-interfaces/smart-switch/06-living-room.png", "title": "Living room controls", "wide": false}, {"app": "aurora", "src": "/framer/assets/app-interfaces/aurora/01-launch.png", "title": "Launch screen", "wide": false}, {"app": "aurora", "src": "/framer/assets/app-interfaces/aurora/02-welcome.png", "title": "Sign in or browse as a guest", "wide": false}, {"app": "aurora", "src": "/framer/assets/app-interfaces/aurora/03-home.png", "title": "Home and jewellery discovery", "wide": true}, {"app": "aurora", "src": "/framer/assets/app-interfaces/aurora/04-categories.png", "title": "Shop by category", "wide": false}, {"app": "aurora", "src": "/framer/assets/app-interfaces/aurora/05-offers.png", "title": "Offers and rewards", "wide": false}, {"app": "aurora", "src": "/framer/assets/app-interfaces/aurora/06-product.png", "title": "Product details", "wide": false}, {"app": "aurora", "src": "/framer/assets/app-interfaces/aurora/07-cart.png", "title": "Cart and checkout", "wide": false}];

let dialog,index=0,returnFocus;
function render(){
 const screen=screens[index],app=screen.app==='aurora'?'Aurora':'Smart Switch';
 dialog.querySelector('.app-dialog-title').textContent=app+' — '+screen.title;
 const image=dialog.querySelector('img');image.src=screen.src;image.alt=app+' — '+screen.title;image.className=screen.wide?'app-wide':'';
 dialog.querySelector('.app-full-scroll').scrollTop=0;
 dialog.querySelector('[data-app-prev]').disabled=index===0;dialog.querySelector('[data-app-next]').disabled=index===screens.length-1;
 dialog.querySelector('[data-app-count]').textContent=(index+1)+' / '+screens.length;
}
function ensureDialog(){
 if(dialog)return;
 dialog=document.createElement('dialog');dialog.className='app-screen-dialog';dialog.setAttribute('aria-label','App screen preview');dialog.setAttribute('data-lenis-prevent','');
 dialog.innerHTML='<header class="app-dialog-head"><h2 class="app-dialog-title"></h2><button class="app-dialog-close" type="button" aria-label="Close screen preview">×</button></header><div class="app-full-scroll" data-lenis-prevent><div class="app-full-canvas"><img alt=""></div></div><footer class="app-dialog-controls"><button type="button" data-app-prev aria-label="Previous screen">← Previous</button><span data-app-count></span><button type="button" data-app-next aria-label="Next screen">Next →</button></footer>';
 document.body.append(dialog);
 dialog.querySelector('.app-dialog-close').addEventListener('click',()=>dialog.close());
 dialog.querySelector('[data-app-prev]').addEventListener('click',()=>{if(index>0){index--;render();}});
 dialog.querySelector('[data-app-next]').addEventListener('click',()=>{if(index<screens.length-1){index++;render();}});
 dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const box=dialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();});
 dialog.addEventListener('keydown',event=>{if(event.key==='ArrowRight'&&index<screens.length-1){index++;render();}if(event.key==='ArrowLeft'&&index>0){index--;render();}});
 dialog.addEventListener('close',()=>returnFocus?.isConnected&&returnFocus.focus());
}
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-app-screen]');if(!button)return;
 index=Number(button.dataset.appScreen);if(!screens[index])return;
 returnFocus=button;ensureDialog();render();dialog.showModal();
});

// Add full-design previews to the original animated mockups without changing their layout.
function markMockups(){
 document.querySelectorAll('main img[src^="/framer/assets/app-interfaces/"]').forEach(image=>{
  const mockup=image.closest('.framer-gHccB,.framer-r9imU');if(!mockup)return;
  const path=new URL(image.src,location.href).pathname,index=screens.findIndex(screen=>screen.src===path);if(index<0)return;
  mockup.dataset.appScreen=String(index);mockup.setAttribute('role','button');mockup.tabIndex=0;
  mockup.setAttribute('aria-label','Open full design: '+(screens[index].app==='aurora'?'Aurora':'Smart Switch')+' — '+screens[index].title);
 });
}
let pending=false;
new MutationObserver(()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;markMockups();});}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
markMockups();
document.addEventListener('keydown',event=>{if((event.key==='Enter'||event.key===' ')&&event.target.matches('main [data-app-screen]')){event.preventDefault();event.target.click();}});
