(()=>{
const aliases=['抗利尿激素 血管升压素 加压素 ADH AVP vasopressin','胰岛素 insulin','胰高血糖素 glucagon','糖酵解 glycolysis','三羧酸循环 柠檬酸循环 TCA Krebs','糖异生 gluconeogenesis','磷酸戊糖途径 戊糖磷酸途径 PPP','磷酸果糖激酶 PFK1 PFK-1','肌质网 sarcoplasmicreticulum','血红蛋白 Hb hemoglobin','血红素 heme','碳酸氢根 碳酸氢盐 HCO3','二氧化碳 CO2','钙离子 Ca2+ Ca²⁺','钠钾泵 Na+/K+-ATP酶 钠泵','线粒体 mitochondria mitochondrion','细胞膜 质膜 plasmamembrane','高尔基复合体 高尔基体 Golgi','内质网 ER endoplasmicreticulum','溶酶体 lysosome','细胞凋亡 apoptosis','神经肌肉接头 神经骨骼肌接头 NMJ','肾小球滤过率 GFR','肾素血管紧张素醛固酮 RAAS','心输出量 心排出量 cardiacoutput','动作电位 actionpotential','兴奋性突触后电位 EPSP','抑制性突触后电位 IPSP','三磷酸腺苷 ATP 腺苷三磷酸','一氧化氮 NO','环磷酸腺苷 cAMP 环腺苷酸','环磷酸鸟苷 cGMP','细胞周期 cellcycle','细胞骨架 cytoskeleton','乙酰胆碱 ACh','去甲肾上腺素 去甲肾上腺素能 norepinephrine','葡萄糖转运体4 GLUT4','脱氧核糖核酸 DNA','核糖核酸 RNA','转录 transcription','翻译 translation','生长激素 GH','甲状旁腺激素 PTH','抗利尿激素受体 V2受体'];
const norm=s=>school.normalize(s).replaceAll('−',''),dict=new Map;
const groupIndex=new Map(Chemistry.entries.map(e=>[e.id,e.sites.map(names=>names.map(norm))]));
for(let group of aliases){let a=group.split(' ');for(let v of a)dict.set(norm(v),a)}
let catalog;
const names={bio:'生化',phys:'生理',cell:'细胞生物学'},typeList=['讲解','图解','结构式','习题'];
function data(){
 if(catalog)return catalog;
 catalog=[];
 function add(a,b,s,k,u,d='',priority=0,keywords='',chem=''){catalog.push({a,b,s,k,u,d,f:norm(a),h:norm(d+' '+b+' '+keywords),priority,chem})}
 for(let e of Chemistry.entries){
  for(let id of e.units){
   let t=school.blocks[id];
   if(!t)continue;
   add(e.title,names[t.subj]+' · '+school.chapter(t)+' '+t.unit,t.subj,'结构式',Chemistry.route(e,id),e.labels[0]+' → '+e.labels[2],13,'结构式 '+e.terms.join(' ')+' '+e.keys.join(' '),e.id)
  }
 }
 for(let t of school.all){
 let label=names[t.subj]+' · '+school.chapter(t)+' '+t.unit;
 if(t.tags.length)add(t.title,label,t.subj,'讲解',t.url,t.pairs[0].join(' ')+' '+t.tags.join(' · '),4);
 else for(let [word,desc] of t.pairs)add(word,label+' · '+t.title,t.subj,'讲解',t.url,desc,6)
 }
 for(let [a,b,u,d] of directory){
 let s=u.startsWith('cell')?'cell':u.startsWith('phys')||u.startsWith('gallery.html#F')?'phys':'bio';
 let k=/章节|精讲/.test(b)?'讲解':'图解';
 
 let m=u.match(/#(?:map|guide|sec|m)?(\d+)/);
 let label=names[s]+(m&&s!='bio'?' · 第 '+m[1]+' 章':'')+' · '+b;
 add(a,label,s,k,u,d,b==='代谢总图'?0:2)
 }
 for(let c of courses){
 add(c.title,'课程目录',c.id,'讲解',c.url,c.en+' 章节目录');
 add(c.map[0],c.title+' · 地图',c.id,'图解',c.map[1],c.title+' 地图 图谱');
 add(c.title+'习题','习题中心',c.id,'习题','practice.html#'+c.id,'题库 练习 自测');
 for(let q of bank[c.id]){if(q.meta?.v)continue;
 let caption=names[c.id]+' · '+number(c,q.ch)+' '+questions[c.id][q.ch].title+' · '+q.kind;
 add(q.q,caption,c.id,'习题','practice.html#'+q.id,(q.mc?.opts||[]).map(t=>t[0]).join('　'))
 }}
 return catalog;
}
function terms(q){return q.trim().split(/[\s，,、／/]+/).filter(Boolean).slice(0,10).map(w=>[...new Set([w,...dict.get(norm(w))||[]].map(norm))])}
const hit=(f,k)=>{let i=f.indexOf(k);if(i<0)return false;if(!/^[a-z]{1,3}$/.test(k))return true;while(i>=0){if(!/[a-z]/.test(f.charAt(i-1)+f.charAt(i+k.length)))return true;i=f.indexOf(k,i+1)}return false};
let lastQ,cached;
function query(q){
 const tokens=terms(q);if(!tokens.length||!tokens[0][0])return [];
 if(lastQ===q)return cached;
 let ranked=[];
 next:for(let row of data()){
 let n=0,part=0,priority=0;
 const sites=groupIndex.get(row.chem);
 for(let list of tokens){
 let score=0;
 for(let i=0;i<list.length;i++){
 let w=list[i];if(!w)continue;
 const pos=sites?sites.findIndex(keys=>keys.includes(w)):-1;
 if(pos>=0){
  const weight=/^[a-z0-9]/.test(w)?3:/基|羟|羰/.test(w)?2:1;
  if(weight>priority){part=pos+1;priority=weight}
 }
 const v=pos>=0?94:row.f===w?110:hit(row.f,w)?row.f.startsWith(w)?75:63:hit(row.h,w)?24:0;
 if(v)score=Math.max(score,v-(i?6:0));
 }
 if(!score)continue next;n+=score
 }
 ranked.push([part?{...row,u:row.u+'~'+part,part}:row,n+row.priority]);
 }
 lastQ=q;cached=ranked.sort((a,b)=>b[1]-a[1]||a[0].a.length-b[0].a.length).map(a=>a[0]);return cached;
}
window.lookupIndex=query;
function mark(s,words,clip){
 if(!s)return '';
 let flat='',indices=[];
 for(let i=0;i<s.length;i++){let x=norm(s[i]);flat+=x;for(let j=0;j<x.length;j++)indices.push(i)}
 let segments=[];
 for(let w of words)if(w)for(let j=flat.indexOf(w);j!==-1;j=flat.indexOf(w,j+w.length))segments.push([indices[j],indices[j+w.length-1]+1]);
 segments.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);
 let start=clip?Math.max(0,(segments[0]?.[0]||0)-35):0,end=clip?Math.min(start+118,s.length):s.length;
 let p=start,h=p?'…':'';
 for(let [a,b] of segments){if(a>=end||a<p)continue;h+=esc(s.slice(p,a))+'<mark>'+esc(s.slice(a,b))+'</mark>';p=b}
 return h+esc(s.slice(p,end))+(end<s.length?'…':'')
}
function grouped(rows){
 const out=[],seen=new Map;
 for(const t of rows){
  if(!t.chem){out.push(t);continue}
  if(!seen.has(t.chem)){
   const item={...t,others:[]};seen.set(t.chem,item);out.push(item)
  }else seen.get(t.chem).others.push(t)
 }
 return out
}
function result(t,words){
 const note=t.part?'<span class="rxMatch">'+esc(Chemistry.entries.find(e=>e.id===t.chem).keys[t.part-1])+'</span>':'';
 const card='<a href="'+esc(t.u)+'" class="hit '+t.s+'"><div class="hitLabel"><b>'+t.k+'</b> '+mark(t.b,words)+note+'</div><h2>'+mark(t.a,words)+' ↗</h2>'+(t.d?'<p>'+mark(t.d,words,true)+'</p>':'')+'</a>';
 if(!t.others?.length)return card;
 return '<div class="rxResult">'+card+'<div class="rxLocation">也见于 '+t.others.map(r=>'<a href="'+esc(r.u)+'" title="'+esc(r.b)+'">'+esc(r.b.split('章')[0])+'章 ↗</a>').join('')+'</div></div>'
}
function launch(){
 let state=new URLSearchParams(location.search),q=(state.get('q')||'').slice(0,100),s=state.get('s')||'',k=state.get('type')||'',size=18;
 if(!Object.keys(names).includes(s))s='';if(!typeList.includes(k))k='';
 main.innerHTML='<div class="findPage"><div class="searchIntro"><h1>知识搜索</h1><p>输入物质名称、基团或结构简式，查找讲解、图解和习题。</p></div><form id="lookupForm">'+icon('search',24)+'<input id="words" type="search" aria-label="关键词" maxlength="100" autocomplete="off" placeholder="试试 ADH，或输入多个词，如 肾脏 水"><button class="press">搜索</button></form><div id="found"></div></div>';
 const input=$('words'),box=$('found');input.value=q;
 const tips=['肽键','结构式','—COOH','—NH₂','—SH','胰岛素','ADH','心动周期','三羧酸循环','线粒体','细胞周期','糖酵解','血红蛋白','突触','肾小球滤过率','膜电位','细胞凋亡'];
 const chips=items=>items.map(t=>'<button data-word="'+esc(t)+'">'+esc(t)+'</button>').join('');
 const recent=()=>{let r=get('recent');return Array.isArray(r)?r.filter(t=>typeof t==='string').slice(0,6):[]};
 function remember(){if(q&&query(q).length)set('recent',[q,...recent().filter(t=>t!==q)].slice(0,6))}
 function draw(){
 let params=new URLSearchParams();if(q)params.set('q',q);if(s)params.set('s',s);if(k)params.set('type',k);
 history.replaceState(null,'','search.html'+(params.size?'?'+params:''));
 document.title=(q?q+' · ':'')+'知识搜索 · 明日香医典';
 if(!q){box.innerHTML='<div class="examples">'+(recent().length?'<h2>最近搜索 <button data-reset="1">清空</button></h2>'+chips(recent()):'')+'<h2>试试这些知识点</h2>'+chips(tips)+'<p>中英文缩写和常用别名都可以搜索。用空格分隔多个关键词，可以缩小范围。</p></div>';return}
 let results=query(q),selected=grouped(results.filter(t=>(!s||t.s===s)&&(!k||t.k===k)));
 let termsList=terms(q),words=termsList.flat();
 const others=[...new Set(q.split(/\s+/).flatMap(t=>(dict.get(norm(t))||[]).filter(x=>norm(x)!==norm(t))))];
 const tabs=(field,source,value,options)=>Object.entries(options).map(([v,label])=>'<button data-'+field+'="'+esc(v)+'" aria-pressed="'+(value===v)+'">'+label+' <small>'+grouped(v?source.filter(t=>t[field]===v):source).length+'</small></button>').join('');
 box.innerHTML=(others.length?'<div class="altWords">同时检索　'+others.map(esc).join(' · ')+'</div>':'')+'<div class="refine">'+tabs('s',results.filter(t=>!k||t.k===k),s,{'':'全部学科',...names})+'</div><div class="refine types">'+tabs('k',results.filter(t=>!s||t.s===s),k,{'':'全部内容',讲解:'讲解',图解:'图解',结构式:'结构式',习题:'习题'})+'</div><div class="hitSummary" role="status"><span>找到 '+selected.length+' 条结果</span><button id="copyLink">复制搜索链接 ↗</button></div>'+
 (selected.length?selected.slice(0,size).map(t=>result(t,words)).join('')+(selected.length>size?'<button class="moreHits" data-next="1">继续查看　'+size+' / '+selected.length+'</button>':''):'<div class="examples"><h2>没有匹配结果</h2>'+(s||k?'<button data-all="1">清除筛选条件</button>':'<p>试试缩短关键词，或换成中文名称。</p>'+chips(tips.slice(0,6)))+'</div>');
 $('copyLink').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);toast('已复制搜索链接')}catch{prompt('复制搜索链接',location.href)}};
 }
 let timer;
 function update(){clearTimeout(timer);q=input.value.trim();if(!q)s=k='';size=18;draw()}
 input.oninput=e=>{if(!e.isComposing){clearTimeout(timer);timer=setTimeout(update,120)}};
 input.oncompositionend=update;input.onsearch=update;
 $('lookupForm').onsubmit=e=>{e.preventDefault();update();remember();input.blur()};
 box.onclick=e=>{
 if(e.target.closest('a.hit,.rxLocation a')){remember();return}
 let d=e.target.closest('button')?.dataset;if(!d)return;size=d.next?size+18:18;
 if('s'in d)s=d.s;if('k'in d)k=d.k;
 if(d.all)s=k='';if(d.reset)set('recent',[]);
 if(d.word){input.value=q=d.word;remember()}draw()
 };
 document.addEventListener('keydown',e=>{if(e.key==='/'&&e.target!==input&&!dialog.open){e.preventDefault();input.focus();input.select()}});
 draw()
}
if(document.body.dataset.view==='search')document.addEventListener('DOMContentLoaded',launch);
})();
