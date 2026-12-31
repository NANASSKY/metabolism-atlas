const VERSION='metabolic-atlas-19m1',root=self.registration.scope
const files=['index.html','network.html','gallery.html','stanford.svg','cards.js','manifest.webmanifest','icon180.png','icon192.png','icon512.png','physiology.html','img/anatomy-ant.webp',...Object.entries({G:15,L:15,A:15,O:8,N:11,M:5,H:9,F:12}).flatMap(([k,n])=>Array.from({length:n},(_,i)=>'img/'+k+String(i+1).padStart(2,'0')+'.webp'))]
const urls=files.map(t=>root+t)
self.addEventListener('install',e=>e.waitUntil((async()=>{let c=await caches.open(VERSION);await c.addAll(urls.slice(0,11).map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting()})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();for(let k of await caches.keys())if(k.startsWith('metabolic-atlas-')&&k!==VERSION)await caches.delete(k)})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 let u=e.request.url.split(/[?#]/)[0];if(u===root)u+='index.html'
 if(!urls.includes(u))return
 e.respondWith((async()=>{let c=await caches.open(VERSION),res=await c.match(u);if(res)return res;let r=await fetch(u);if(r.ok)await c.put(u,r.clone());return r})())
})
self.addEventListener('message',e=>e.waitUntil((async()=>{
 const c=await caches.open(VERSION),have=new Set((await c.keys()).map(r=>r.url)),missing=urls.filter(u=>!have.has(u))
 let total=urls.length,n=total-missing.length,error=false
 const send=()=>e.source.postMessage({n,total,error})
 if(e.data==='check'){if(!missing.length)send();return}
 if(e.data!=='cache')return
 send()
 await Promise.all(Array.from({length:4},async()=>{while(missing.length&&!error){let u=missing.shift();try{await c.add(u);n++;send()}catch{error=true}}}));send()
})()))

// Physiology · section reader and anterior anatomy plate v3
