import{s as p,e}from"./main-BJUUMkB0.js";import{e as s}from"./content.config-bLXcRCam.js";import"./fonts-dhQoNZaw.js";import"./preload-helper-BlTxHScW.js";import"./stats-BoM-MEPa.js";import"./experiments-DkaO7VQP.js";const o={sketch:"✎",bug:"🐛",proto:"⚙"};function g(r,n){const l=p.get("juit.secretFound");return r.innerHTML=`
  <section class="view secret" data-view="cekmece">
    <header class="view__head">
      <span class="eyebrow eyebrow--purple">Gizli alan · ${l?"buldun":"buraya nasıl geldin?"}</span>
      <h1 class="display display--xl">${e(s.title)}</h1>
      <p class="lede">${e(s.blurb)}</p>
    </header>
    <div class="drawer">
      <div class="drawer__front"><i></i><span class="mono">MOBU · ÖZEL</span></div>
      <div class="drawer__items">${s.items.map((a,i)=>`<article class="polaroid${a.image?" polaroid--wide":""}" style="--r:${(i%2?1:-1)*(1.5+i)}deg">${a.image?`<a class="polaroid__pic polaroid__pic--img" href="${a.image}" target="_blank" rel="noopener" title="Tam boy aç"><img src="${a.image}" alt="${e(a.alt||a.title)}" loading="lazy" decoding="async"></a>`:`<div class="polaroid__pic polaroid__pic--${a.kind}"><span>${o[a.kind]||"•"}</span></div>`}<h3>${e(a.title)}</h3><p>${e(a.text)}</p>${a.placeholder?'<span class="chip chip--example">örnek</span>':""}</article>`).join("")}</div>
    </div>
    <p class="muted" style="margin-top:28px;font-size:13px"><a href="#/">Ana sayfaya dön</a></p>
  </section>`,{destroy(){}}}export{g as mount};
