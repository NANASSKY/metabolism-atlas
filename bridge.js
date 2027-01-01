(()=>{
'use strict';
const B=school.blocks,all=Object.values(B),subjects={bio:'生物化学与分子生物学',phys:'生理学',cell:'医学细胞生物学'};
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const chapter=t=>t.ch?'第 '+t.ch+' 章':'绪论';
const normalize=s=>String(s).normalize('NFKC').toLowerCase().replace(/[\s·‐‑\-–—]/g,'');
const topics=all.filter(t=>t.id.startsWith('tb')).map(t=>({tags:t.tags.map(normalize),items:[t,...t.related.map(k=>B[k])]}));
const normCards=all.filter(t=>!t.tags.length).map(t=>[t,t.pairs.map(x=>normalize(x[0])).filter(v=>v.length>=3)]);
function find(text,source){
 let v=normalize(text);
 if(!v)return [];
 let scores=[];
 for(let g of topics){
 let score=Math.max(0,...g.tags.map(k=>k&&v.includes(k)?k===v?25:k.length:0));
 if(score>1)for(let t of g.items)if(t.subj!==source)scores.push([t,score+0.2]);
 }
 for(let [t,terms] of normCards)if(t.subj!==source){
 let best=Math.max(0,...terms.map(k=>v.includes(k)?k===v?24:k.length:0));
 if(best)scores.push([t,best]);
 }
 return scores.sort((a,b)=>b[1]-a[1]).map(p=>p[0]);
}
function choices(arr,n=3){
 let out=[],seen=new Set;
 for(let t of arr)if(t&&!seen.has(t.subj)){seen.add(t.subj);out.push(t)}
 for(let t of arr)if(t&&!out.includes(t))out.push(t);
 return out.slice(0,n)
}
function link(t,brief=false){
 return '<a class="goK '+t.subj+'" href="'+t.url+'" title="'+safe(t.unit+' · '+t.title)+'"><span>《'+subjects[t.subj]+'》'+chapter(t)+'</span><strong>'+safe(t.title)+' ↗</strong></a>';
}
function refs(rows,heading='其他教材也讲到'){
 return rows.length?'<div class="refs"><div class="refsTitle">'+heading+'</div>'+rows.map(t=>link(t)).join('')+'</div>':''
}
function jump(title){
 return '<a class="moreK" href="search.html?q='+encodeURIComponent(title)+'">搜索「'+safe(title)+'」 ↗</a>'
}
function card(t){
 const chem=window.Chemistry;
 const inside=chem.render(t.id);
 let fixed=t.related.map(k=>B[k]),title=safe(t.title),pick=choices([...fixed,...find(t.title,t.subj)],t.tags.length?2:3);
 let labs=t.raw?'<div class="studyGrid">'+t.raw.map(r=>'<div><a href="search.html?q='+encodeURIComponent(r[0])+'">'+safe(r[0])+' ↗</a>'+t.axes.slice(1).map((v,i)=>'<p><span>'+safe(v)+'</span>'+safe(r[i+1])+'</p>').join('')+'</div>').join('')+'</div>':t.pairs.map(([a,d])=>{
 let direct=t.tags.length?[]:find(a,t.subj).filter(u=>!pick.includes(u));
 return '<div class="concept"><div class="conceptName">'+(t.tags.length?safe(a):'<a title="查找此概念" href="search.html?q='+encodeURIComponent(a)+'">'+safe(a)+' ↗</a>')+'</div><div class="conceptDesc">'+safe(d)+'</div>'+chem.render(t.id,a)+(direct.length?refs(choices(direct,2),'相关讲解'):'')+'</div>'}).join('');
 return '<div class="knowledge" data-unit="'+t.id+'" id="kp'+t.id+'"><div class="kLabel">'+chapter(t)+'　·　'+safe(t.unit)+'</div><h3>'+title+'</h3>'+labs+inside+
 refs(pick)+(t.example?'<details class="kCase"><summary>想一想　'+safe(t.example[0])+'</summary>'+t.example.slice(1).map(s=>'<p>'+safe(s)+'</p>').join('')+'</details>':'')+
 '<div class="kTools">'+(t.map?'<a href="'+t.map+'">看图 · '+safe(t.mapTitle)+' ↗</a>':'')+(t.quiz?'<a href="'+t.quiz+'">从相关题开始 ↗</a>':'')+(t.tags.length?jump(t.tags[0]):'')+'</div></div>'
}
function inline(text,source){return refs(choices(find(text,source),2))}
function map(source,path,title,body=''){
 let fixed=all.filter(t=>t.map===path&&!t.raw).sort((a,b)=>Number(!!b.tags.length)-Number(!!a.tags.length)),matches=choices([...find(title,source),...fixed.flatMap(t=>t.related.map(k=>B[k])),...find(body,source)],2);
 return refs(matches)+(fixed.length?refs([fixed[0]],'本章精讲'):'')+(title&&title.length<30?jump(title):'')
}
Object.assign(school,{all,find,refs,card,inline,chapter,map,normalize,physSection:(c,j)=>all.filter(t=>t.subj==='phys'&&t.ch===c&&t.sec===j).map(card).join('')});
window.studyLinks=(mount,id,text,source,topic,stem)=>{
 let unit=B[topic||school.clubs[id]],ch=Number(id.split('-')[1])+(source!=='bio'?1:0);
 let local=all.filter(t=>t.subj===source&&t.ch===ch);
 if(!unit)unit=local.find(t=>t.pairs.some(([name])=>text.includes(name)))||local[0];
 let exact=text.match(/请解释「([^」]+)」/);
 let links=choices([...(unit?.related||[]).map(k=>B[k]),...find(exact?.[1]||text,source)],2);
 mount.innerHTML=Chemistry.quiz(text,unit?.id,stem)+(unit?refs([unit],'回到本章'):'')+refs(links)+(exact?jump(exact[1]):'');
};
function observe(){
 const net=location.pathname.endsWith('network.html'),plate=location.pathname.endsWith('gallery.html'),pane=document.getElementById(plate?'notes':'side');
 if(!pane)return;
 let timer;
 function attach(){
 let old=document.querySelector('.bridgeLinks');if(old)old.remove();
 if(pane.hidden)return;
 let title=(plate?document.querySelector('h1,h2'):pane.querySelector('h2,h3'))?.textContent?.trim()||'';
 let path=net?'network.html'+location.hash.split('-')[0]:'none',src=plate&&location.hash.startsWith('#F')?'phys':'bio';
 let text=pane.textContent.slice(0,490);
 let html=map(src,path,title,text);
 if(!html)return;
 let el=document.createElement('div');el.className='bridgeLinks';el.innerHTML=html;
 if(plate)pane.after(el);else pane.appendChild(el)
 }
 new MutationObserver(rs=>{if(rs.some(r=>r.type==='attributes'||[...r.addedNodes,...r.removedNodes].some(n=>n.className!=='bridgeLinks'))){clearTimeout(timer);timer=setTimeout(attach,20)}}).observe(pane,{childList:true,attributes:true,attributeFilter:['hidden']});
 attach()
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',observe);else observe();
})();
