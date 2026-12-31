(()=>{
// Each card has permanent, ordered rows. New items always follow saved question IDs.
const letters='ABCD',all=[0,1,2,3];
for(const t of Object.values(school.blocks)){
 if(t.tags.length)continue;
 let s=t.subj,i=t.ch-(s==='bio'?0:1),qs=questions[s][i].questions;
 if(t.raw&&t.raw.length!==4)throw Error(t.id);
 let seed=[...t.id].reduce((a,k)=>Math.imul(a,31)+k.charCodeAt(0)|0,779),random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 function perm(a=all){let r=a.slice();for(let j=r.length-1;j>0;j--){let k=Math.floor(random()*(j+1));[r[j],r[k]]=[r[k],r[j]]}return r}
 const codes=t.raw,subjects=t.axes,topic=t.title,old=!codes;
 function row(j){if(old)return t.pairs[j].join('　');let a=codes[j];return a[0]+'　'+subjects.slice(1).map((h,k)=>h+'（'+a[k+1]+'）').join('，')+'。'}
 let first=qs.length;
 let put=(kind,stem,a,mc=null,v=true)=>{let id=s+'-'+i+'-q'+qs.length;qs.push([kind,stem,a,mc,{topic:t.id,v}]);if(!t.quiz)t.quiz='practice.html#'+id};
 function single(stem,j,labels,order,part,why,v){
 const opts=order.map(k=>[labels[k],k===j?row(k):(old?'这里描述的是'+t.pairs[k][0]+'。'+t.pairs[k][1]:'该项的对应关系为 '+row(k))]);
 put(part?'B 型':'A1 型',stem,[why],{key:letters[order.indexOf(j)],opts,part},v)
 }
 function xq(stem,items){
 const a=perm(items),opts=a.map(t=>[t[0],t[2]]),key=a.map((x,j)=>x[1]?letters[j]:'').join('');
 put('X 型',stem,[],{key,opts,part:0})
 }
 function pairing(a,b,stem){
 let [x,y,z,w]=perm(),mix=all.slice();mix[x]=y;mix[y]=x;
 xq(stem,all.map(j=>{let k=mix[j];return [a[j]+' — '+b[k],j===k,(j===k?'对应正确。':'应配“'+b[j]+'”。所列内容属于“'+a[k]+'”。')+row(j)]}))
 }
 if(old){
 let terms=t.pairs.map(p=>p[0]),desc=t.pairs.map(p=>p[1].split('。')[0]),order;
 for(let j of all){if(j%2===0)order=perm();
 single('在“'+topic+'”中，哪一项最准确地说明了“'+terms[j]+'”的含义？',j,desc,order,1+j%2,'判断依据是“'+desc[j]+'”。',true)}
 for(let j of all){
 const x=(j+1)%4,y=(j+2)%4,z=(j+3)%4;
 let samples=[[terms[j]+' — '+desc[j],true,row(j)],[terms[x]+' — '+desc[x],true,row(x)],[terms[y]+' — '+desc[z],false,'这里描述的是'+terms[z]+'。'+row(y)],[terms[z]+' — '+desc[y],false,'这里描述的是'+terms[y]+'。'+row(z)]];
 xq('辨析“'+terms[j]+'”及相近概念。下列术语和含义相符的有哪些？',samples);
 }
 for(let [m,n] of [[0,1],[2,3],[0,2],[1,3]])put('简答题','结合“'+topic+'”，怎样从定义和作用上区分'+terms[m]+'与'+terms[n]+'？',[row(m),row(n)]);
 put('论述题','围绕“'+topic+'”，分别解释'+terms.join('、')+'，并给出判断每一项的依据。',all.map(row));
 }else{
 let vals=d=>codes.map(r=>r[d]),names=vals(0),sequence=perm();
 let pairs=[[0,1],[2,0],[1,2],[3,0],[1,3],[2,3]];
 for(let [n,[from,to]] of pairs.entries()){
 let order;
 let seq=perm();
 for(let p of all){
 let j=seq[p],r=codes[j],clue=r[from],prompt=subjects[to],lead=topic+'中，';
 if(!(p%2))order=perm();
 let question=[
 lead+'“'+clue+'”对应的'+prompt+'是哪一项？',
 lead+subjects[from]+'为“'+clue+'”。最符合这一线索的'+prompt+'是什么？',
 '已知'+topic+'中的'+subjects[from]+'为“'+clue+'”，相应的'+prompt+'应为哪一项？',
 '在'+topic+'中，依据“'+clue+'”这一线索，最符合的'+prompt+'是哪一项？',
 '分析'+topic+'。若'+subjects[from]+'为“'+clue+'”，对应的'+prompt+'是什么？',
 topic+'中，哪项'+prompt+'与“'+clue+'”相符？'][n];
 let why='依据“'+clue+'”可定位到'+r[0]+'，对应的'+prompt+'是“'+r[to]+'”。';
 if(from===0||to===0)why=r[0]+'的'+subjects[1]+'为“'+r[1]+'”，其'+subjects[2]+'为“'+r[2]+'”，与“'+r[3]+'”相符。';
 if(n===2||n===4||n===5){
 let hint=n===2?3:n===4?2:1;
 question=topic+'中，'+subjects[from]+'为“'+clue+'”，'+subjects[hint]+'为“'+r[hint]+'”。下列哪项符合其'+prompt+'？';
 }
 let common=n===1||n===4;
 single(question,j,vals(to),common?order:perm(),common?1+p%2:0,why,n!==0);
 }}
 for(let [a,b] of [[0,1],[0,2],[0,3],[1,2]])pairing(vals(a),vals(b),'关于'+topic+'，下列“'+subjects[a]+'—'+subjects[b]+'”配对正确的有哪些？');
 for(let j of sequence){
 let x=codes[j];put('简答题','结合'+topic+'，写出'+x[0]+'的'+subjects[1]+'、'+subjects[2]+'及'+subjects[3]+'。',[1,2,3].map(k=>subjects[k]+'　'+x[k]+'。'))
 }
 for(let j of [0,2])put('简答题','在'+topic+'中，比较'+names[j]+'与'+names[j+1]+'的'+subjects[1]+'及'+subjects[2]+'。',[row(j),row(j+1)]);
 put('论述题','试从'+subjects.slice(1).join('、')+'三个方面，比较'+topic+'中的'+names.join('、')+'。',all.map(row));
 }
 if(t.case)put('案例分析题',t.case[0],t.case.slice(1),null,false);
 if(qs.length-first!==(old?13:35+(t.case?1:0)))throw Error(t.id);
}
})();
