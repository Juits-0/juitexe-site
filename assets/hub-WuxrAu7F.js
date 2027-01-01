import{d as l,$ as d,p as B,g as G,a as A,b,c as j,l as x}from"./utils-DsdEpOxI.js";import{l as J}from"./main-BeDmCubj.js";import{v as H,s as q,g as z,a as I}from"./content.config-bLXcRCam.js";import{P as N,L as U,O as Y}from"./projects-DwmeeTSk.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./preload-helper-BlTxHScW.js";import"./fonts-DF2agCUg.js";import"./stats-BoM-MEPa.js";import"./experiments-DkaO7VQP.js";const V=[{P:U,mod:"ls",logo:[1200,420],poster:[960,540]},{P:Y,mod:"dc",logo:[1400,620],poster:[1600,900]}];function X(){const e=N.filter(s=>s.hidden).length,c=({P:s,mod:m,logo:r,poster:o})=>`<div class="hub-proj__panel hub-proj__panel--${m}">
      ${s.poster?`<img class="hub-proj__bg" src="${l(s.poster)}" alt="" width="${o[0]}" height="${o[1]}" fetchpriority="high">`:""}
      <div class="hub-proj__main">
        <h3 class="hub-proj__title"><img src="${l(s.logo)}" alt="${l(s.title)}" width="${r[0]}" height="${r[1]}"></h3>
        <p class="hub-proj__line">${l(s.teaser)}</p>
        <a class="btn btn--primary btn--sm hub-proj__go" href="${l(s.url)}" aria-label="Dünyaya gir: ${l(s.title)}">Dünyaya gir <span aria-hidden="true">→</span></a>
      </div>
    </div>`;return`<section class="hub-proj" aria-labelledby="hub-proj-t">
    <h2 class="eyebrow hub-proj__k" id="hub-proj-t">Projeler</h2>
    <div class="hub-proj__panels">${V.map(c).join("")}</div>
    <div class="hub-proj__meta">${'<span class="hub-proj__secret"><span aria-hidden="true">🔒</span><span class="mono">GİZLİ</span></span>'.repeat(e)}<a class="hub-proj__all" href="#/projeler">Tüm projeler <span aria-hidden="true">→</span></a></div>
  </section>`}const K=e=>e.replace(/\/games\/([^/]+)\.\w+$/,"/games/sm/$1.webp");function P(e,c){const s=e.cover?`<img src="${K(e.cover)}" data-full="${e.cover}" alt="" loading="lazy">`:`<div class="cab__noart" style="--tint:${e.tint}"><span>${l(e.title)}</span></div>`;return`<div class="cab cab--${c}" style="--tint:${e.tint}"><div class="cab__marquee"><span>${l(e.title)}</span></div><div class="cab__screen">${s}<i class="cab__scan"></i></div><div class="cab__deck"><i class="cab__stick"></i><i class="cab__btn"></i><i class="cab__btn"></i></div><div class="cab__base"></div></div>`}function ra(e,c){const s=H.filter(a=>a.youtubeId).at(-1)||H.at(-1),m=Object.values(q).filter(a=>a.url).map(a=>`<a class="chip" href="${a.url}" target="_blank" rel="noopener">${l(a.label)} ↗</a>`).join("");e.innerHTML=`
  <section class="hub" id="hub">
    <h1 class="sr-only">JUIT: oyunların arkasındaki mekanikleri Mobu ile anlatan videolar ve oynanabilir oyun deneyleri</h1>
    ${X()}
    <div class="hub__worlds" id="hub-worlds">
      <a class="world world--mobu" href="#/mobu" id="world-mobu">
        <div class="world__layer world__layer--back" data-depth=".35" aria-hidden="true"><i class="world__spot"></i><i class="world__floor"></i></div>
        <div class="world__layer world__layer--mid" data-depth=".7" aria-hidden="true">
          <div class="tv" id="hub-tv" data-occluder>
            <div class="tv__bezel"><div class="tv__screen"><video class="tv__video" muted loop playsinline autoplay preload="metadata" poster="${s.poster}" src="${s.loop}"></video><i class="tv__scan"></i><i class="tv__glass"></i></div>
              <div class="tv__side"><i class="tv__knob"></i><i class="tv__knob"></i><i class="tv__led"></i></div></div>
            <div class="tv__feet"><i></i><i></i></div>
          </div>
        </div>
        <div class="world__text">
          <span class="eyebrow eyebrow--purple">Sol dünya · YouTube</span>
          <h2 class="display display--l">Mobu &amp;<br>Videolar</h2>
          <p class="lede">Oyunların arkasındaki mekanikler, Mobu'nun başına gelenlerle.</p>
          <span class="btn btn--primary">Dünyaya gir →</span>
        </div>
      </a>
      <a class="world world--arcade" href="#/arcade" id="world-arcade">
        <div class="world__layer world__layer--back" data-depth=".35" aria-hidden="true"><i class="world__spot world__spot--arcade"></i><i class="world__floor"></i><i class="world__neon"></i></div>
        <div class="world__layer world__layer--mid" data-depth=".7" aria-hidden="true"><div class="cabs">${z.slice(0,3).map(P).join("")}</div></div>
        <div class="world__text world__text--right">
          <span class="eyebrow eyebrow--purple">Sağ dünya · itch.io</span>
          <h2 class="display display--l">Oyun<br>Salonu</h2>
          <p class="lede">Jam oyunları, prototipler ve oynanabilir deneyler.</p>
          <span class="btn btn--primary">Salona gir →</span>
        </div>
      </a>
    </div>
    <button class="hub__logo" id="hub-logo" type="button" aria-label="JUIT logosu">${J({cls:"hub__logo-svg",id:"hub"})}</button>
    <div class="hub__bottom">
      <p class="hub__tag">${l(I.tagline)}</p>
      <div class="hub__links">${m}<a class="chip" href="#/lab">Deneyler</a><a class="chip" href="#/projeler">Projeler</a><a class="chip" href="#/about">Hakkımda</a><button class="secret-dot" type="button" aria-label="Küçük bir sır" title="…"></button></div>
    </div>
    <p class="hub__hint" aria-hidden="true">← bir dünyaya yaklaş →</p>
  </section>`;const r=d("#hub-worlds"),o=d("#world-mobu"),u=d("#world-arcade"),y=B(),f=G();let v=0,i=0,w=0,E=null,g=!0,T=performance.now(),$=!1;const L=A(".world__layer",e).map(a=>({el:a,d:parseFloat(a.dataset.depth)||.5,x:0,y:0,tx:0,ty:0}));function n(a){a!==E&&(E=a,o.classList.toggle("is-near",a==="mobu"),u.classList.toggle("is-near",a==="arcade"),o.classList.toggle("is-far",a==="arcade"),u.classList.toggle("is-far",a==="mobu"),b.emit("hub:near",a))}function M(a){const p=r.getBoundingClientRect(),t=j((a.clientX-p.left)/p.width),C=j((a.clientY-p.top)/p.height);i=(t-.5)*2,T=performance.now(),$=!1;for(const _ of L){const O=_.el.parentElement.getBoundingClientRect(),D=j((a.clientX-O.left)/O.width)-.5,R=C-.5;_.tx=D*22*_.d,_.ty=R*14*_.d}n(i<-.12?"mobu":i>.12?"arcade":null)}function F(){i=0;for(const a of L)a.tx=0,a.ty=0;n(null)}function S(){if(!g)return;v=x(v,i,.08);const a=1-.32*v,p=1+.32*v;o.style.flexGrow=a.toFixed(3),u.style.flexGrow=p.toFixed(3);for(const t of L)t.x=x(t.x,t.tx,.1),t.y=x(t.y,t.ty,.1),t.el.style.transform=`translate3d(${t.x.toFixed(2)}px,${t.y.toFixed(2)}px,0)`;!$&&performance.now()-T>9e3&&($=!0,b.emit("hub:idle")),w=requestAnimationFrame(S)}f&&!y?(r.addEventListener("pointermove",M),r.addEventListener("pointerleave",F),w=requestAnimationFrame(S)):(e.classList.add("hub--static"),y||setTimeout(()=>{g&&b.emit("hub:idle")},9e3)),o.addEventListener("focus",()=>{i=-.6,n("mobu")}),u.addEventListener("focus",()=>{i=.6,n("arcade")}),o.addEventListener("blur",()=>{f&&(i=0,n(null))}),u.addEventListener("blur",()=>{f&&(i=0,n(null))});const h=d("#hub-logo");h.addEventListener("click",()=>{h.classList.remove("is-bump"),h.offsetWidth,h.classList.add("is-bump"),c.sfx?.play("pop"),b.emit("logo:click")}),d(".secret-dot",e).addEventListener("click",()=>{c.sfx?.play("hover"),b.emit("mobu:react","sus");const a=d(".hub__hint",e);a.textContent="Mobu'ya seslen: klavyede adını yaz…",a.classList.add("is-on")}),A(".cab__screen img",e).forEach(a=>a.addEventListener("error",()=>{a.src=a.dataset.full},{once:!0}));const k=d(".tv__video",e);return y?(k?.removeAttribute("autoplay"),k?.pause?.()):k?.play?.().catch(()=>{}),{destroy(){g=!1,cancelAnimationFrame(w),r.removeEventListener("pointermove",M),r.removeEventListener("pointerleave",F),n(null)}}}export{ra as mount};
