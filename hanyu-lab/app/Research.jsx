"use client"
import {useState,useEffect,useRef} from 'react'
import {GraduationCap,Factory,MessagesSquare,LockKeyhole,RefreshCw,FileSpreadsheet,Printer,Download,ChartNoAxesCombined,Database,NotebookPen,SlidersHorizontal,ClipboardCheck,ChevronDown} from 'lucide-react'
import {T,version,title,active,forms,codes,brief,answer,stages,tasks,jobs,prompts,versions} from './study'
import {clean,workbook,cross,themes,dict,dist} from './stats'
import {exportData} from './output'
import Report,{Quality,Table} from './Report'
import Editor from './Editor'
import {revision} from './study'
const sections=['Phân tích|综合分析','Phỏng vấn|访谈管理','Dữ liệu|数据审核','Chất lượng|质量控制','Xuất file|数据导出','Cài đặt|调查设置','Câu hỏi|题库管理']
const icons=[ChartNoAxesCombined,NotebookPen,Database,ClipboardCheck,Download,SlidersHorizontal,NotebookPen]
const fields=(form)=>Object.fromEntries(new FormData(form).entries())
function Interviews({I,events,run,busy,stage,info,t}){
 const [id,newId]=useState(()=>crypto.randomUUID()),[tags,tag]=useState([])
 const bank=[...prompts,...events.filter(e=>e.kind==='question').map(e=>e.value)]
 const recurring=themes(I).filter(x=>x.ids.length>1)
 const submit=async e=>{
 e.preventDefault()
 const form=e.currentTarget,f=fields(form)
 const a={date:f.date,role:f.role,mode:f.mode,job:+f.job,agreement:f.consent==='on',tags:[...new Set([...tags,...f.extra.split(/[,，、]/).map(s=>s.trim()).filter(Boolean)])],notes:bank.map((question,i)=>({question,text:f['n'+i]?.trim()||''})).filter(n=>n.text)}
 if(!a.notes.length)return alert(t('Cần ghi ít nhất một câu trả lời.|请至少记录一项回答。'))
 if(a.tags.length>15||a.tags.some(n=>n.length>60))return alert(t('Tối đa 15 chủ đề, mỗi chủ đề 60 ký tự.|最多15个主题，每项不超过60字。'))
 if(await run({kind:'interview',id,stage,version,seconds:0,a})){form.reset();tag([]);newId(crypto.randomUUID())}
 }
 return <><div className="sheet"><h2>{t('Phỏng vấn bán cấu trúc|半结构式访谈')}</h2><p>{t('Mỗi bản ghi dùng một mã tự động. Không ghi tên, thông tin liên hệ hay bí mật của doanh nghiệp.|系统自动生成记录编号。请勿填写姓名、联系方式或商业秘密。')}</p>
 <form className="flex" onSubmit={async e=>{e.preventDefault();const form=e.currentTarget;if(await run({kind:'question',target:'interview',value:fields(form).text,note:'新增访谈问题'}))form.reset()}}><input name="text" required maxLength={300} placeholder={t('Nhập câu hỏi mới|输入新访谈问题')}/><button className="outline" disabled={busy}>{t('Thêm câu hỏi|添加问题')}</button></form>
 <form onSubmit={submit}><div className="figures">
 <label>{t('Ngày phỏng vấn|访谈日期')}<input type="date" required name="date" max={new Date(Date.now()+86400000).toISOString().slice(0,10)}/></label>
 <label>{t('Vai trò người trả lời|受访者角色')}<input name="role" maxLength={100} required placeholder={t('Ví dụ, quản lý sản xuất|如生产主管')}/></label>
 <label>{t('Vị trí được thảo luận|访谈岗位')}<select name="job" defaultValue="" required><option value="" disabled>{t('Chọn vị trí|请选择')}</option>{jobs.map((j,i)=><option key={i} value={i}>{t(j)}</option>)}</select></label>
 <label>{t('Hình thức|访谈方式')}<select name="mode">{['Trực tiếp|面谈','Điện thoại|电话','Trực tuyến|在线','Văn bản|书面'].map(x=><option key={x} value={T(x)}>{t(x)}</option>)}</select></label></div>
 {bank.map((q,i)=><label key={i}>{q}<textarea maxLength={3000} name={'n'+i} placeholder={t('Ghi lại nội dung thực tế, bỏ trống nếu chưa hỏi|记录实际回答，未提问可留空')}/></label>)}
 <h3>{t('Mã hóa chủ đề|主题编码')}</h3><div className="chips">{tasks.map(([k,label])=><button type="button" key={k} className={tags.includes(label)?'active':''} aria-pressed={tags.includes(label)} onClick={()=>tag(tags.includes(label)?tags.filter(x=>x!==label):[...tags,label])}>{label}</button>)}</div>
 <input name="extra" maxLength={300} placeholder={t('Chủ đề khác, phân cách bằng dấu phẩy|其他主题用逗号分隔')}/>
 <label><input type="checkbox" name="consent" required/>{t('Người tham gia đã đồng ý cho lưu ghi chú phục vụ nghiên cứu.|已征得受访者同意记录并用于研究。')}</label>
 {info.stage!==stage&&<p role="alert">{t('Hãy chọn đúng đợt đang mở để ghi phỏng vấn.|请切换至当前开放阶段后保存。')}</p>}
 <button className="primary" disabled={busy||stage!==info.stage}>{t('Lưu phỏng vấn|保存访谈')}</button></form></div>
 <div className="sheet"><h3>{t('Chủ đề lặp lại trong ít nhất hai cuộc phỏng vấn|至少两次访谈提及的主题')}</h3><Table cols={['主题','访谈数','编号']} rows={recurring.map(x=>[x.tag,x.ids.length,x.ids.map(s=>s.slice(0,8)).join('、')])}/>
 {I.map(r=><details key={r.id}><summary>{r.a.date} · {r.a.role} · {r.id.slice(0,8)}</summary><strong>{r.a.tags.join('、')}</strong>{r.a.notes.map((n,i)=><div key={i}><b>{n.question}</b><p>{n.text}</p></div>)}</details>)}</div></>
}
function Records({rows,run,busy,t}){
 const [kind,choose]=useState('student'),[filter,show]=useState('all')
 const selected=rows.filter(r=>r.kind===kind&&(filter==='all'||(filter==='flag'?r.flags.length:filter==='out'?!r.usable:r.usable)))
 return <div className="sheet"><h2>{t('Rà soát từng phiếu|原始记录与审核')}</h2><p>{t('Phiếu đã hoàn thành được tính vào mẫu nếu chưa bị loại. Cờ cảnh báo chỉ dùng để rà soát. Mọi lần loại và khôi phục đều cần lý do và giữ nguyên câu trả lời gốc.|通过必答及筛选校验的提交默认纳入分析。异常标记仅供复核。排除与恢复须注明理由，原始记录保持不变。')}</p>
 <div className="flex"><select aria-label="数据集" value={kind} onChange={e=>choose(e.target.value)}>{Object.entries(codes).map(([k,l])=><option key={k} value={k}>{t(l)}</option>)}</select>
 <select aria-label="审核状态" value={filter} onChange={e=>show(e.target.value)}>{Object.entries({all:'Tất cả|全部',flag:'Cần xem xét|异常标记',in:'Có hiệu lực|已纳入',out:'Đã loại|已排除'}).map(([k,l])=><option key={k} value={k}>{t(l)}</option>)}</select></div>
 {!selected.length&&<div className="blank">{t('Chưa có bản ghi phù hợp.|暂无符合条件的记录。')}</div>}
 {selected.slice().reverse().map(r=><details key={r.key}><summary>{r.id.slice(0,8)} · {r.created.slice(0,16).replace('T',' ')} UTC · {r.usable?t('Đã tính|已纳入'):t('Đã loại|已排除')} · {r.flags.join('、')}</summary>
 <small>{r.id} · {r.source} · {r.version} · {r.seconds}s</small>
 {kind==='interview'?<>{r.a.date} · {r.a.role} · {r.a.mode} · {T(jobs[r.a.job])} · {r.a.tags.join('、')}{r.a.notes.map((n,i)=><div key={i}><b>{n.question}</b><p>{n.text}</p></div>)}</>:<Table cols={['代码','题目','回答']} rows={active(kind,r.a).map(q=>[q.id,(q.scale?T(brief[q.scale]):'')+T(q.label),answer(q,r.a[q.id])])}/>}
 {r.reason&&<p>{r.reason}</p>}
 <form className="flex" onSubmit={async e=>{e.preventDefault();const form=e.currentTarget;if(await run({kind:'review',target:r.key,value:r.usable?'exclude':'include',note:fields(form).reason}))form.reset()}}><input name="reason" required maxLength={500} placeholder={t('Lý do thay đổi|审核理由')}/><button className="outline" disabled={busy}>{r.usable?t('Loại khỏi phân tích|排除'):t('Khôi phục|恢复')}</button></form></details>)}</div>
}
async function readAll(api,kind){
 const rows=[]
 for(;;){let p=await api(null,'?lab='+kind+'&after='+(rows.at(-1)?.cursor||0))
 if(!p.rows)throw Error('read')
 rows.push(...p.rows)
 if(p.rows.length<100)break}
 return rows
}
export default function Research({t,info,api,home,update}){
 const [section,change]=useState(info.lastGroup?6:0),[phase,phaseSet]=useState(info.stage==='closed'?'pilot':info.stage),[job,pick]=useState(''),[csv,key]=useState('学生有效编码')
 const [config,choose]=useState(['student','intern','readiness']),[data,set]=useState(null),[error,err]=useState(''),[notice,say]=useState(''),[busy,wait]=useState(false)
 const seq=useRef(0)
 async function sync(){
 const token=++seq.current
 try{const [s,e,i,log,meta]=await Promise.all(['student','enterprise','interview','log'].map(k=>readAll(api,k)).concat([api()]))
 if(token!==seq.current)return
 if(meta.version!==info.version)throw Error();update({...meta,lastGroup:info.lastGroup});set({rows:clean([...s.map(x=>({...x,kind:'student'})),...e.map(x=>({...x,kind:'enterprise'})),...i.map(x=>({...x,kind:'interview'}))],log),log,loaded:new Date().toISOString()});err('')
 }catch{err(t('Không tải được dữ liệu mới. Hãy thử làm mới.|无法加载最新数据，请刷新。'))}
 }
 useEffect(()=>{if(!info.admin)return;sync();const id=setInterval(sync,30000);return()=>clearInterval(id)},[info.admin])
 async function run(evt){
 if(info.version!==version){err(t('Phiên bản cũ chỉ để xem.|历史版本仅供查看。'));return false}
 if(busy)return false
 wait(true);err('');say('')
 try{await api(evt);if(evt.kind==='phase'&&evt.value!=='closed'){phaseSet(evt.value);pick('')}
 await sync();say(t('Đã lưu.|已保存。'));return true}
 catch{err(t('Chưa lưu được. Kiểm tra nội dung và đợt khảo sát.|未能保存，请核对内容与调查阶段。'));return false}
 finally{wait(false)}
 }
 if(!info.admin)return <main className="wrap"><div className="panel center"><LockKeyhole className="green" size={34}/><h2>{t('Trung tâm nghiên cứu|研究中心')}</h2><p>{t('Chỉ chủ nghiên cứu có quyền xem dữ liệu và quản lý phỏng vấn.|仅研究负责人有权查阅数据及管理访谈。')}</p><div className="buttons center"><button className="outline" onClick={home}>{t('Về khảo sát|返回问卷')}</button>{!info.logged&&<a className="primary" href="/signin-with-chatgpt?return_to=%2F%23lab" target="_top">{t('Đăng nhập|登录')}</a>}</div></div></main>
 if(!data)return <main className="wrap">{error||t('Đang tải dữ liệu…|正在读取数据…')}{error&&<button className="outline" onClick={sync}>{t('Thử lại|重试')}</button>}</main>
 const events=data.log,all=data.rows.filter(r=>r.phase===phase&&r.version===version),rows=all.filter(r=>job===''||r.a.job===Number(job)),ok=k=>rows.filter(r=>r.usable&&r.kind===k)
 const S=ok('student'),E=ok('enterprise'),I=ok('interview')
 const tab=cross(config[0],config[0]==='student'?S:E,config[1],config[2])
 const sheets=section===4?workbook(rows,events,phase,job,tab):null
 const print=()=>window.print()
 async function save(fmt){
 wait(true);err('')
 try{await exportData(fmt,sheets,csv,{stage:phase,version,job,exportTime:new Date().toISOString(),raw:rows.map(({kind,id,source,version,created,seconds,payload,phase})=>({kind,id,source,version,created,seconds,payload,phase})),events})}catch{err(t('Không xuất được tệp. Thử lại.|导出失败，请重试。'))}finally{wait(false)}
 }
 const log=<Table name="操作与审核记录" cols={['序号','时间 UTC','操作','对象','值','说明']} rows={events.slice().reverse().map(x=>[x.seq,x.created,x.kind,x.target,x.value,x.note])}/>
 return <main className="lab"><div className="noPrint">
 <div className="between flex"><div><h1>{t('Trung tâm nghiên cứu|研究中心')}</h1><small>{t('Đang thu thập|收集状态')} · {t(stages[info.stage])} · v{version}</small></div><div className="flex"><button className="outline" aria-label="刷新" onClick={sync}><RefreshCw size={17}/></button>{section===0&&<button className="primary" onClick={print}><Printer size={17}/> PDF</button>}</div></div>
 <div className="tabs">{[0,6,1,2,3,4,5].map(i=>{const s=sections[i],Icon=icons[i];return <button key={s} className={section===i?'active':''} onClick={()=>{change(i);say('')}}><Icon size={18}/>{t(s)}</button>})}</div>
 {section===6&&(version===info.version?<Editor {...{t,info,api}} cn={t('a|b')==='b'}/>:<a className="primary" href="/#lab">{t('Mở phiên bản hiện tại|打开当前版本')}</a>)}
 {section<5&&<div className="filters flex"><label>{t('Phiên bản|问卷版本')}<select value={version} onChange={e=>location.assign('/?rev='+e.target.value+'#lab')}>{[revision(0),...info.changes.map(c=>revision(c.seq))].reverse().map(v=><option key={v}>{v}</option>)}</select></label><label>{t('Dữ liệu hiển thị|查看阶段')}<select value={phase} onChange={e=>{phaseSet(e.target.value);pick('')}}>{['pilot','main'].map(p=><option key={p} value={p}>{t(stages[p])}</option>)}</select></label>
 <label>{t('Nhóm công việc|岗位类别')}<select value={job} onChange={e=>pick(e.target.value)}><option value="">{t('Tất cả vị trí|全部岗位')}</option>{[...jobs,'Chưa xác định|未确定'].map((j,i)=>(all.some(r=>r.a.job===i)||job===String(i))&&<option key={i} value={i}>{t(j)}</option>)}</select></label>
 <small>{t('Cập nhật tự động mỗi 30 giây|每30秒自动刷新')}</small></div>}
 {error&&<p role="alert">{error}</p>}{notice&&<div className="green" role="status">{notice}</div>}
 {section<5&&<div className="metrics">{[S,E,I].map((g,i)=>{let Icon=[GraduationCap,Factory,MessagesSquare][i];const k=Object.keys(codes)[i];return <div key={k}><span><Icon size={20}/>{t(codes[k])}</span><b>{g.length}</b><small>{t('Đã loại|排除')} {rows.filter(r=>r.kind===k&&!r.usable).length}</small></div>})}</div>}
 </div>
 {section===0&&<Report {...{S,E,I,stage:phase,job,tab,change:choose,config}}/>}
 {section===1&&<Interviews {...{I,events,run,busy,stage:phase,info,t}}/>}
 {section===2&&<Records {...{rows,run,busy,t}}/>}
 {section===3&&<div className="sheet"><h2>质量控制与测量效度</h2><p>筛选题未通过或未同意参与的记录不提交。用时不足60秒、回答组合完全相同或至少十项同分均提示人工复核。用时包含中断时间。系统不自动排除异常记录。</p>
 <p>待核查标记共 {rows.filter(r=>r.flags.length&&!r.review).length} 条。请在数据审核中记录排除或恢复的理由。</p>
 <Quality {...{S,E}}/>
 <h3>内容效度与预测试记录</h3><p>请根据实际评审或预测试填写证据。本系统不对效度作自动判定。</p>
 <form onSubmit={async e=>{e.preventDefault();let form=e.currentTarget;if(await run({kind:'validation',...fields(form)}))form.reset()}}><select name="target"><option value="expert">专家评审</option><option value="pilot">预测试反馈</option><option value="revision">版本修订</option></select><input name="value" maxLength={300} placeholder="题号或维度与实际问题" required/><textarea name="note" maxLength={500} placeholder="评审依据、修改建议或处理决定" required/><button className="primary" disabled={busy}>保存记录</button></form>
 <details><summary>查看变量编码与研究指标</summary><Table cols={dict()[0]} rows={dict().slice(1)}/></details>{log}</div>}
 {section===4&&<div className="sheet"><h2>{t('Xuất dữ liệu nghiên cứu|研究数据导出')}</h2>
 <p>{t('Chỉ xuất các phiếu trong bộ lọc hiện tại. Excel và JSON chứa cả dữ liệu gốc, bảng xử lý và toàn bộ nhật ký. Giữ riêng các file có thông tin trường hoặc doanh nghiệp.|导出当前筛选结果。Excel与JSON包含原始记录、处理表与全部操作历史，请妥善保管含机构名称的文件。')}</p>
 <div className="flex"><button className="primary" disabled={busy} onClick={()=>save('xlsx')}><FileSpreadsheet size={18}/> Excel (.xlsx)</button><button className="outline" disabled={busy} onClick={()=>save('json')}>JSON</button><button className="outline" onClick={()=>change(0)}>{t('Mở báo cáo để in PDF|打开报告以打印PDF')}</button></div>
 <form className="flex" onSubmit={e=>{e.preventDefault();save('csv')}}><select value={csv} onChange={e=>key(e.target.value)}>{Object.keys(sheets).map(k=><option key={k}>{k}</option>)}</select><button className="outline" disabled={busy}><Download size={17}/> CSV</button></form>
 <Table cols={sheets[csv][0]} rows={sheets[csv].slice(1,6)}/></div>}
 {section===5&&<div className="sheet"><h2>{t('Đợt thu thập dữ liệu|数据收集阶段')}</h2><p>{t('Thay đổi áp dụng cho các phiếu mới. Phiếu đang điền ở đợt cũ sẽ không gửi được sau khi chuyển đợt. Quyền truy cập trang do chủ sở hữu quản lý trong Sites.|更改仅适用于新问卷。阶段变更后，旧阶段未提交的问卷将无法提交。站点访问权限由所有者在Sites中管理。')}</p>
 <form className="flex" key={info.stage} onSubmit={async e=>{e.preventDefault();const f=fields(e.currentTarget);if(f.value!==info.stage&&confirm(t('Xác nhận thay đổi đợt khảo sát?|确认切换调查阶段？')))await run({kind:'phase',target:'all',...f})}}><select defaultValue="" required name="value"><option disabled value="">{t('Chọn đợt mới|请选择新阶段')}</option>{Object.entries(stages).filter(([k])=>k!==info.stage).map(([k,l])=><option key={k} value={k}>{t(l)}</option>)}</select><input name="note" required maxLength={500} placeholder={t('Lý do|变更理由')}/><button disabled={busy} className="primary">{t('Áp dụng|应用')}</button></form>
 <h3>{t('Liên kết khảo sát|问卷链接')}</h3>{['student','enterprise'].map(k=><label key={k}>{t(codes[k])}<input readOnly onFocus={e=>e.target.select()} value={location.origin+'/#'+k}/></label>)}<Table name="问卷版本" cols={['版本','变更']} rows={versions}/>{log}</div>}
 </main>
}
