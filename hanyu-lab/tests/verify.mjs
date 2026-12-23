import {strict as assert} from 'node:assert'
import {readFileSync as file,readdirSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {revision,materialize,version,active,forms,validate,valid,tasks,code} from '../app/study.js'
import {compare,alpha,clean,dist,themes,workbook,cross,dict} from '../app/stats.js'
import {makeBook} from '../app/output.js'
const fill=(k,x=0)=>Object.fromEntries(forms[k].filter(q=>!q.optional&&!q.unless).map(q=>[q.id,q.type==='multi'?[0]:q.type==='text'?'TEST':q.scale?x:0]))
for(const kind of Object.keys(forms)){
 const a=fill(kind)
 assert(validate(kind,a));assert.equal(forms[kind].length,new Set(forms[kind].map(q=>q.id)).size)
 assert(!validate(kind,{...a,adult:1}));assert(!validate(kind,{...a,consent:1}));assert(!validate(kind,{...a,training:[1,1]}))
 assert(!validate(kind,{...a,training:[0,12]}));assert(!validate(kind,{...a,L1:800}))
 for(const q of forms[kind]){assert(q.goal&&q.section);for(const i of q.reject||[])assert(!validate(kind,{...a,[q.id]:i}))
 if(q.type!=='text')for(let i=0;i<q.o.length;i++)assert(valid(q,q.type==='multi'?[i]:i))}
}
const skip={...fill('enterprise'),L1:5};delete skip.IL1
assert(validate('enterprise',skip));assert(!validate('enterprise',{...skip,IL1:4}));assert(!validate('enterprise',{...skip,recruit:2}))
assert(validate('enterprise',{...skip,recruit:2,difficult:[0,1]}))
assert.equal(compare([{a:fill('student',1)}],[{a:skip}])[0].gap,null)
assert.equal(compare([{a:fill('student',1)}],[{a:fill('enterprise',3)}])[0].gap,2)
assert.equal(alpha([{a:fill('student',1)},{a:fill('student',2)}],['L1','L2'])[1],1)
assert.equal(alpha([{a:fill('student')},{a:fill('student')}],['L1','L2'])[1],null)
assert.equal(dict().length,115)
console.log('Question branches, screening, codebook, missing values and means passed')
const db=new DatabaseSync(':memory:')
for(let f of readdirSync('drizzle').filter(s=>s.endsWith('.sql')))db.exec(file('drizzle/'+f,'utf8'))
const DB={prepare(sql){const stmt=db.prepare(sql);let params=[]
 return {bind(...p){params=p;return this},async all(){return {results:stmt.all(...params)}},async first(key){const row=stmt.get(...params);return key?row?.[key]:row},async run(){return {meta:stmt.run(...params)}}}}}
let user=null
const route=file('app/api/study/route.js','utf8').split("export const dynamic")[1].split('\n').slice(1).join('\n').replaceAll('export async function','async function')
const {GET,POST}=Function('revision','materialize','env','getChatGPTUser','validate','version','stages','jobs',route+'\nreturn {GET,POST}')(revision,materialize,{DB,LAB_OWNER:'test@example.invalid'},async()=>user,validate,version,{main:1,pilot:1,closed:1},Array(9).fill('role'))
const read=k=>GET(new Request('https://test.invalid/?lab='+k))
const post=b=>POST(new Request('https://test.invalid/',{method:'POST',headers:{'content-type':'application/json','x-study':'v2'},body:JSON.stringify(b)}))
const record=(kind,a)=>({kind,id:crypto.randomUUID(),version,stage:'pilot',a,seconds:255})
const s=record('student',fill('student',1)),e=record('enterprise',fill('enterprise',3))
const it=record('interview',{agreement:true,role:'test',date:'2026-01-01',mode:'test',job:0,tags:['Excel统计','Excel统计'],notes:[{question:'test',text:'test'}]})
assert.equal((await read('student')).status,403)
assert.equal((await post(it)).status,403)
for(const b of [s,e,s])assert.equal((await post(b)).status,200)
assert.equal((await post({...s,a:{}})).status,400)
user={email:'test@example.invalid'}
assert.equal((await post(it)).status,200)
const get=async k=>(await (await read(k)).json()).rows.map(x=>({kind:k,...x}))
const raw=(await Promise.all(['student','enterprise','interview'].map(get))).flat()
assert.equal(raw.length,3)
const review={kind:'review',target:'student/'+s.id,note:'test',value:'exclude'}
await post(review);assert(!clean(raw,await get('log'))[0].usable)
await post({...review,value:'include'});const log=await get('log'),rows=clean(raw,log);assert(rows[0].usable)
await post({kind:'phase',value:'main',target:'all',note:'test'})
assert.equal((await post(s)).status,409)
assert.equal(themes([rows[2]])[0].ids.length,1)
const tab=cross('student',[rows[0]],'intern','readiness')
const sheets=workbook(rows,log,'pilot','',tab)
assert.equal(sheets['学生有效编码'].length,2)
assert.equal(sheets['表4-3 技能对照'][1][6],'2.00')
console.log('SQLite, server validation, access gating, duplicate IDs, reviews, phases and interviews passed')
const Excel=Function('module','exports',file('public/lib/excel.js','utf8')+'\nreturn module.exports')({exports:{}},{})
const buf=await makeBook(Excel,sheets)
const wb=await new Excel.Workbook().xlsx.load(buf)
assert.equal(wb.getWorksheet('学生有效编码').getCell('A2').value,s.id)
assert.equal(wb.worksheets.length,Object.keys(sheets).length)
console.log('Excel round-trip passed',buf.length,wb.worksheets.length)
const extra={id:'extra_123456789abc',label:'Câu mới|新题',goal:'沟通',type:'multi',o:['Một|一','Hai|二'],optional:false,limit:2}
const edit=(item,v=version)=>post({kind:'edit',target:'student',version:v,value:JSON.stringify(item)})
user=null
assert.equal((await edit(extra)).status,403)
user={email:'test@example.invalid'}
assert.equal((await edit({...extra,id:'adult'})).status,400)
assert.equal((await edit({...extra,o:['A|一','A|二']})).status,400)
assert.equal((await edit(extra)).status,200)
assert.equal((await edit(extra)).status,409)
const meta=async()=>await (await GET(new Request('https://test.invalid/'))).json()
const m=await meta()
const current={...s,stage:'main',version:m.version,id:crypto.randomUUID()}
assert.equal((await post(current)).status,400)
assert.equal((await post({...current,a:{...s.a,[extra.id]:[0,1]}})).status,200)
assert.equal((await edit({id:'intern',label:'Thử|测试'},m.version)).status,200)
assert.equal(materialize((await meta()).changes).student.find(x=>x.id==='intern').label,'Thử|测试')
assert.equal((await get('student'))[0].version,version)
console.log('Question editor, version conflict, permissions and historical data passed')
