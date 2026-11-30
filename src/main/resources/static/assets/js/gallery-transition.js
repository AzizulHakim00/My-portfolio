(() => {
  "use strict";
  // Two-layer stage transition: keep the existing decoded frame on screen until the next is ready.
  window.portfolioImageTransition = stage => {
    let token = 0;
    let overlay = null;
    let animations = [];
    const clear = () => {
      animations.forEach(a => a.cancel());
      animations = [];
      overlay?.remove();
      overlay = null;
    };
    const reset = () => { token++; clear(); };
    const show = (src, alt, immediate = false) => {
      const id = ++token;
      clear();
      if (immediate || !stage.getAttribute("src") || !stage.complete || !stage.naturalWidth || window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof stage.animate !== "function") {
        stage.src = src; stage.alt = alt; return;
      }
      if (stage.src === new URL(src, document.baseURI).href) { stage.alt = alt; return; }
      const next = new Image();
      next.alt = "";
      next.onload = () => {
        if (id !== token || !stage.isConnected) return;
        const parent = stage.parentElement;
        const rect = stage.getBoundingClientRect();
        if (!rect.width || !rect.height) { stage.src = src; stage.alt = alt; return; }
        const bounds = parent.getBoundingClientRect();
        if (getComputedStyle(parent).position === "static") parent.style.position = "relative";
        Object.assign(next.style,{position:"absolute",top:(rect.top-bounds.top-parent.clientTop)+"px",left:(rect.left-bounds.left-parent.clientLeft)+"px",width:rect.width+"px",height:rect.height+"px",maxHeight:"none",objectFit:getComputedStyle(stage).objectFit,objectPosition:getComputedStyle(stage).objectPosition,background:getComputedStyle(parent).backgroundColor,zIndex:"1",pointerEvents:"none"});
        next.setAttribute("aria-hidden","true");
        overlay = next;
        parent.append(next);
        const options={duration:1050,easing:"cubic-bezier(.22,.61,.36,1)",fill:"both"};
        const enter=next.animate([{opacity:0,transform:"translate3d(13%,0,0)"},{opacity:1,transform:"translate3d(0,0,0)"}],options);
        const exit=stage.animate([{transform:"translate3d(0,0,0)"},{transform:"translate3d(-8%,0,0)"}],options);
        animations=[enter,exit];
        enter.onfinish=()=>{
          if(id!==token)return;
          stage.src=src;stage.alt=alt;
          // Give the stage a paint before dropping the already-decoded overlay.
          requestAnimationFrame(()=>{if(id===token)clear();});
        };
      };
      next.src=src;
    };
    return {show,reset};
  };
})();
