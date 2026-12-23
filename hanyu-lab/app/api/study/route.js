import {env} from 'cloudflare:workers'
import {getChatGPTUser} from '../../chatgpt-auth'
import {validate,revision,materialize,stages,jobs} from '../../study'
export const dynamic='force-dynamic'
const tables={student:'students',enterprise:'enterprises',interview:'interviews'}
const send=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store'}})
const fail=(status=400)=>send({error:true},status)
async function access(){
 const user=await getChatGPTUser()
 return {admin:!!(user?.email&&env.LAB_OWNER&&user.email.toLowerCase()===env.LAB_OWNER.toLowerCase()),logged:!!user}
}
const phase=async()=> (await env.DB.prepare("SELECT value FROM events WHERE kind='phase' ORDER BY seq DESC LIMIT 1").first('value'))||'pilot'
async function history(){
 return (await env.DB.prepare("SELECT seq,target,value FROM events WHERE kind='edit' ORDER BY seq").all()).results
}
export async function GET(request){
 const info=await access(),stage=await phase(),url=new URL(request.url)
 if(!url.searchParams.has('lab')){
  const changes=await history()
  return send({...info,stage,version:revision(changes.at(-1)?.seq),changes})
 }
 if(!info.admin)return fail(403)
 const kind=url.searchParams.get('lab')
 if(kind!=='log'&&!Object.hasOwn(tables,kind))return fail()
 const cursor=Number(url.searchParams.get('after')||0)
 if(!Number.isSafeInteger(cursor)||cursor<0)return fail()
 const {results}=await env.DB.prepare('SELECT rowid AS cursor,* FROM '+(kind==='log'?'events':tables[kind])+' WHERE rowid>? ORDER BY rowid LIMIT 100').bind(cursor).all()
 return send({rows:results})
}
const short=(x,max=300)=>typeof x==='string'&&x.trim().length>0&&x.length<=max
const uuid=x=>typeof x==='string'&&/^[0-9a-f-]{36}$/i.test(x)
const interview=a=>a&&a.agreement===true&&short(a.date,10)&&/^\d{4}-\d\d-\d\d$/.test(a.date)&&Number.isFinite(Date.parse(a.date))&&a.date<=new Date(Date.now()+86400000).toISOString().slice(0,10)&&short(a.role,100)&&short(a.mode,50)&&jobs[a.job]&&Number.isInteger(a.job)&&Array.isArray(a.tags)&&a.tags.length<=15&&a.tags.every(x=>short(x,60))&&Array.isArray(a.notes)&&a.notes.length<=40&&a.notes.some(p=>short(p.text,3000))&&a.notes.every(p=>p&&short(p.question)&&typeof p.text==='string'&&p.text.length<=3000)
export async function POST(r){
 if(!r.headers.get('content-type')?.startsWith('application/json')||r.headers.get('x-study')!=='v2'||r.headers.get('sec-fetch-site')==='cross-site')return fail(403)
 const raw=await r.text();if(raw.length>42000)return fail(413)
 let b;try{b=JSON.parse(raw)}catch{return fail()}
 if(!b||typeof b!=='object')return fail()
 const {kind,id,a,seconds,stage,target,value,note}=b
 const now=new Date().toISOString()
 if(!['student','enterprise'].includes(kind)&&!(await access()).admin)return fail(403)
 const changes=await history(),last=changes.at(-1)?.seq||0,version=revision(last)
 if(kind==='edit'){
  if(b.version!==version)return fail(409)
  if(!['student','enterprise'].includes(target)||!short(value,9000))return fail()
  try{materialize([...changes,{target,value}])}catch{return fail()}
  const res=await env.DB.prepare("INSERT INTO events(created,kind,target,value,note) SELECT ?,'edit',?,?,? WHERE (SELECT COALESCE(MAX(seq),0) FROM events WHERE kind='edit')=?").bind(now,target,value,version,last).run()
  return res.meta.changes?send({ok:true}):fail(409)
 }
 if(Object.hasOwn(tables,kind)){
  const isI=kind==='interview'
  if(b.version!==version||stage!==await phase()||stage==='closed')return fail(409)
  if(!uuid(id)||!Number.isInteger(seconds)||seconds<0||seconds>31536000||!(isI?interview(a):validate(kind,a,materialize(changes))))return fail()
  const table=tables[kind],payload=JSON.stringify(a)
  const res=await env.DB.prepare('INSERT OR IGNORE INTO '+table+' (id,created,version,phase,source,seconds,payload) VALUES(?,?,?,?,?,?,?)').bind(id,now,version,stage,isI?'访谈记录':'在线问卷',seconds,payload).run()
  if(!res.meta.changes){
   const old=await env.DB.prepare('SELECT payload,phase FROM '+table+' WHERE id=?').bind(id).first()
   if(old?.payload!==payload||old.phase!==stage)return fail(409)
  }
  return send({ok:true})
 }
 if(!short(note,500)||!short(value)||!short(target,100))return fail()
 if(kind==='review'){
  const [k,key]=target.split('/')
  if(!Object.hasOwn(tables,k)||!uuid(key)||!['exclude','include'].includes(value)||!(await env.DB.prepare('SELECT id FROM '+tables[k]+' WHERE id=?').bind(key).first()))return fail()
 }else if(kind==='phase'){if(!Object.hasOwn(stages,value)||target!=='all')return fail()}
 else if(kind==='question'){if(target!=='interview')return fail()}
 else if(kind==='validation'){if(!['expert','pilot','revision'].includes(target))return fail()}
 else return fail()
 await env.DB.prepare('INSERT INTO events(created,kind,target,value,note) VALUES(?,?,?,?,?)').bind(now,kind,target,value,note).run()
 return send({ok:true})
}
