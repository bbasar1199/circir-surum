const SURUM = "26.12.310055", DOSYALAR = ["./","akilli-arama.js","aktarim.js","ay.png","barkod.js","bekleme-fon.jpg","bekleme-fon2.jpg","bekleme-fon3.jpg","bekleme-fon6.jpg","cekirdek.js","cep-bas.js","cep-son.js","cep.css","circir-180.png","circir-192.png","circir-512.png","circir.ico","dil-ar-yardim.js","dil-ar.js","dil-en-yardim.js","dil-en.js","dil.js","dunya.png","ebelge.js","ek-akilli.js","ek-balya-tartim.js","ek-banka.js","ek-belge-ek.js","ek-bilge.js","ek-butce.js","ek-cihaz.js","ek-eski-takip.js","ek-eskicek.js","ek-eskiden.js","ek-finans.js","ek-fireli.js","ek-gun-bazli.js","ek-kamera.js","ek-lot.js","ek-masraf.js","ek-moduller.js","ek-musavir.js","ek-mutabakat.js","ek-nem.js","ek-onay.js","ek-ortak.js","ek-pratik.js","ek-silo.js","ek-telefon.js","islemler.js","kilavuz.html","kodlar.js","manifest.json","matbu.js","metal-doku.jpg","moduller.js","muhasebe-beyan.js","muhasebe-bordro.js","muhasebe-otomatik.js","muhasebe.js","pazar.js","rapor.js","rehber.js","renkanaliz.js","sektor.js","style.css","surum.txt","tedarikci.js","yardim.js"], ON = 'circir-cep-', AD = ON + SURUM;
self.addEventListener('install', e => e.waitUntil(caches.open(AD).then(c => c.addAll(DOSYALAR.map(d => new Request(d, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith(ON) && k !== AD) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('message', e => { if (e.data === 'gec') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(AD);
    const y = await c.match(e.request.mode === 'navigate' && u.pathname.endsWith('/') ? './' : u.origin + u.pathname);
    return y || fetch(e.request);
  })());
});
