"use client"
import {useState,useEffect,useRef} from 'react'
import {BookOpenCheck,Globe,ChevronDown,GraduationCap,Factory,ChartNoAxesCombined,Timer,ShieldCheck,ClipboardList,Check,X,CircleCheck,ChevronLeft} from 'lucide-react'
import {revision,useRevision,T,version,title,active,forms,valid,codes,brief,answer,stages} from './study'
import Research from './Research'
const read=k=>{try{return JSON.parse(localStorage.getItem('hanyu:'+k))}catch{return null}}
const write=(k,v)=>{try{localStorage.setItem('hanyu:'+k,JSON.stringify(v));return true}catch{return false}}
async function api(body,url=''){
 const r=await fetch('/api/study'+url,body?{method:'POST',headers:{'Content-Type':'application/json','x-study':'v2'},body:JSON.stringify(body)}:{cache:'no-store'})
 if(!r.ok)throw Error(String(r.status))
 return r.json()
}
function Method({t,close}){
 return <div className="shade" onClick={close}><section role="dialog" aria-modal="true" className="modal" onClick={e=>e.stopPropagation()}><button className="xbtn" aria-label={t('Đóng|关闭')} onClick={close}><X/></button>
 <BookOpenCheck className="green" size={32}/><h2>{t('Phương pháp nghiên cứu|研究方法')}</h2>
 <p>{title}</p><p lang="en">Research on Chinese Language Skill Requirements for Positions in Foreign-Invested Manufacturing Enterprises in Vietnam.</p><small>商务汉语 · Business Chinese</small><h3>{t('Đối tượng và cách chọn mẫu|对象与抽样')}</h3>
 <p>{t('Sinh viên Việt Nam từ 18 tuổi đang học đại học và học tiếng Trung. Phân tích riêng theo năm học, ngành và trải nghiệm thực tập. Mỗi đại diện doanh nghiệp đánh giá một vị trí đã trực tiếp tuyển hoặc quản lý tại cơ sở sản xuất có vốn nước ngoài ở Việt Nam trong 12 tháng qua.|年满18岁的越南籍在读本科生，须正在学习中文。按年级、专业及实习背景分组。企业代表须在过去12个月直接招聘或管理越南外资制造企业的一个中文岗位。')}</p>
 <h3>{t('Cách so sánh|对照方法')}</h3>
 <p>{t('Hai nhóm cùng đánh giá 20 nhiệm vụ trên thang 1–5. Chênh lệch là mức doanh nghiệp yêu cầu sau tháng đầu trừ mức sinh viên tự đánh giá. Mức độ quan trọng được thống kê riêng. Mẫu thuận tiện chỉ mô tả người trả lời. Dữ liệu phỏng vấn được đối chiếu theo chủ đề.|两组对20项任务使用对应的五级量表。差值为入职一个月后的岗位要求均值减去学生自评均值。另行统计重要性。便利样本仅描述参与者，访谈按主题对照。')}</p>
 <h3>{t('Bảo mật và sử dụng dữ liệu|数据用途与保密')}</h3><p>{t('Tham gia tự nguyện. Không cần họ tên hay thông tin liên hệ. Tên trường, tên công ty và mức lương có thể bỏ qua. Không điền bí mật kinh doanh hoặc thông tin có thể nhận diện cá nhân. Chỉ chủ nghiên cứu xem được phiếu gốc. Bản nháp trên trình duyệt có thể xóa khi thoát.|参加完全自愿，无需姓名和联系方式。学校、企业名称及薪酬可跳过。请勿提供可识别个人的信息或商业秘密。仅研究负责人可查阅原始答卷，退出时可清除浏览器中的草稿。')}</p>
 <small>聂诚忠 · 深圳大学东京学院 · v{version}</small></section></div>
}
function Home({t,open,info}){
 return <main className="home"><section className="intro"><div className="school">{t('Đại học Thâm Quyến · Học viện Tokyo|深圳大学 · 东京学院')}</div>
 <h1>{t('Khảo sát kỹ năng |职场')}<span>{t('tiếng Trung|中文技能调查')}</span></h1>
 <p>{t('Nghiên cứu nhu cầu sử dụng tiếng Trung tại các doanh nghiệp sản xuất có vốn đầu tư nước ngoài ở Việt Nam.|越南外资制造企业中文岗位技能需求研究')}</p></section>
 <div className="paths">{['student','enterprise'].map((k,i)=>{
 const Icon=i?Factory:GraduationCap
 return <article key={k} className={'path '+k}><img src={'/'+k+'.png'} alt="" fetchPriority="high"/>
 <section><div className="pathTitle"><span className="iconBlock"><Icon size={26} strokeWidth={1.8}/></span><h2>{t(i?'Doanh nghiệp|企业问卷':'Sinh viên|学生问卷')}</h2></div>
 <p>{t(i?'Dành cho người trực tiếp tuyển dụng hoặc quản lý vị trí sử dụng tiếng Trung tại doanh nghiệp sản xuất FDI.|面向在越南外资制造企业直接招聘或管理中文岗位的人员。':'Dành cho sinh viên Việt Nam đang học tiếng Trung tại các trường đại học trong hoặc ngoài nước.|面向在越南或海外高校学习中文的越南籍本科生。')}</p>
 <div className="details"><Timer size={17}/>{t(i?'10–14 phút|约10–14分钟':'7–10 phút|约7–10分钟')}<i/><ClipboardList size={16}/>{t('Tối đa |最多')+forms[k].length+t(' câu|题')}</div>
 <button className="primary wide" onClick={()=>open(k)} disabled={info.stage==='closed'}>{info.stage==='closed'?t(stages.closed):t('Bắt đầu khảo sát|开始填写')}</button>
 </section></article>})}</div><div className="note"><ShieldCheck size={19}/>{t('Tham gia tự nguyện. Dữ liệu chỉ phục vụ nghiên cứu học thuật.|自愿参与，数据仅用于学术研究。')}</div></main>
}
function Message({heading,text,children}){return <main className="wrap"><section className="panel center"><CircleCheck size={38} className="green"/><h2>{heading}</h2><p>{text}</p><div className="buttons center">{children}</div></section></main>}
function Survey({k,t,cn,info,home,method}){
 const key=[version,k,info.stage].join('-')
 const [draft]=useState(()=>read(key))
 const [mode,show]=useState(draft?'resume':'form'),[a,set]=useState({}),[idx,go]=useState(0),[error,err]=useState(''),[busy,wait]=useState(false),[lost,loss]=useState(false)
 const [id,identify]=useState(()=>crypto.randomUUID()),[start,begin]=useState(()=>Date.now())
 const timer=useRef(null),list=active(k,a),q=list[idx],x=a[q?.id],done=list.filter(v=>Object.hasOwn(a,v.id)&&valid(v,a[v.id])).length
 useEffect(()=>()=>clearTimeout(timer.current),[])
 useEffect(()=>{window.scrollTo(0,0)},[idx,mode])
 function save(data,i){if(data.consent===0&&!write(key,{id,a:data,idx:i,start}))loss(true)}
 function stop(){clearTimeout(timer.current);timer.current=null}
 function next(value=x){
 stop();if(!valid(q,value))return
 if(q.reject?.includes(value)){write(key,null);show('reject');return}
 const data={...a,[q.id]:value??null}
 const available=active(k,data);Object.keys(data).forEach(key=>{if(!available.some(v=>v.id===key))delete data[key]})
 const i=idx+1<available.length&&available.every(v=>Object.hasOwn(data,v.id)&&valid(v,data[v.id]))?available.length:idx+1;set(data);save(data,i);go(i)
 }
 function choose(i){
 if(timer.current)return
 if(q.type==='multi'){
 const old=x||[],value=old.includes(i)?old.filter(n=>n!==i):q.exclusive.includes(i)?[i]:[...old.filter(n=>!q.exclusive.includes(n)),i]
 if(value.length>q.limit)return
 const data={...a,[q.id]:value};set(data);save(data,idx);return
 }
 set({...a,[q.id]:i});timer.current=setTimeout(()=>next(i),235)
 }
 async function submit(){
 if(busy)return
 wait(true);err('')
 try{const r=await api({kind:k,version,stage:info.stage,seconds:Math.max(0,Math.floor((Date.now()-start)/1000)),id,a})
 if(!r.ok)throw Error()
 write(key,null);show('success')
 }catch(e){err(e.message==='409'?t('Đợt khảo sát đã thay đổi hoặc phiếu đã được gửi. Hãy tải lại trang.|调查阶段已变更或答卷已提交，请刷新页面。'):t('Chưa gửi được phiếu. Kiểm tra kết nối rồi thử lại.|提交失败，请检查网络后重试。'))}
 finally{wait(false)}
 }
 const exit=<button className="primary" onClick={home}>{t('Về trang chủ|返回首页')}</button>
 if(mode==='reject')return <Message heading={t('Cảm ơn bạn|感谢您的时间')} text={t('Khảo sát chỉ dành cho người tự nguyện và thuộc phạm vi nghiên cứu. Không có câu trả lời nào được gửi.|本调查仅面向符合条件且自愿参加的人士。本次作答未提交。')}>{exit}</Message>
 if(mode==='success')return <Message heading={t('Đã nhận phiếu khảo sát|问卷提交成功')} text={t('Cảm ơn bạn đã dành thời gian cho nghiên cứu này.|感谢您对本研究的支持。')+' · '+t(stages[info.stage])}>{exit}</Message>
 if(mode==='resume')return <Message heading={t('Bạn có một bản nháp|发现本机草稿')} text={t('Tiếp tục với phiếu đang làm trên thiết bị này?|是否继续本设备上尚未完成的问卷？')}><button className="primary" onClick={()=>{set(draft.a);identify(draft.id);begin(draft.start);go(draft.idx);show('form')}}>{t('Tiếp tục|继续填写')}</button><button className="outline" onClick={()=>{write(key,null);show('form')}}>{t('Xóa và bắt đầu lại|清除并重填')}</button></Message>
 if(mode==='exit')return <Message heading={t('Tạm dừng khảo sát?|暂停填写？')} text={t('Bản nháp chỉ lưu trên thiết bị này. Bạn có thể xóa trước khi rời đi.|草稿只保存在本机，可在离开前清除。')}><button className="primary" onClick={()=>show('form')}>{t('Tiếp tục|继续')}</button>{!lost&&<button className="outline" onClick={home}>{t('Giữ bản nháp|保留草稿')}</button>}<button className="outline" onClick={()=>{write(key,null);home()}}>{t('Xóa và thoát|清除并退出')}</button></Message>
 const progress=Math.round(100*done/list.length)
 return <main className="wrap"><div className="flex between small"><b>{t(codes[k])} · {t(stages[info.stage])}</b><button className="flat" disabled={busy} onClick={()=>{stop();if(!idx&&a.consent!==0)return home();show('exit')}}><X size={18}/>{t('Thoát|退出')}</button></div>
 <div className="meter"><i style={{width:progress+'%'}}/></div>
 <div className="flex between small"><span>{q?t('Câu |第')+(idx+1)+' / '+list.length:t('Kiểm tra trước khi gửi|提交前确认')}</span><span>{progress}%</span></div>
 {lost&&<p role="alert">{t('Trình duyệt không lưu được bản nháp.|浏览器无法保存草稿。')}</p>}
 {q?<section className="panel question" key={q.id}><div aria-live="polite"><b className="green">{t(q.scale?brief[q.scale]:q.section)}</b><h2>{t(q.label)}</h2></div>
 {idx===0&&<><p>{t('Phiếu dành cho nghiên cứu tốt nghiệp của 聂诚忠, Đại học Thâm Quyến. Không cần tên cá nhân. Bạn có thể dừng trước khi gửi. Chỉ chủ nghiên cứu có quyền xem dữ liệu gốc.|本问卷用于深圳大学聂诚忠的毕业论文。无需填写个人姓名。提交前可随时退出，仅研究负责人可查阅原始答卷。')}</p><button className="textlink" onClick={method}>{t('Phương pháp và bảo mật|研究说明与保密')}</button></>}
 {q.type==='multi'&&<p className="small">{t('Chọn tối đa |最多选择')}{q.limit}{t(' phương án|项')}</p>}
 {q.optional&&<small>{t('Không bắt buộc · Không ghi thông tin cá nhân|选答 · 请勿填写个人身份信息')}</small>}
 {q.type==='text'?<textarea value={x||''} maxLength={300} onChange={e=>{let data={...a,[q.id]:e.target.value};set(data);save(data,idx)}} placeholder={t('Nhập câu trả lời|请输入回答')}/>:<div className={'choices '+(q.o.length>7?'many':'')}>{q.o.map((o,i)=>{
 let multi=q.type==='multi',selected=multi?x?.includes(i):x===i
 return <button className={'choice '+(selected?'sel ':'')+(multi?'check':'')} key={i} aria-pressed={!!selected} onClick={()=>choose(i)} disabled={multi&&!selected&&!q.exclusive.includes(i)&&x?.length>=q.limit&&!x?.some(n=>q.exclusive.includes(n))}>
 <span>{selected?<Check size={15}/>:q.scale&&i<5?i+1:''}</span>{t(o)}</button>})}</div>}
 <div className="buttons"><button className="flat" disabled={!idx} onClick={()=>{stop();go(idx-1)}}><ChevronLeft size={18}/>{t('Câu trước|上一题')}</button>
 {q.optional&&<button className="flat" onClick={()=>next(null)}>{t('Bỏ qua|跳过')}</button>}
 {(q.type||q.id in a)&&<button className="primary" disabled={!valid(q,x)} onClick={()=>next()}>{t('Tiếp tục|下一题')}</button>}</div>
 </section>:<section className="panel"><h2>{t('Xác nhận câu trả lời|确认回答')}</h2><p>{t('Chọn một câu để sửa trước khi gửi.|提交之前可选择任意题目修改。')}</p>
 <div className="review">{list.map((v,i)=><button key={v.id} disabled={busy} onClick={()=>go(i)}><small>{i+1}. {v.scale?t(brief[v.scale])+' ':''}{t(v.label)}</small><strong>{answer(v,a[v.id],cn)}</strong></button>)}</div>
 {error&&<p role="alert">{error}</p>}<button className="primary wide" disabled={busy} onClick={submit}>{busy?'…':t('Gửi phiếu khảo sát|提交问卷')}</button></section>}</main>
}
export default function Page(){
 const [cn,setCN]=useState(false),[menu,setMenu]=useState(false),[method,setMethod]=useState(false),[page,setPage]=useState('home'),[info,setInfo]=useState({stage:'pilot'}),[failed,setFailed]=useState(false)
 const t=s=>T(s,cn)
 const sync=()=>{setFailed(false);api().then(x=>{const edits=x.changes||[],rev=x.admin&&location.hash==='#lab'&&new URLSearchParams(location.search).get('rev')
 const i=[revision(0),...edits.map(e=>revision(e.seq))].indexOf(rev)
 useRevision(i<0?edits:edits.slice(0,i))
 const lastGroup=sessionStorage.getItem('questionTab');sessionStorage.removeItem('questionTab')
 setInfo({...x,changes:edits,lastGroup})}).catch(()=>setFailed(true))}
 useEffect(()=>{setCN(!!read('cn'));sync()
 const route=()=>{const v=location.hash.slice(1);if(v!=='lab'&&new URLSearchParams(location.search).has('rev')){location.replace('/'+location.hash);return}setPage(['student','enterprise','lab'].includes(v)?v:'home');setMenu(false);setMethod(false);window.scrollTo(0,0)}
 const key=e=>{if(e.key==='Escape'){setMenu(false);setMethod(false)}}
 route();window.addEventListener('hashchange',route);window.addEventListener('keydown',key)
 return()=>{window.removeEventListener('hashchange',route);window.removeEventListener('keydown',key)}},[])
 useEffect(()=>{document.documentElement.lang=cn?'zh-Hans':'vi'},[cn])
 const open=k=>{location.hash=k},home=()=>open('home')
 const nav=['home','lab'].includes(page)
 return <><header><div className="bar">
 <button className="brand" onClick={home}><span><BookOpenCheck size={24} strokeWidth={1.9}/></span>Hanyu Lab</button>
 {nav&&<nav><button onClick={home} className={page==='home'?'current':''}>{t('Khảo sát|调查问卷')}</button><button onClick={()=>setMethod(true)}>{t('Phương pháp|研究方法')}</button>
 <button className={page==='lab'?'current':''} onClick={()=>open('lab')}><ChartNoAxesCombined size={18}/>{t('Trung tâm nghiên cứu|研究中心')}</button></nav>}
 <div className="lang"><button className="outline" aria-expanded={menu} onClick={()=>setMenu(!menu)}><Globe size={17}/>{cn?'中文':'Tiếng Việt'}<ChevronDown size={15}/></button>{menu&&<div className="popup">{['Tiếng Việt','简体中文'].map((v,i)=><button key={i} onClick={()=>{write('cn',!!i);setCN(!!i);setMenu(false)}}>{v}{!!i===cn&&<Check size={16}/>}</button>)}</div>}</div>
 </div></header>
 {failed&&<div className="notice">{t('Chưa kết nối được máy chủ.|暂时无法连接服务器。')}<button className="flat" onClick={sync}>{t('Kết nối lại|重试')}</button></div>}
 {page==='home'?<Home {...{t,open,info}}/>: !info.version?<div className="wrap center">{failed?<button className="outline" onClick={home}>{t('Về trang chủ|返回首页')}</button>:t('Đang tải…|加载中…')}</div>:page==='lab'?<Research {...{t,cn,info,api,home}} update={setInfo}/>:info.stage==='closed'?<Message heading={t(stages.closed)} text={t('Đợt khảo sát chưa mở.|当前暂停接收问卷。')}><button className="outline" onClick={home}>{t('Trang chủ|首页')}</button></Message>:<Survey key={page+info.stage} k={page} {...{t,cn,info,home}} method={()=>setMethod(true)}/>}
 {method&&<Method t={t} close={()=>setMethod(false)}/>}</>
}
