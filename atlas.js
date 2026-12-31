'use strict';
const $=s=>document.getElementById(s), main=$('main'), home=document.body.dataset.view==='home';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icons={arrow:'M3 12H21M14 5L21 12L14 19',up:'M5 19L19 5M6 5H19V18',download:'M3 15V19Q3 21 5 21H19Q21 21 21 19V15M12 3V15M7 10L12 15L17 10',help:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9A3 3 0 1 1 14 11.24Q12 12 12 14M12 17v.2',close:'M6 6L18 18M6 18L18 6',search:'M17 10.5A7 7 0 1 1 3 10.5A7 7 0 1 1 17 10.5M15.4 15.1L21 21',back:'M20 12H4M11 5L4 12L11 19',done:'M3 12L9 18L21 5',again:'M4 5V11H10M4 11A8 8 0 1 1 6 18',shuffle:'M3 6H6C11 6 13 18 18 18H21M17 14L21 18L17 22M3 18H6Q8 18 10 15M14 9Q16 6 18 6H21M17 2L21 6L17 10',book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',list:'M4 6H5M4 12H5M4 18H5M9 6H21M9 12H21M9 18H21'};
const icon=(n,w=18)=>'<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[n]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
document.querySelector('[data-nav='+document.body.dataset.view+']')?.setAttribute('aria-current','page');
const hint=$('toast'), dialog=$('details');
let timer;
function toast(s){clearTimeout(timer);hint.textContent=s;hint.hidden=false;timer=setTimeout(()=>hint.hidden=true,2300)}
function pop(s){$('explain').innerHTML=s;if(!dialog.open)dialog.showModal()}
dialog.addEventListener('click',e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
$('help').onclick=()=>pop('<h2>使用说明</h2><h3>课程与图谱</h3><p>点生物化学卡片进入英文代谢总图，点酶名看中文笔记。也可直接打开<a href="network.html">中文反应图</a>。在<a href="physiology.html">生理学地图</a>中点器官或章节，再沿机制逐步阅读。点<a href="cell.html">细胞剖面</a>查细胞器，在<a href="connections.html">跨科串联</a>中对照三科的解释和相关练习。</p><h3>习题与进度</h3><p>进入<a href="practice.html">习题中心</a>选择科目，按章节和题型筛选。选择题提交后自动判分，X 型少选、多选或误选均计入需重练。主观题作答后展开参考答案，自评为“已掌握”或“需重练”。输入的答案只供当次对照，标记和进度仅存在本机浏览器中。</p><h3>资料说明</h3><p>本站供学习与自测，练习题不代表考试原题。封面为 AI 辅助绘制的示意插画。底图来源、教材及反馈方式见<a href="https://github.com/NANASSKY/metabolism-atlas#readme-ov-file" target="_blank" rel="noopener">项目介绍</a>。</p>');
let worker,cacheState='正在检查本机缓存…',downloading=false,ready=false;
function offlineState(text){
 cacheState=text;
 if($('cacheStatus')){$('cacheStatus').textContent=text;$('downloadAll').disabled=downloading||!worker||ready}
 if(ready)$('offName').textContent='已离线保存'
}
$('offline').onclick=()=>{
 pop('<h2>离线使用</h2><p>首次使用请联网下载课程地图、题库和 90 幅图解。下载时请保持页面打开。完成后，在同一设备和浏览器中访问即可。</p><p>iPhone 或 iPad 建议先在 Safari 的分享菜单中选择“添加到主屏幕”，然后从主屏幕打开再下载。</p><p role="status" id="cacheStatus"></p><button class="press" id="downloadAll">'+icon('download')+'下载全部离线内容</button>');
 $('downloadAll').onclick=()=>{if(worker){downloading=true;offlineState('开始下载…');worker.postMessage('cache')}};
 offlineState(cacheState);if(worker&&!downloading)worker.postMessage('check');
};
async function cacheStart(){
 if(!('serviceWorker' in navigator)||location.protocol==='file:')return offlineState('请在支持离线缓存的浏览器中打开网站。');
 try{
 navigator.serviceWorker.addEventListener('message',e=>{let {n,total,error}=e.data||{};if(!total)return;ready=n===total&&!error;downloading=!ready&&!error;offlineState(error?'下载中断，可重新下载。':ready?'全部课程与练习已离线保存。':'已保存 '+n+' / '+total+' 份资源')});
 await navigator.serviceWorker.register('./sw.js');let reg=await navigator.serviceWorker.ready;worker=reg.active;offlineState('可下载至当前浏览器。');worker.postMessage('check');
 navigator.serviceWorker.addEventListener('controllerchange',()=>{worker=navigator.serviceWorker.controller;worker?.postMessage('check')})
 }catch{offlineState('浏览器未启用离线缓存，仍可在线使用。')}
}
cacheStart();
const two=n=>String(n).padStart(2,'0'), tint=c=>'--color:'+c.color+';--tint:'+c.tint+';--ink:'+c.ink;
const get=k=>{try{return JSON.parse(localStorage.getItem('medatlas.'+k))||{}}catch{return {}}};
const set=(k,v)=>{try{localStorage.setItem('medatlas.'+k,JSON.stringify(v))}catch{toast('进度仅在当前页面有效')}};
const progress=get('reviews.v1'),last=get('last.v1'),bank={};
for(let c of courses){
 const entries=questions[c.id]||[];
 bank[c.id]=entries.flatMap((v,ch)=>[...v.questions.map(([t,q,a,mc],i)=>({kind:t,q,a,mc,id:c.id+'-'+ch+'-q'+i,ch}))]);
}
const count=(arr,k)=>arr.filter(x=>progress[x.id]===k).length;
function illustration(c){
 const shapes=c.id==='bio'?'<path d="M65 122l27-16 27 16v32l-27 16-27-16Z M119 122l27-16 27 16v32l-27 16-27-16M146 106V80l24-14M92 106l-18-28m4 52v17m20 14 14-9M306 282l23 13 23-13v-26l-23-13-23 13Z M329 243v-24m0 76 22 15"/><circle cx="172" cy="65" r="3" fill="currentColor"/>':'<path d="M4 196H55L62 186L72 196H83L90 213L99 138L108 232L117 196H132Q146 169 161 196H369"/><path d="M28 218H128M44 230H118M51 243H95" opacity=".48"/>';
 return '<div class="courseArt" aria-hidden="true"><svg class="draft" viewBox="0 0 380 380" fill="none" stroke="currentColor" stroke-width="1"><circle cx="202" cy="190" r="147" opacity=".65"/><circle cx="202" cy="190" r="154" stroke-dasharray="1 6"/><path d="M202 17V363M42 190H362" stroke-dasharray="3 5" opacity=".36"/>'+shapes+'</svg><img alt="" src="img/'+c.cover+'.webp"></div>'
}
function card(c,i,practice){
 let data=bank[c.id], n=data.filter(x=>x.kind!=='名词解释').length, marked=count(data,'again');
 let known=count(data,'good'), has=last[c.id]&&data.some(t=>t.id===last[c.id]);
 return '<article class="course '+c.id+'" style="'+tint(c)+'">'+illustration(c)+'<div class="kicker"><b>'+two(i+1)+'</b><i></i>'+c.en+'</div><h2>'+c.title+'</h2><p>'+(practice?data.length+' 题 · 7 种题型':c.desc)+'</p>'+
 (practice?'<div class="progressLine"><progress max="'+data.length+'" value="'+(known+marked)+'"></progress><small>已练 '+(known+marked)+' / '+data.length+'</small></div>':'')+
 '<div class="courseActions"><a class="stretch press" href="'+(practice?'#'+c.id:c.url)+'">'+(practice?(has?'继续练习':'开始练习'):'进入课程')+icon('arrow',17)+'</a>'+
 (practice?'<a class="secondary" href="#'+c.id+'/again">需重练 '+marked+'</a>':'<a class="secondary" href="'+c.extra[1]+'">'+c.extra[0]+icon('up',14)+'</a>')+'</div></article>'
}
const searchBox='<div class="search"><label>'+icon('search',21)+'<input type="search" id="search" aria-label="搜索课程和习题" placeholder="搜索通路、器官或习题" autocomplete="off" aria-controls="matches" aria-expanded="false"><kbd>/</kbd></label><div id="matches" hidden></div></div>';
function shelf(practice=false){
 let current=courses.filter(c=>!practice||bank[c.id].length);
 main.innerHTML='<div class="headline"><h1>'+(practice?'习题中心':'课程总览')+'</h1>'+(practice?'<a class="inline" href="./">'+icon('back')+'返回首页</a>':searchBox)+'</div><div class="grid">'+current.map((c,i)=>card(c,i,practice)).join('')+
 (practice?'</div><div class="note">'+icon('book',20)+'<span>A1、A2 单选，B 型共用选项，X 型多选。主观题按要点自评，进度仅保存在本机浏览器。</span></div>':
 '<article class="course practiceTile" style="--color:#3d547f;--ink:#203756"><div class="courseArt"><img src="img/book.webp" alt=""></div><div class="kicker"><b>'+two(current.length+1)+'</b><i></i>Practice</div><h2>习题中心</h2><p>'+Object.values(bank).flat().length+' 道原创题 · 7 种题型</p><div class="courseActions"><a class="previewLink stretch press" href="practice.html">选择科目'+icon("arrow",17)+'</a></div></article></div>');
 if(!practice)searchInit();
}
function searchInit(){
 let field=$('search'), results=$('matches'), options=[], index=-1;
 const norm=s=>s.toLowerCase().replace(/[\s·—–-]/g,'');
 let rows=[...window.relations.map(t=>[t.tags[0],'跨科串联','connections.html#t'+t.i,t.title+' '+t.tags.join(' ')]),...courses.flatMap(c=>[[c.title,'课程',c.url,c.en],[c.title+'习题','习题中心','practice.html#'+c.id,'题库 练习 自测']]),['习题中心','入口','practice.html','题库 自测 错题'],['人体细览','生理学','physiology.html#body0','器官'],...directory,...courses.flatMap(c=>bank[c.id].map(q=>[q.q,c.title+' · '+q.kind,'practice.html#'+q.id,questions[c.id][q.ch].title+' '+q.a.join(' ')+' '+(q.mc?.opts||[]).map(x=>x[0]).join(' ')]))].map(([a,b,u,d])=>({a,b,u,f:norm(a),all:norm(d+' '+b)}));
 function close(){results.hidden=true;field.setAttribute('aria-expanded','false');index=-1}
 function show(){
 let query=norm(field.value);if(!query){close();return}
 let rank=x=>x.f===query?0:x.f.startsWith(query)?1:x.f.includes(query)?2:3;
 let found=rows.filter(x=>x.f.includes(query)||x.all.includes(query)).sort((a,b)=>rank(a)-rank(b)||a.a.length-b.a.length);
 const grouped=new Set(),list=[];
 for(let x of found){let d=x.b.split(' · ')[0];if(grouped.has(d))continue;grouped.add(d);list.push(x)}
 list.push(...found.filter(x=>!list.includes(x)).slice(0,24));
 if(list.length&&(!list.some(x=>x.b==='跨科串联')||list[0].b!=='跨科串联'))list.splice(Math.min(1,list.length),0,{a:'查找“'+field.value.trim()+'”的全部相关位置',b:'跨科串联',u:'connections.html?find='+encodeURIComponent(field.value.trim())});
 results.innerHTML=list.length?list.slice(0,24).map(t=>'<a href="'+esc(t.u)+'"><span>'+esc(t.a)+'</span><small>'+esc(t.b)+'</small></a>').join(''):'<p class="empty">没有找到相关内容，可以试试“糖酵解”或“心动周期”。</p>';
 options=[...results.querySelectorAll('a')];index=-1;results.hidden=false;field.setAttribute('aria-expanded','true')
 }
 field.oninput=field.onfocus=show;
 field.onkeydown=e=>{if(e.isComposing||!options.length||results.hidden)return;
 if(e.key==='Enter'){e.preventDefault();options[Math.max(0,index)].click()}
 if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();index=(index<0&&e.key==='ArrowUp'?options.length-1:(index+options.length+(e.key==='ArrowUp'?-1:1))%options.length);options.forEach((x,i)=>x.classList.toggle('selected',i===index));options[index].scrollIntoView({block:'nearest'})}};
 document.addEventListener('keydown',e=>{if(dialog.open)return;if(e.key==='Escape'){close();field.blur()}if(e.key==='/'&&e.target!==field&&!e.metaKey&&!e.ctrlKey){e.preventDefault();field.focus()}});
 document.addEventListener('click',e=>{if(!e.target.closest('.search'))close()});
 document.addEventListener('focusin',e=>{if(!e.target.closest('.search'))close()})
}


let picks={},attempts={},draft={},currentCourse,filtered=[],position=0,subset=[],unlocked=false;
const options=(choices,init)=>'<option value="">'+init+'</option>'+choices.map(([i,n])=>'<option value="'+esc(i)+'">'+esc(n)+'</option>').join('');
const number=(c,i)=>c.id==='bio'?(i===0?'绪论':'第 '+i+' 章'):'第 '+(i+1)+' 章';
function startPractice(){
 let [code,params='']=location.hash.slice(1).split('?'), key=code.split(/[-/]/)[0];
 let c=courses.find(x=>x.id===key);
 if(!c||!bank[key]?.length){
 document.title='习题中心 · 医学图志';shelf(true);return
 }
 let sub=questions[key],all=bank[key],kind=['A1 型','A2 型','B 型','X 型','名词解释','论述题','案例分析题'].filter(k=>all.some(q=>q.kind===k));currentCourse=c;
 let paramsObj=new URLSearchParams(params);
 document.title=c.title+'练习 · 医学图志';
 main.innerHTML='<section class="drill" style="'+tint(c)+'"><div class="subhead"><a href="practice.html" class="inline">'+icon('back')+'选择科目</a><h1>'+c.title+'练习</h1><a href="'+c.url+'" class="secondary">查看课程'+icon('up',16)+'</a></div>'+
 '<div class="filters"><select aria-label="章节" id="ch">'+options(sub.map(({title},i)=>[i,((!i&&key==='bio')?'':two(key==='bio'?i:i+1)+'　')+title]),'全部章节')+'</select><select id="kind" aria-label="题型">'+options(kind.map(k=>[k,k+({'A1 型':' · 单选','A2 型':' · 病例单选','B 型':' · 共用选项','X 型':' · 多选'}[k]||'')]),'全部题型')+'</select><select id="rating" aria-label="掌握情况">'+options([['new','未练习'],['again','需重练'],['good','已掌握']],'全部状态')+'</select><label class="find">'+icon('search')+'<input id="query" placeholder="搜索题目或考点" aria-label="搜索本学科习题" type="search" autocomplete="off"></label></div>'+
 '<div class="workspace"><div id="paper"></div><aside class="catalog"><div class="subhead"><b>题目目录</b><small id="howmany"></small></div><div id="list"></div></aside></div></section>';
 for(let k of ['ch','kind','rating','query']){
 let el=$(k);el.value=paramsObj.get(k)||'';if(k==='rating'&&code.endsWith('/again'))el.value='again';
 el.addEventListener(k==='query'?'input':'change',()=>filterQuestions())
 }
 let chosen=code.includes('-')?code:last[key];filterQuestions(chosen);
}
function filterQuestions(id){
 const c=currentCourse,sub=questions[c.id],search=$('query').value.trim().toLowerCase();
 filtered=bank[c.id].filter(q=>
 (!$('ch').value||q.ch===+$('ch').value)&&(!$('kind').value||q.kind===$('kind').value)&&
 (!$('rating').value||$('rating').value===(progress[q.id]||'new'))&&
 (!search||[q.q,q.kind,sub[q.ch].title,...(q.mc?.opts||[]).map(x=>x[0]),...q.a].join(' ').toLowerCase().includes(search)));
 position=Math.max(0,filtered.findIndex(q=>q.id===id));
 if(filtered.length)showQuestion(position,false);
 else{
 $('paper').innerHTML='<div class="noMatch"><h2>'+($('rating').value==='again'?'当前范围没有需重练的题目':'没有符合条件的题目')+'</h2><p>可更改章节、题型或练习状态。</p><button class="press" id="reset">查看全部习题</button></div>';
 $('reset').onclick=()=>{for(let k of ['ch','kind','rating','query'])$(k).value='';filterQuestions()};
 $('howmany').textContent='0 题';$('list').replaceChildren();syncQuestionURL(c.id)
 }
}
function syncQuestionURL(id){
 const params=new URLSearchParams();
 for(let k of ['ch','kind','rating','query'])if($(k).value)params.set(k,$(k).value);
 history.replaceState(null,'','#'+id+(params.size?'?'+params.toString():''))
}
function drawList(){
 let html='';$('howmany').textContent=filtered.length+' 题';
 for(let i=0;i<filtered.length;i++){
 const q=filtered[i],tag=progress[q.id],symbol=tag==='good'?icon('done',15):tag==='again'?icon('again',15):'';
 html+='<button '+(position===i?'aria-current="true"':'')+' data-jump="'+i+'"><span class="idx">'+two(i+1)+'</span><span class="qlabel">'+esc(q.q)+'</span><span class="state '+(tag||'')+'" aria-label="'+(tag==='good'?'已掌握':tag==='again'?'需重练':'未练习')+'">'+symbol+'</span></button>'
 }
 const list=$('list');list.innerHTML=html;
 let active=list.children[position];list.scrollTop=active.offsetTop-list.clientHeight*.38;
 list.onclick=e=>{let b=e.target.closest('[data-jump]');if(b)showQuestion(+b.dataset.jump)}
}
function showQuestion(i,scroll=true){
 if(i<0||i>=filtered.length)return;const prevQ=filtered[position];if(prevQ)delete prevQ.redraw;position=i;let c=currentCourse,q=filtered[i],unit=questions[c.id][q.ch],n=filtered.length;
 const mc=q.mc,multi=q.kind==='X 型',letters='ABCD';
 const chap=q.ch===0&&c.id==='bio'?unit.title:number(c,q.ch)+'　'+unit.title;
 if(c.id==='cell'||c.id==='phys'){
 let back=document.querySelector('.drill>.subhead .secondary');back.href=c.url+'#'+(c.id==='phys'?'map':'')+(q.ch+1)
 }
 unlocked=false;last[c.id]=q.id;set('last.v1',last);syncQuestionURL(q.id);
 $('paper').innerHTML='<div class="practiceMenu"><span class="type">'+q.kind+'</span><span>'+esc(chap)+'</span><button id="pick" '+(n<2?'disabled':'')+'>'+icon('shuffle',16)+'随机一题</button></div>'+
 '<div class="ask"><div class="questionNo">第 '+(i+1)+' / '+n+' 题　'+(mc?(multi?'多选 · 全部选对得分':mc.part?'共用备选项 '+mc.part+'/2 · 单选，可重复选用':'单选 · 选出最佳答案'):'按要点作答')+' <span id="flag"></span></div><h2 tabindex="-1">'+esc(q.q)+'</h2></div>'+
 (mc?'<div class="choices" role="group" aria-label="备选项">'+mc.opts.map(([label],i)=>'<button type="button" class="opt" data-opt="'+letters[i]+'" aria-pressed="false"><b>'+letters[i]+'</b><span>'+esc(label)+'</span><small></small></button>').join('')+'</div>':'<textarea autocomplete="off" id="draft" rows="3" placeholder="可以写下思路，也可以口述后核对。作答内容不会上传。" aria-label="我的答案"></textarea>')+
 '<button id="reveal" class="press" aria-expanded="false" aria-controls="answer">'+icon('book')+(mc?'提交并查看解析':'查看参考答案')+'</button>'+(mc?'<button id="solve">直接看解析</button>':'')+
 '<div id="answer" hidden>'+(mc?'<h3 id="result" role="status"></h3>':'<h3>参考答案</h3>')+q.a.map(p=>'<p>'+esc(p).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/^([^　]{1,20})　/,'<b>$1</b>　')+'</p>').join('')+
 (mc?'<div id="reasons">'+mc.opts.map(([label,r],i)=>'<section><b class="'+(mc.key.includes(letters[i])?'right':'err')+'">'+letters[i]+' · '+(mc.key.includes(letters[i])?'正确':'错误')+'</b>　'+esc(label)+'<p>'+esc(r)+'</p></section>').join('')+'</div>':'')+
 '<div class="questionFoot"><span>'+(mc?'复习标记':'自我评价')+'</span><button data-set="again">'+icon('again',16)+'需重练</button><button data-set="good">'+icon('done',16)+'已掌握</button></div><div id="links"></div></div>'+
 '<div class="pager"><button id="prev" '+(i<=0?'disabled':'')+'>'+icon('back',16)+'上一题</button><button id="jumpTo">'+icon('list',16)+'目录</button><button id="next" '+(i>=n-1?'disabled':'')+'>下一题'+icon('arrow',16)+'</button></div>';
 if(mc){
 const bs=[...document.querySelectorAll('.opt')];
 const paint=()=>bs.forEach(b=>{
 const k=b.dataset.opt,s=(picks[q.id]||'').includes(k),correct=mc.key.includes(k);
 b.setAttribute('aria-pressed',String(s));b.classList.toggle('yes',unlocked&&correct);b.classList.toggle('no',unlocked&&s&&!correct);
 b.disabled=unlocked;b.querySelector('small').textContent=unlocked?(correct?(s?'答对':picks[q.id]?'漏选':'正确'):s?'误选':''):s?'已选':''
 });
 paint();
 bs.forEach(b=>b.onclick=()=>{let k=b.dataset.opt, arr=picks[q.id]||'';
 picks[q.id]=multi?(arr.includes(k)?arr.replace(k,''):[...arr+k].sort().join('')):k;paint()});
 $('solve').onclick=()=>reveal(true);
 q.redraw=paint;
 }else{
 $('draft').value=draft[q.id]||'';$('draft').oninput=e=>draft[q.id]=e.target.value;}
 $('prev').onclick=()=>showQuestion(i-1);$('next').onclick=()=>showQuestion(i+1);
 $('pick').onclick=()=>showQuestion((i+1+Math.floor(Math.random()*(n-1)))%n);
 $('jumpTo').onclick=()=>{document.querySelector('.catalog').scrollIntoView({block:'start'});$('list').children[i].focus({preventScroll:true})};
 $('reveal').onclick=()=>reveal(false);
 function reveal(skip){
 let value=picks[q.id]||'';
 if(mc&&!unlocked&&!value&&!skip){toast(multi?'请选择所有符合题意的选项':'请先选择一个选项');return}
 unlocked=!unlocked;$('reveal').setAttribute('aria-expanded',String(unlocked));$('answer').hidden=!unlocked;
 if(mc){
 $('solve').hidden=unlocked;
 if(unlocked){
 let right=mc.key===value;
 $('result').textContent=(value?(right?'回答正确':'本次选择 '+value)+'　·　':'')+'正确答案 '+mc.key;
 if(value){progress[q.id]=right?'good':'again';set('reviews.v1',progress);mark();drawList()}
 }else delete picks[q.id];
 q.redraw()
 }
 $('reveal').innerHTML=icon('book')+(mc?(unlocked?'重新作答':'提交并查看解析'):(unlocked?'收起参考答案':'查看参考答案'));
 if(unlocked){
 window.studyLinks?.($('links'),[unit.title,q.q,...q.a,...(mc?.opts||[]).map(t=>t[0])].join(' '),c.id);
 if($('answer').getBoundingClientRect().top>innerHeight-150)$('reveal').scrollIntoView({block:'start'})
 }else if(mc)document.querySelector('.ask').scrollIntoView({block:'start'})
 }
 function mark(){
 let tag=progress[q.id];
 $('flag').textContent=tag==='good'?'已掌握':tag==='again'?'需重练':'';
 document.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',String(tag===b.dataset.set)))
 }
 document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{
 let k=b.dataset.set;if(progress[q.id]===k)delete progress[q.id];else progress[q.id]=k;
 set('reviews.v1',progress);mark();
 if($('rating').value&&$('rating').value!==(progress[q.id]||'new')){
 const next=filtered[i+1]?.id||filtered[i-1]?.id;filterQuestions(next);document.querySelector('.drill').scrollIntoView({block:'start'});
 }else drawList();
 toast(progress[q.id]?(k==='good'?'已标为掌握':'已加入需重练'):'已取消标记')
 });
 mark();drawList();if(scroll){if($('paper').getBoundingClientRect().top<0)$('paper').scrollIntoView({block:'start'});$('paper').querySelector('h2').focus({preventScroll:true})}
}
if(home)shelf();else if(document.body.dataset.view==='practice'){
 startPractice();addEventListener('hashchange',startPractice);
 addEventListener('keydown',e=>{if(!document.querySelector('.drill')||!filtered.length||dialog.open||e.ctrlKey||e.altKey||e.metaKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight')$('next').click();if(e.key==='ArrowLeft')$('prev').click()});
}
addEventListener('pageshow',e=>{if(!e.persisted)return;Object.assign(last,get('last.v1'));for(let k in progress)delete progress[k];Object.assign(progress,get('reviews.v1'));if(home)$('matches').hidden=true;else if(document.body.dataset.view==='practice')startPractice()})

