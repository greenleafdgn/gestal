// Gestal: funciona sin conexión. Cambiar VER en cada versión nueva, aunque el número que se ve siga siendo el mismo: la V.1.1 publicada el 27-12-2026 ya usa «gestal-1.1».
const VER='gestal-1.1-diseno5',NUCLEO=['./','index.html','estilo.css','cristal.css','cristal/pieza-panel.webp','cristal/pieza-gota.webp','colores.js','i18n.js','instalar.js','app.js','tablet.js','manifest.json','logo.png','cubos.png','desgastado.webp','desconchado.webp','manchas.webp','mancha-roja.webp','iconos/icono-192.png',
  ...['whatsapp','youtube','gmail','maps','facebook','instagram','tiktok','fotos','google','spotify','netflix','amazon','pinterest','wikipedia'].map(n=>`logos/${n}.svg`),'logos/colores.webp',
  'fuentes/fuentes.css','fuentes/PlayfairDisplay-latin.woff2','fuentes/CaveatBrush-latin.woff2'];
// Siempre de la red, sin pasar por la memoria del navegador: si no, la versión nueva podría guardarse con archivos de la anterior
self.addEventListener('install',e=>e.waitUntil(caches.open(VER).then(c=>c.addAll(NUCLEO.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('gestal-')&&k!==VER).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// De la caché al instante y, a la vez, se guarda la última versión de la red
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(VER).then(c=>c.match(r,{ignoreSearch:true}).then(m=>{
    const red=fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok)c.put(r,res.clone());return res});
    if(m){e.waitUntil(red.catch(()=>{}));return m}
    return red;
  })));
});
