/* V4 motion controller: vanilla JavaScript, progressive enhancement. */
(() => {
  "use strict";
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  function reveal(){
    const items=$$(".reveal");
    if(reduce||!("IntersectionObserver" in window)){items.forEach(x=>x.classList.add("is-visible"));return}
    items.forEach((el,i)=>{if(el.closest(".hero"))return;if(el.matches(".section-heading"))el.classList.add(i%2?"motion-right":"motion-left");else if(el.matches(".project-card,.focus-card,.about-card,.journey-card,.presence-card"))el.classList.add("motion-scale")});
    const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("is-visible");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -7% 0px"});
    items.forEach(el=>io.observe(el));
    window.IdentityMotionV4={refresh:()=>$$(".reveal:not(.is-visible)").forEach(el=>io.observe(el))};
  }
  function tilt(){
    if(reduce||!fine)return;
    const selector=".about-card,.focus-card,.project-card,.journey-card,.presence-card,.tech-panel,.principle-card";
    const bind=scope=>$(selector,scope)&&$$(selector,scope).forEach(card=>{if(card.dataset.v4Tilt)return;card.dataset.v4Tilt="1";
      card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateX(${-y*5}deg) rotateY(${x*6}deg) translateY(-3px)`},{passive:true});
      card.addEventListener("pointerleave",()=>card.style.transform="");
    });
    bind(document);
    new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1)bind(n)}))).observe(document.body,{childList:true,subtree:true});
  }
  function progress(){
    const bar=$("#scroll-progress");if(!bar)return;let queued=false;
    const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=`${max>0?scrollY/max*100:0}%`;queued=false};
    addEventListener("scroll",()=>{if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true});addEventListener("resize",update,{passive:true});update();
  }
  function parallax(){
    const hero=$("#hero-parallax");if(reduce||!fine||!hero)return;
    hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5,p=$(".hero-portrait",hero);if(p)p.style.transform=`translate3d(${x*8}px,${y*6}px,0) rotateY(${x*3}deg)`},{passive:true});
    hero.addEventListener("pointerleave",()=>{const p=$(".hero-portrait",hero);if(p)p.style.transform=""});
  }
  function start(){reveal();tilt();progress();parallax()}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();