/* V-IO motion: independent, progressively enhanced; no dependency on app.js. */
(()=>{
 const navButton=document.getElementById('menu'),navLinks=document.getElementById('links');
 function closeNav(focus=false){if(!navLinks?.classList.contains('open'))return;navLinks.classList.remove('open');navButton.setAttribute('aria-expanded','false');if(focus)navButton.focus({preventScroll:true})}
 document.addEventListener('pointerdown',e=>{if(navLinks?.classList.contains('open')&&!navLinks.contains(e.target)&&!navButton.contains(e.target))closeNav()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navLinks?.classList.contains('open')){e.preventDefault();closeNav(true)}});
 window.matchMedia('(min-width:1051px)').addEventListener?.('change',e=>{if(e.matches)closeNav()});
 'use strict';
 const media=window.matchMedia('(prefers-reduced-motion: reduce)');
 if(media.matches)return;
 const marks=[...document.querySelectorAll('.vio-product-mark')];
 const timers=new WeakMap();
 function animate(node,cls,ms){
   if(!node||media.matches)return;
   clearTimeout(timers.get(node));
   node.classList.remove(cls);
   // Restart only this tiny element, never a stage or embedded app.
   void node.getBoundingClientRect().width;
   node.classList.add(cls);
   timers.set(node,setTimeout(()=>{node.classList.remove(cls);timers.delete(node)},ms));
 }
 if('IntersectionObserver' in window){
   const observer=new IntersectionObserver(entries=>{
     for(const entry of entries){if(!entry.isIntersecting)continue;
       observer.unobserve(entry.target);
       const mark=entry.target.matches('.vio-product-mark');
       const pro=entry.target.matches('.vio-plan-banner,.vio-pro-badge');
       animate(entry.target,pro?'vio-pro-reveal':mark?'vio-motion-mark':'vio-motion-enter',pro?1450:mark?1050:480);
     }
   },{threshold:.28});
   document.querySelectorAll('main .heading, main .vio-hero-eyebrow').forEach(el=>observer.observe(el));
   // 2.7: large blocks rise in once. Only blocks that start below the fold are
   // pre-hidden, so nothing visible on load ever blinks.
   const fold=window.innerHeight;
   const blocks=new IntersectionObserver(entries=>{
     for(const entry of entries){if(!entry.isIntersecting)continue;
       blocks.unobserve(entry.target);entry.target.classList.remove('vio-await');
       animate(entry.target,'vio-motion-enter',1000);
     }
   },{threshold:.08,rootMargin:'0px 0px -6% 0px'});
   document.querySelectorAll('main .heading, .laptop, .master-tablet, .rs-card, .features, .theme-showcase, .pricing-trial, .pricing-grid, .osgrid, .download-stats, .rating-layout, .community-grid, .license-grid, .support-grid').forEach(el=>{
     if(el.getBoundingClientRect().top<fold*.92)return;
     if(!el.matches('.heading'))el.classList.add('vio-block');
     el.classList.add('vio-await');
     if(el.matches('.heading'))observer.unobserve(el);
     blocks.observe(el);
   });
   marks.forEach(el=>observer.observe(el));
   document.querySelectorAll('.vio-plan-banner,.vio-pro-badge').forEach(el=>observer.observe(el));
   media.addEventListener?.('change',e=>{if(e.matches){observer.disconnect();document.querySelectorAll('.vio-motion-enter,.vio-motion-mark,.vio-motion-panel,.vio-pro-reveal').forEach(el=>el.classList.remove('vio-motion-enter','vio-motion-mark','vio-motion-panel','vio-pro-reveal'));document.querySelectorAll('.vio-await').forEach(el=>el.classList.remove('vio-await'))}});
 }
 for(const mark of marks){
   const anchor=mark.closest('a');
   if(!anchor)continue;
   anchor.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'||e.pointerType==='pen')animate(mark,'vio-motion-mark',1050)});
   anchor.addEventListener('focus',()=>animate(mark,'vio-motion-mark',1050));
 }
 // Existing tab handlers run first. Animate only the visible Remote controls;
 // not canvas, video, page layout, iframe or other expensive surfaces.
 document.addEventListener('click',e=>{
   const tab=e.target.closest('[data-rs-tab]');
   if(!tab||media.matches)return;
   const panel=[...document.querySelectorAll('#remoteSimulator [data-rs-panel]')].find(p=>p.dataset.rsPanel===tab.dataset.rsTab);
   if(panel&&!panel.hidden)animate(panel,'vio-motion-panel',240);
 });
})();