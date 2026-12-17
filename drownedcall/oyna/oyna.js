// Unity Web oynatıcısı. Dosya adları build.json'dan gelir (yayınlama betiği yazar), satır içi betik yok (CSP).
// Sıkıştırma: "decompression fallback" (Content-Encoding başlığı gerekmez; GitHub Pages bunu veremez).
(async () => {
  const canvas = document.getElementById('oyun'), kutu = document.querySelector('.yukleme'), cubuk = kutu.querySelector('progress'), yazi = kutu.querySelector('.yukleme__yazi');
  const hata = m => { yazi.textContent = m; cubuk.hidden = true; kutu.hidden = false; };
  try {
    const b = await (await fetch('build.json', { cache: 'no-cache' })).json();
    await new Promise((ok, red) => { const s = document.createElement('script'); s.src = 'Build/' + b.loader; s.onload = ok; s.onerror = red; document.head.append(s); });
    const u = await createUnityInstance(canvas, {
      dataUrl: 'Build/' + b.data, frameworkUrl: 'Build/' + b.framework, codeUrl: 'Build/' + b.code,
      streamingAssetsUrl: 'StreamingAssets', companyName: b.company || 'JUIT', productName: b.product || 'Oyun', productVersion: b.version || '',
    }, p => { const v = Math.round(p * 100); cubuk.value = v; cubuk.textContent = v + '%'; });
    kutu.hidden = true;
    canvas.focus();
    window.addEventListener('beforeunload', () => u.Quit?.());
  } catch (e) {
    hata('Oyun açılamadı. Sayfayı yenile ya da masaüstü tarayıcıda dene.');
  }
})();
