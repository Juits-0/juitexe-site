import{h,d as l}from"./utils-DsdEpOxI.js";import{l as e,b as $,v as b}from"./content.config-bLXcRCam.js";import{openVideo as f}from"./mobu-world-C2dgu44h.js";import"./experiments-DkaO7VQP.js";import"./main-BeDmCubj.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./preload-helper-BlTxHScW.js";import"./fonts-DF2agCUg.js";import"./stats-BoM-MEPa.js";import"./mobu-draw-CeiifzmU.js";const g=[...e].sort((i,o)=>o.videoN-i.videoN);function T(i,o,m){const c=m?.rest?.[0],p=c?e.find(a=>a.id===c&&a.status==="ready"):null;if(p)return location.replace(p.href),{};const d=h(),s=e.filter(a=>d[a.id]).length,u=s&&s<e.length?e.find(a=>!d[a.id]&&a.status==="ready")?.id:null,v=s?`<div class="lab-progress" role="group" aria-label="Deney ilerlemesi"><div class="lab-progress__bar"><i style="width:${Math.round(s/e.length*100)}%"></i></div><span class="mono">${s}/${e.length} deney tamamlandı${s===e.length?" · hepsi bitti, tebrikler!":""}</span></div>`:"";return i.innerHTML=`
  <section class="view lab-page" data-view="lab">
    <header class="view__head">
      <span class="eyebrow eyebrow--purple">Dünyalar arası · Laboratuvar</span>
      <h1 class="display display--xl">Mekaniği <span class="glow-text">kendin</span> dene.</h1>
      <p class="lede">Videolarda anlattığım ${e.length} mekanik, Mobu'nun Oyun Laboratuvarı'nda oynanabilir deney olarak duruyor. Bir kart seç; deney kendi sayfasında açılır.</p>
      <div class="row"><a class="btn btn--primary" href="${$}">Laboratuvarı aç →</a></div>
      ${v}
    </header>
    <div class="lab-grid">
      ${g.map(a=>{const t=b.find(y=>y.n===a.videoN),n=!!d[a.id],r=a.id===u;return`<article class="card lab-card${n?" is-done":""}${r?" is-next":""}" id="lab-${a.id}">
          <span class="eyebrow">${n?"✓ Tamamlandı":r?"Sıradaki":a.status==="ready"?"Oynanabilir":"Yakında"}</span>
          <h2 class="lab-card__title">${l(a.title)}</h2>
          <p class="lab-card__q muted">${l(a.question)}</p>
          <p class="lab-card__goal">${l(a.blurb)}</p>
          <div class="row lab-card__row">
            ${a.status==="ready"?`<a class="btn btn--sm btn--primary" href="${a.href}">Deneyi oyna →</a>`:'<span class="chip chip--soon">Yakında</span>'}
            ${t?`<button class="btn btn--sm btn--ghost" type="button" data-open-video="${t.n}">Videoyu izle</button>`:""}
          </div>
        </article>`}).join("")}
    </div>
  </section>`,i.firstElementChild.addEventListener("click",a=>{const t=a.target.closest("[data-open-video]");if(!t)return;const n=b.find(r=>r.n===+t.dataset.openVideo);n&&f(n,o)}),{}}export{T as mount};
