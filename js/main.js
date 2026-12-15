document.querySelectorAll('.qa-list button').forEach(button=>{button.addEventListener('click',()=>{const expanded=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!expanded));document.getElementById(button.getAttribute('aria-controls')).hidden=expanded;button.querySelector('.toggle').textContent=expanded?'+':'−';});});
function updateCompanyHeader(){const y=window.scrollY;document.querySelector('.header').classList.remove('sType');const top=document.querySelector('.topBtn');top.style.transform=y>100?'matrix(1,0,0,1,0,0)':'matrix(1,0,0,1,0,400)';top.style.opacity=y>100?'1':'0';}window.addEventListener('scroll',updateCompanyHeader,{passive:true});updateCompanyHeader();

// Animate campaign content only; company common components remain untouched.
(function initSectionFade(){
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const sections=document.querySelectorAll('main .section:not(#description):not(.fees):not(.account) > .container, .fees > .container > h2, .fees > .container > .subtitle, .account > .container > h2, .account > .container > .subtitle, .account > .container > .btn');
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
    });
  },{threshold:0,rootMargin:'0px 0px -80px 0px'});
  sections.forEach(section=>{section.classList.add('fade');observer.observe(section);});
})();

const backToTop=document.querySelector('.topBtn a');
backToTop.addEventListener('click',function(event){event.preventDefault();window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});

const noticeToggle=document.getElementById('notice-toggle');
noticeToggle.addEventListener('click',()=>{
 const expanded=noticeToggle.getAttribute('aria-expanded')==='true';
 noticeToggle.setAttribute('aria-expanded',String(!expanded));
 document.getElementById('notice-content').hidden=expanded;
 noticeToggle.querySelector('.toggle').textContent=expanded?'+':'−';
});

// Wait until the white panel is substantially in view before its single entrance.
(function(){
 const panel=document.querySelector('#description > .container');
 if(!panel || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 panel.classList.add('panel-wait');
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){panel.classList.add('panel-in');observer.disconnect();}});
 },{threshold:.2,rootMargin:'0px 0px -60px 0px'});
 requestAnimationFrame(()=>requestAnimationFrame(()=>observer.observe(panel)));
})();

// Each card enters once when visible; visible cards in each row are staggered.
(function(){
 if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const observer=new IntersectionObserver(entries=>{
  const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>a.target.dataset.cardOrder-b.target.dataset.cardOrder);
  visible.forEach((entry,index)=>{
   entry.target.style.setProperty('--card-delay',(index*.2)+'s');
   entry.target.classList.add('card-in');observer.unobserve(entry.target);
  });
 },{threshold:.12,rootMargin:'0px 0px -45px 0px'});
 document.querySelectorAll('.fee-grid,.prep-grid').forEach(grid=>{
  Array.from(grid.children).forEach((card,index)=>{card.dataset.cardOrder=index;card.classList.add('card-wait');});
  requestAnimationFrame(()=>requestAnimationFrame(()=>Array.from(grid.children).forEach(card=>observer.observe(card))));
 });
})();
