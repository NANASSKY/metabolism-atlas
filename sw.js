const VERSION='metabolic-atlas-b9a768867a58',root=self.registration.scope
const core=['chemistry.js','chemistry.css','physiology-notes.html','practice-bank.js','biochem-notes.html','search.html','lessons.js','search.js','refs.css','index.html','cell.html','connections.html','reader.js','reader.css','img/cell.webp','bridge.js','biochemistry.html','network.html','gallery.html','physiology.html','practice.html','courses.js','directory.js','questions.js','atlas.js','atlas.css','manifest.webmanifest','icon180.png','icon192.png','icon512.png','cards.js','stanford.svg','img/anatomy-ant.webp','img/dna.webp','img/heart.webp','img/book.webp']
const plates=Object.entries({G:15,L:15,A:15,O:8,N:11,M:5,H:9,F:12}).flatMap(([k,n])=>Array.from({length:n},(_,i)=>'img/'+k+String(i+1).padStart(2,'0')+'.webp'))
const urls=core.concat(plates).map(t=>root+t)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(VERSION)
 await cache.addAll(core.map(u=>new Request(root+u,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const c=await caches.open(VERSION)
 for(let k of await caches.keys())if(k.startsWith('metabolic-atlas-')&&k!==VERSION){
  const old=await caches.open(k)
  for(const f of plates){let prior=await old.match(root+f);if(prior&&!(await c.match(root+f)))await c.put(root+f,prior)}
  await caches.delete(k)
 }
 await self.clients.claim()
})()))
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
