import {useState} from 'react'
import {T,forms,codes,version,materialize,brief} from './study'
import {Plus, Pencil, LockKeyhole} from 'lucide-react'
const types={single:'Chọn một|单选',multi:'Chọn nhiều|多选',text:'Tự luận|开放题'}
export default function Editor({info,api,t,cn}){
 const [k,group]=useState(info.lastGroup||'student'),[search,find]=useState(''),[q,set]=useState(null),[error,warn]=useState(''),[busy,wait]=useState(false),[zh,lang]=useState(cn)
 const list=forms[k],selected=list.find(x=>x.id===q?.id),fixed=selected&&!selected.custom
 const patch=p=>{warn('');set({...q,...p})}
 const pair=(s,change,caption)=><div className="pair">{[0,1].map(n=><label key={n}>{caption} · {n?'中文':'VI'}<input required maxLength={240} value={T(s,n)} onChange={e=>{const a=s.split('|');a[n]=e.target.value.replaceAll('|','');change(a.join('|'))}}/></label>)}</div>
 async function publish(e){
  e.preventDefault()
  if(busy)return
  const item=fixed?{id:q.id,label:q.label}:{...q,o:q.type==='text'?[]:q.o,limit:Math.min(q.limit,q.o.length)}
  const value=JSON.stringify(item)
  try{materialize([...info.changes,{target:k,value}])}catch{return warn(t('Kiểm tra hai ngôn ngữ, đáp án trùng và giới hạn 100 câu mỗi bảng.|请检查双语内容、重复选项及每份问卷100题上限。'))}
  if(!confirm(t('Áp dụng ngay cho cả hai ngôn ngữ? Phiếu đang điền cần tải lại. Kết quả cũ vẫn ở phiên bản trước.|立即发布双语问卷？填写中的问卷需重新加载，历史记录保留在原版本。')))return
  wait(true)
  try{await api({kind:'edit',version,target:k,value});sessionStorage.setItem('questionTab',k);location.reload()}
  catch(e){wait(false);warn(t(e.message==='409'?'Đã có phiên bản mới. Sao chép nội dung và tải lại.|已有新版本，请复制内容并刷新。':'Chưa lưu được, hãy thử lại.|保存失败，请重试。'))}
 }
 if(q)return <section className="sheet editor"><form onSubmit={publish}>
 <div className="flex between"><h2>{selected?t('Sửa câu hỏi|编辑题目'):t('Thêm câu hỏi|新增题目')} · {t(codes[k])}</h2><button type="button" className="outline" disabled={busy} onClick={()=>{set(null);warn('')}}>{t('Hủy|取消')}</button></div>
 {pair(q.label,label=>patch({label}),t('Câu hỏi|题目'))}
 {fixed?<p>{t('Giữ nguyên ý nghĩa, thang đo và mã đáp án để bảo toàn cách tính báo cáo.|请保留原意，量表与选项编码已锁定。')}</p>:<>
 <label>{t('Mục tiêu đo lường (tiếng Trung)|测量目的（中文）')}<input required maxLength={150} value={q.goal} onChange={e=>patch({goal:e.target.value})}/></label>
 <div className="pair"><label>{t('Kiểu trả lời|题型')}<select value={q.type} onChange={e=>patch({type:e.target.value,o:q.o.length?q.o:['|','|']})}>{Object.entries(types).map(([id,s])=><option key={id} value={id}>{t(s)}</option>)}</select></label>
 <label>{t('Yêu cầu|作答要求')}<select value={+q.optional} onChange={e=>patch({optional:!!Number(e.target.value)})}><option value="0">{t('Bắt buộc|必答')}</option><option value="1">{t('Có thể bỏ qua|选答')}</option></select></label></div>
 {q.type!=='text'&&<>{q.o.map((s,i)=><div key={i} className="opt">{pair(s,v=>patch({o:q.o.map((x,j)=>i===j?v:x)}),t('Đáp án |选项')+(i+1))}<button type="button" aria-label={t('Xóa|删除')} disabled={q.o.length<=2} onClick={()=>patch({o:q.o.filter((_,j)=>i!==j)})}>×</button></div>)}
 <button type="button" className="outline" disabled={q.o.length>=12} onClick={()=>patch({o:[...q.o,'|']})}>＋ {t('Thêm đáp án|新增选项')}</button>
 {q.type==='multi'&&<label>{t('Chọn tối đa|最多选择')}<select value={Math.min(q.o.length,q.limit)} onChange={e=>patch({limit:Number(e.target.value)})}>{q.o.slice(1).map((_,i)=><option key={i}>{i+2}</option>)}</select></label>}</>}
 </>}
 <div className="qpreview"><div className="flex between"><small>{t('Xem trước|预览')}</small><button type="button" className="outline" onClick={()=>lang(!zh)}>{zh?'Tiếng Việt':'中文'}</button></div>
 {selected?.scale&&T(brief[selected.scale],zh)}<h3>{T(q.label,zh)||'…'}</h3>{q.type==='text'?<textarea disabled/>:q.o.map((x,i)=><p key={i}>{q.type==='multi'?'□':'○'} {T(x,zh)}</p>)}</div>
 {error&&<p role="alert">{error}</p>}<button className="primary wide" disabled={busy||fixed&&selected.label===q.label}>{busy?'…':t('Lưu và áp dụng phiên bản mới|保存并发布新版本')}</button></form></section>
 return <section className="sheet editor"><div className="flex between"><h2>{t('Quản lý câu hỏi|题库管理')}</h2><button className="primary" onClick={()=>set({id:'extra_'+crypto.randomUUID().replaceAll('-','').slice(0,12),type:'single',goal:'',label:'|',optional:true,limit:2,o:['|','|']})}><Plus size={18}/>{t('Thêm câu hỏi|新增题目')}</button></div>
 <div className="pair"><select aria-label={t('Bảng hỏi|问卷')} value={k} onChange={e=>{group(e.target.value);find('')}}>{Object.keys(forms).map(id=><option key={id} value={id}>{t(codes[id])} · {forms[id].length}</option>)}</select><input type="search" placeholder={t('Tìm theo câu hỏi, mã hoặc nhóm…|搜索题目、编码或模块…')} value={search} onChange={e=>find(e.target.value)}/></div>
 <small>{t('Khóa câu sàng lọc. Câu mới nằm cuối bảng hỏi.|筛选题已锁定，新增题目位于问卷末尾。')}</small>
 {list.map((x,i)=>(x.label+x.id+x.section).toLowerCase().includes(search.trim().toLowerCase())&&<button className="qrow" key={x.id} disabled={!!x.reject} onClick={()=>{set({...x,type:x.type||'single'});window.scrollTo(0,0)}}><span><small>{i+1} · {t(x.section)} · {x.id}</small><br/>{t(x.label)}</span>{x.reject?<LockKeyhole size={16}/>:<Pencil size={17}/>}</button>)}</section>
}
