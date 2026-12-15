/* Data Compass · service worker · v1.1 */
const V="dc-2.1";const FONTS="dc-fonts-1";
const CORE=["./","index.html","en/","en/index.html","pt/","pt/index.html","loader.js","content.js","app.js","content-en.js","app-en.js","content-pt.js","app-pt.js","manifest.webmanifest","icons/favicon-32.png","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==FONTS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.origin===location.origin){
  if(u.pathname.includes("/download/"))return;
  e.respondWith(fetch(r).then(res=>{if(res&&res.ok&&res.type==="basic"){const c=res.clone();caches.open(V).then(ca=>ca.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?caches.match(u.pathname.includes("/en/")?"en/index.html":u.pathname.includes("/pt/")?"pt/index.html":"index.html"):undefined))));
  return}
 if(u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com"){
  e.respondWith(caches.open(FONTS).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{c.put(r,res.clone());return res}))))}
});
