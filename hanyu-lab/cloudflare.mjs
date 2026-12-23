// Run node cloudflare.mjs in hanyu-lab, then npx wrangler deploy --config cf-build/wrangler.json
// Set LAB_PASSWORD as a Worker secret (24+ random ASCII characters). Username: admin.
import {build} from 'esbuild'
import {readFileSync,writeFileSync,cpSync,mkdirSync} from 'node:fs'
const read=p=>readFileSync(p,'utf8')
const save=(p,s)=>writeFileSync('cf-build/'+p,s)
mkdirSync('cf-build/web',{recursive:true})
cpSync('public','cf-build/web',{recursive:true})
save('web/index.html','<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hanyu Lab · Khảo sát tiếng Trung nghề nghiệp</title><link rel="stylesheet" href="/styles.css"><div id="root"></div><script defer src="/app.js"></script></html>')
save('web/styles.css',read('app/globals.css'))
await build({stdin:{contents:"import {createRoot} from 'react-dom/client';import Page from './app/page.jsx';createRoot(document.getElementById('root')).render(<Page/>)",loader:'jsx',resolveDir:process.cwd()},jsx:'automatic',bundle:true,minify:true,outfile:'cf-build/web/app.js'})
const schema=read('drizzle/0000_grey_pixie.sql').split('--> statement-breakpoint').map(s=>s.trim().replace('CREATE TABLE','CREATE TABLE IF NOT EXISTS'))
const route=read('app/api/study/route.js').replaceAll('export ','').replace("import {getChatGPTUser} from '../../chatgpt-auth'",'').replace("from '../../study'","from './app/study.js'").replace(/async function access\(\)[\s\S]*?\n}/,'').replaceAll('await access()','await access(request)').replace('await access(request)).admin','await access(r)).admin')
if(route.includes('getChatGPTUser')||route.includes('LAB_OWNER'))throw Error('Unexpected authentication logic')
const worker=route+`
async function access(req){
 const secret=env.LAB_PASSWORD
 if(!secret || secret.length<24)return {admin:false,logged:false}
 const digest=s=>crypto.subtle.digest("SHA-256",new TextEncoder().encode(s))
 const admin=crypto.subtle.timingSafeEqual(await digest(req.headers.get('authorization')||''),await digest('Basic '+btoa('admin:'+secret)))
 return {admin,logged:admin}
}
let ready=false
export default {async fetch(req){
 const url=new URL(req.url)
 if(url.pathname==='/signin-with-chatgpt'){
 if(!env.LAB_PASSWORD||env.LAB_PASSWORD.length<24)return new Response('Chưa cấu hình quản trị.',{status:503})
 if(!(await access(req)).admin)return new Response('Admin',{status:401,headers:{'WWW-Authenticate':'Basic realm="Hanyu Lab"','Cache-Control':'no-store'}})
 return Response.redirect(url.origin+'/#lab',303)
 }
 if(url.pathname!='/api/study')return new Response(null,{status:404})
 if(!ready){
 await env.DB.batch(${JSON.stringify(schema)}.map(q=>env.DB.prepare(q)))
 ready=true
 }
 if(req.method==='GET')return GET(req)
 if(req.method==='POST'&&req.headers.get('Origin')===url.origin)return POST(req)
 return new Response(null,{status:403})
}}
`
await build({stdin:{contents:worker,resolveDir:process.cwd()},bundle:true,format:'esm',external:['cloudflare:workers'],outfile:'cf-build/worker.js'})
save('wrangler.json',JSON.stringify({name:'hanyu-lab',main:'worker.js',compatibility_date:'2026-05-15',assets:{directory:'./web'},d1_databases:[{binding:'DB',database_name:'hanyu-lab',database_id:'eee86e47-69dc-41e2-a054-291e512739ef'}]}))
