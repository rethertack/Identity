/* Scroll reveals, button ripple and subtle pointer motion. */
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let observer;
  function observeNew(){
    const items=document.querySelectorAll(".reveal:not([data-motion-ready])");
    if(reduced || !("IntersectionObserver" in window)){
      items.forEach(item=>item.classList.add("is-visible"));
      return;
    }
    if(!observer){
      observer=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
          if(entry.isIntersecting){
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },{threshold:.10,rootMargin:"0px 0px -35px 0px"});
    }
    items.forEach(item=>{item.dataset.motionReady="true";observer.observe(item);});
  }
  function addRipple(event){
    const button=event.target.closest(".button,.filter-button,.details-button");
    if(!button || reduced)return;
    const rect=button.getBoundingClientRect();
    const size=Math.max(rect.width,rect.height)*1.4;
    const ripple=document.createElement("span");
    ripple.className="ripple";ripple.style.width=ripple.style.height=`${size}px`;
    ripple.style.left=`${event.clientX-rect.left-size/2}px`;
    ripple.style.top=`${event.clientY-rect.top-size/2}px`;
    button.appendChild(ripple);setTimeout(()=>ripple.remove(),600);
  }
  function init(){
    observeNew();
    document.addEventListener("click",addRipple);
    if(!reduced && window.matchMedia("(hover:hover) and (pointer:fine)").matches){
      document.querySelectorAll(".project-card,.focus-card,.about-card").forEach(card=>{
        card.addEventListener("pointermove",event=>{
          const r=card.getBoundingClientRect(),x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;
          card.style.transform=`perspective(800px) rotateX(${-y*2.5}deg) rotateY(${x*2.5}deg) translateY(-3px)`;
        });
        card.addEventListener("pointerleave",()=>card.style.transform="");
      });
    }
  }
  window.IdentityMotion={observeNew};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();