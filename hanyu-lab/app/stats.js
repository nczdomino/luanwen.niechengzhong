import {T,tasks,forms,code,active,version,brief,topics,versions,jobs} from './study.js'
export const mean=v=>v.length?v.reduce((s,n)=>s+n,0)/v.length:null
export const val=x=>x==null?'—':Number(x).toFixed(2)
export const pct=(n,d)=>d?(n*100/d).toFixed(1)+'%':'—'
export const score=(rows,id)=>rows.flatMap(r=>Number.isInteger(r.a[id])&&r.a[id]<5?[1+r.a[id]]:[])
const variance=v=>{let m=mean(v);return mean(v.map(x=>(x-m)**2))}
export function alpha(rows,ids){
 const matrix=rows.map(r=>ids.map(id=>r.a[id])).filter(row=>row.every(v=>Number.isInteger(v)&&v>=0&&v<5))
 const k=ids.length,n=matrix.length
 if(n<2||k<2)return [n,null]
 const total=variance(matrix.map(row=>row.reduce((x,y)=>x+y,0)))
 const items=ids.reduce((s,_,i)=>s+variance(matrix.map(row=>row[i])),0)
 return [n,total?k/(k-1)*(1-items/total):null]
}
export function compare(S,E){
 return tasks.map(([id,name])=>{
  const s=score(S,id),e=score(E,id),i=score(E,'I'+id),sm=mean(s),em=mean(e)
  return {id,name,s:s.length,e:e.length,i:i.length,sm,em,im:mean(i),gap:e.length&&s.length?em-sm:null,na:E.filter(r=>r.a[id]===5).length,high:i.filter(x=>x>=4).length}
 })
}
export function dist(k,rows,id){
 const q=forms[k].find(q=>q.id===id)
 const included=rows.filter(r=>r.a[id]!=null)
 return q.o.map((label,i)=>{
 const n=included.filter(r=>[].concat(r.a[id]).includes(i)).length
 return {name:T(label),n,total:included.length,rate:pct(n,included.length),i}
 }).filter(x=>x.n)
}
export function clean(raw,log){
 const last=new Map()
 for(const e of log)if(e.kind==='review')last.set(e.target,e)
 const seen=new Set()
 return raw.map(r=>{
 const a=JSON.parse(r.payload),key=r.kind+'/'+r.id,review=last.get(key),flags=[]
 if(r.kind!=='interview'){
 const sig=r.kind+r.phase+r.version+JSON.stringify(Object.entries(a).sort())
 if(seen.has(sig))flags.push('内容重复待核实')
 seen.add(sig)
 if(r.seconds<60)flags.push('用时不足60秒')
 const v=tasks.map(([id])=>a[id]).filter(n=>Number.isInteger(n)&&n<5)
 if(v.length>=10&&new Set(v).size===1)flags.push('任务评分一致')
 if(!v.length)flags.push('无有效任务评分')
 if(a.recruit===0&&a.vacancies>0&&a.vacancies<6)flags.push('招聘计划与实际轮次待核实')
 }
 return {...r,key,a,usable:review?.value!=='exclude',reason:review?.note,review:review?.value||'',flags}
 })
}
export function themes(interviews){
 const byTag=new Map()
 for(const r of interviews)for(const tag of new Set(r.a.tags.map(s=>s.toLowerCase().trim()))){
 if(!byTag.has(tag))byTag.set(tag,[])
 byTag.get(tag).push(r.id)
 }
 return Array.from(byTag,([tag,ids])=>({tag,ids})).sort((a,b)=>b.ids.length-a.ids.length)
}
export function cross(k,rows,x,y){
 const q=forms[k].find(q=>q.id===x),v=forms[k].find(q=>q.id===y)
 const cols=dist(k,rows,y),groups=dist(k,rows,x)
 const header=[T(q.label),...cols.map(c=>c.name),'有效人数']
 const body=groups.map(g=>{
 const subset=rows.filter(r=>r.a[x]===g.i&&r.a[y]!=null)
 return [g.name,...cols.map(c=>subset.filter(r=>r.a[y]===c.i).length),subset.length]
 })
 return {header,body,question:T(v.label)}
}
export const header=['代码','任务','学生 n','自评均值','企业 n','要求均值','差值','重要性 n','重要性均值','重要性≥4 占比','不涉及 n']
export const grid=stats=>stats.map(x=>[x.id,x.name,x.s,val(x.sm),x.e,val(x.em),val(x.gap),x.i,val(x.im),pct(x.high,x.i),x.na])
export const dict=()=>[['问卷','变量','研究目的','模块','指标','题目','选项编码','必答及跳题'],...Object.entries(forms).flatMap(([k,qs])=>qs.map(q=>[k,q.id,q.goal,T(q.section),q.name||T(q.label),(q.scale?T(brief[q.scale]):'')+T(q.label),q.o.map((s,i)=>String(code(q,i))+'='+T(s)).join('；')||'文本',q.optional?'选答':q.parent?'上题选不涉及时跳过':q.unless?'未招聘时跳过':q.type==='multi'?'至多'+q.limit+'项':'必答']))]
export function workbook(filtered,events,stage,job,tab){
 const ok=k=>filtered.filter(r=>r.kind===k&&r.usable)
 const stats=compare(ok('student'),ok('enterprise'))
 const base=['记录ID','UTC时间','版本','阶段','来源','用时秒']
 const meta=r=>[r.id,r.created,r.version,r.phase,r.source,r.seconds]
 const sheets={'说明':[['项目','内容'],['量表版本',version],['阶段',stage],['岗位',T(jobs[job]||'全部')],['筛选范围','数据表按当前阶段、版本及岗位筛选，审查日志保留全部历史。'],['原始数据','原始选项索引从0开始。处理表编码从1开始，多选用竖线分隔。空单元格表示跳过或未答。'],['编码','NA 表示不涉及，DK 表示无法判断，均不作零分。差值为要求均值减去自评均值。'],['统计范围','仅纳入未排除记录，样本为便利抽样。问卷记录数不代表独立企业数。']], '版本记录':[['版本','说明'],...versions], '变量编码':dict()}
 for(const [k,qs] of Object.entries(forms)){
 const name=k==='student'?'学生':'企业'
 sheets[name+'原始记录']=[[...base,...qs.map(q=>q.id)],...filtered.filter(r=>r.kind===k).map(r=>[...meta(r),...qs.map(q=>JSON.stringify(r.a[q.id])??'')])]
 sheets[name+'有效编码']=[[...base,...qs.map(q=>q.id)],...ok(k).map(r=>[...meta(r),...qs.map(q=>code(q,r.a[q.id]))])]
 sheets[name+'频数']=[['变量','类别','频数','作答人数','比例'],...qs.filter(q=>q.o.length).flatMap(q=>dist(k,ok(k),q.id).map(d=>[q.id,d.name,d.n,d.total,d.rate]))]
 }
 sheets['任务覆盖率']=[['任务','适用答卷','不涉及','无法判断','适用比例'],...stats.map(x=>[x.name,x.e,x.na,ok('enterprise').length-x.e-x.na,pct(x.e,x.e+x.na)])]
 sheets['访谈原始记录']=[[...base,'访谈日期','角色','岗位','方式','主题','问题','记录','纳入分析'],...filtered.filter(r=>r.kind==='interview').flatMap(r=>r.a.notes.map(n=>[...meta(r),r.a.date,r.a.role,T(jobs[r.a.job]),r.a.mode,r.a.tags.join('|'),n.question,n.text,r.usable?'是':'否']))]
 sheets['主题汇总']=[['主题','访谈数','访谈ID'],...themes(ok('interview')).map(r=>[r.tag,r.ids.length,r.ids.join(' ')])]
 sheets['表4-3 技能对照']=[header,...grid(stats)]
 sheets['表4-4 岗位需求']=[['岗位',...header],...jobs.flatMap((j,i)=>{let e=ok('enterprise').filter(r=>r.a.job===i);return e.length?grid(compare(ok('student').filter(r=>r.a.job===i),e)).map(row=>[T(j),...row]):[]})]
 if(tab)sheets['交叉分析']=[[tab.question],tab.header,...tab.body]
 sheets['审核状态']=[['数据集','ID','是否纳入','标记','最近审核理由'],...filtered.map(r=>[r.kind,r.id,r.usable?'是':'否',r.flags.join('、'),r.reason||''])]
 sheets['操作日志']=[['序号','UTC时间','操作','对象','状态或内容','备注'],...events.map(e=>[e.seq,e.created,e.kind,e.target,e.value,e.note])]
 return sheets
}
