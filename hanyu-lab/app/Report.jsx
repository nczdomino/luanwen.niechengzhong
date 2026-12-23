"use client"
import {useState,useEffect,useRef} from 'react'
import {T,title,forms,tasks,stages,jobs,topics,version} from './study'
import {mean,val,pct,dist,alpha,compare,themes,cross,grid,header} from './stats'
import {loadLib} from './output'
export function Table({name,cols,rows,source}){
 return <section className="dataTable">{name&&<h3>{name}</h3>}<div className="tableScroll"><table><thead><tr>{cols.map((c,i)=><th key={i}>{c}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c??'—'}</td>)}</tr>)}</tbody></table>{!rows.length&&<div className="blank">暂无符合条件的记录</div>}</div>{source&&<small>{source}</small>}</section>
}
const colors=['#048061','#3668be','#cd8036','#8557b2','#0098ae','#bd536d','#658963','#735636','#587689','#788941','#3b388c','#bb5839','#476959']
function Chart({type='bar',name,labels,series,source,n,unit='份',five=false}){
 const canvas=useRef(null),[fail,set]=useState(false),horizontal=type==='horizontal',round=['pie','doughnut'].includes(type),radar=type==='radar',stack=type==='stack'
 const spec=JSON.stringify([labels,series,type])
 useEffect(()=>{
 if(!labels.length)return
 let live=true,chart
 loadLib('chart').then(()=>{
 if(!live||!canvas.current)return
 const axis={beginAtZero:true,...(five?{max:5}:{}),ticks:{precision:five?1:0},stacked:stack,grid:{color:'#e9efed'}}
 const cat={grid:{display:false},stacked:stack,ticks:{autoSkip:false,maxRotation:50,font:{size:12}}}
 chart=new window.Chart(canvas.current,{type:horizontal||stack?'bar':type,data:{labels,datasets:series.map(([label,data],i)=>({data,label,backgroundColor:round?colors:radar?colors[i]+'1c':colors[i],borderColor:round?'#fff':colors[i],borderWidth:radar||round||type==='line'?2:0,borderRadius:round?0:4,maxBarThickness:36,pointRadius:4}))},
 options:{animation:false,maintainAspectRatio:false,responsive:true,devicePixelRatio:2,indexAxis:horizontal?'y':'x',layout:{padding:14},plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:13,padding:13}},tooltip:{enabled:true}},
 scales:round?{}:radar?{r:{min:0,max:5,ticks:{stepSize:1}}}:horizontal?{x:axis,y:cat}:{x:cat,y:axis}},
 plugins:[{id:'valueLabels',afterDatasetsDraw(c){if(radar||stack||round||labels.length>12||series.length>1)return;const ctx=c.ctx;ctx.save();ctx.font='12px sans-serif';ctx.textAlign='center';ctx.fillStyle='#20433c';c.getDatasetMeta(0).data.forEach((bar,i)=>{let v=series[0][1][i];if(v!=null)ctx.fillText(Number.isInteger(v)?v:val(v),horizontal?Math.min(c.width-18,bar.x+18):bar.x,horizontal?bar.y+4:bar.y-6)});ctx.restore()}}]})
 }).catch(()=>set(true))
 return()=>{live=false;chart?.destroy()}
 },[spec])
 if(!labels.length)return null
 return <figure><h3>{name}</h3><div className="plot" style={{height:horizontal?Math.max(265,labels.length*(series.length>1?48:30)+70):310}}><canvas ref={canvas} role="img" aria-label={name}/></div>
 <small>数据来源为{source} · {n} · 单位为{unit}</small>
 <details open={fail||undefined}><summary>{fail?'图表未加载，请查看数据表':'查看图表数据'}</summary><Table cols={['类别',...series.map(s=>s[0])]} rows={labels.map((l,i)=>[l,...series.map(s=>s[1][i]==null?'—':Number(s[1][i].toFixed(2)))])}/></details></figure>
}
export function Quality({S,E}){
 const rows=[]
 for(const [label,data,prefix] of [['学生自评',S,''],['岗位要求',E,''],['重要性',E,'I']]){
 for(const [k,topic] of Object.entries(topics)){
 let ids=tasks.filter(t=>t[0][0]===k).map(t=>prefix+t[0])
 let [n,a]=alpha(data,ids);rows.push([label,T(topic),ids.length,n,val(a)])
 }}
 return <><Table name="表4-8 各维度内部一致性检查" cols={['量表','任务类别','题数','完整样本 n','Cronbach’s α']} rows={rows}/>
 <p>按维度仅使用完整记录。少于两份或总分无变异时不计算。不同任务未必反映同一潜在特质，系数仅供探索，不能单独证实量表效度。</p>
 <Table name="表4-9 各任务缺失及适用性统计" cols={['任务','学生无法判断','企业无法判断','岗位不涉及','重要性跳过','重要性无法判断']} rows={tasks.map(([id,name])=>[name,S.filter(r=>r.a[id]===5).length,E.filter(r=>r.a[id]===6).length,E.filter(r=>r.a[id]===5).length,E.filter(r=>r.a['I'+id]==null).length,E.filter(r=>r.a['I'+id]===5).length])}/></>
}
export default function Report({S,E,I,stage,job,tab,change,config}){
 const stats=compare(S,E),rank=stats.filter(r=>r.gap!==null).sort((a,b)=>b.gap-a.gap),rows=stats.filter(r=>r.i||r.s),paired=stats.filter(r=>r.i&&r.s)
 const counts='学生 n='+S.length+'，企业答卷 n='+E.length,source='学生及企业有效问卷',hsk=dist('student',S,'hsk'),imp=rows.filter(r=>r.i).sort((x,y)=>y.im-x.im)
 const data=(key,items=rows)=>items.map(r=>r[key])
 const freq=(k,id)=>dist(k,k==='student'?S:E,id)
 const ent=(id)=>freq('enterprise',id)
 const fc=(k,ids)=>ids.flatMap(id=>freq(k,id).map(d=>[T(forms[k].find(q=>q.id===id).label),d.name,d.n,d.total,d.rate]))
 const dates=[...new Set([...S,...E].map(r=>r.created.slice(0,10)))].sort()
 const roleRows=jobs.flatMap((j,i)=>{
 const group=E.filter(r=>r.a.job===i)
 if(!group.length)return []
 const all=compare([],group)
 return [[T(j),group.length,...Object.keys(topics).map(p=>val(mean(all.filter(x=>x.id.startsWith(p)&&x.e).map(x=>x.em)))),all.filter(r=>r.i).sort((a,b)=>b.im-a.im).slice(0,3).map(r=>r.name).join('、')||'—']]
 })
 const radar=Object.entries(topics).map(([k,l])=>[T(l),...['sm','em'].map(selector=>mean(rank.filter(x=>x.id.startsWith(k)).map(x=>x[selector])))]).filter(x=>x[1]!=null)
 const role=ent('job'),diff=ent('difficult').sort((a,b)=>b.n-a.n)
 const categories=Object.keys(forms).map(k=>freq(k,'salary'))
 const sal=[...new Set(categories.flat().map(d=>d.i))].sort((a,b)=>a-b)
 const advice=rank.filter(x=>x.gap>0&&x.im>=4&&Math.min(x.s,x.e,x.i)>=5).slice(0,3)
 const tags=themes(I)
 const measures=forms[config[0]].filter(q=>q.o.length&&!q.type&&!q.reject&&!q.scale)
 return <div className="report" lang="zh-Hans">
 <div className="sheet"><h2>{title}</h2><p>{T(stages[stage])} · {T(jobs[job]||'全部岗位')} · v{version} · {counts} · 访谈 n={I.length}</p>
 <p>统计单位为有效答卷或访谈记录。同一企业可能有多份答卷。学生按首选岗位分组，企业按实际评价岗位分组。便利抽样结果仅描述本样本。</p>
 {stage==='pilot'&&<p className="caution">本页为预测试统计，仅用于优化问卷，勿作为正式研究结论。</p>}
 {!S.length&&!E.length&&<div className="blank">尚无有效问卷。收到答卷后生成统计图表。</div>}
 {S.length>0&&<Table name="表4-1 受访学生基本信息统计表" cols={['指标','类别','人数','作答人数','占比']} rows={fc('student',['age','gender','major','year','location','intern','readiness'])} source="来源为学生问卷，按各题非空回答计算。"/>}
 {E.length>0&&<Table name="表4-2 企业中文岗位招聘需求统计表" cols={['指标','类别','频数','作答数','占比']} rows={fc('enterprise',['industry','job','recruit','vacancies','edu','experience','hsk','criteria','difficult'])} source="来源为企业问卷，多选题百分比之和可能超过100%。"/>}</div>
 {E.length>0&&<div className="sheet"><Table name="表4-2（续）各项任务在受访岗位中的覆盖情况" cols={['任务','适用答卷','不涉及','无法判断','适用比例']} rows={stats.filter(x=>x.e+x.na).sort((a,b)=>b.e/(b.e+b.na)-a.e/(a.e+a.na)).map(x=>[x.name,x.e,x.na,E.length-x.e-x.na,pct(x.e,x.e+x.na)])} source="来源为企业问卷。适用比例按明确给出入职要求的份数占可判断答卷数的比例计算，分母包含不涉及该任务的答卷。"/></div>}
 <div className="figures">
 <Chart name="图4-1 受访学生HSK等级分布" type="doughnut" labels={hsk.map(x=>x.name)} series={[['学生',hsk.map(x=>x.n)]]} source="学生问卷" n={'n='+S.length}/>
 <Chart name="图4-2 企业受访岗位分布" type="pie" labels={role.map(x=>x.name)} series={[['企业答卷',role.map(x=>x.n)]]} source="企业问卷" n={'n='+E.length}/>
 </div>
 <Chart name="图4-3 企业对岗位任务的重要性评价" type="horizontal" five labels={imp.map(r=>r.name+' (n='+r.i+')')} series={[['重要性均值',data('im',imp)]]} source="企业问卷" n={'n='+E.length+'，各项有效数见图'} unit="分"/>
 <Chart name="图4-4 岗位重要性与学生自评对照" type="horizontal" five labels={data('name',paired)} series={[['学生能力自评',data('sm',paired)],['企业重要性评价',data('im',paired)]]} source={source} n={counts+'，逐项样本量见表4-3'} unit="分，两个量表含义不同"/>
 <Chart name="图4-5 岗位要求与学生自评差值排序" type="horizontal" labels={data('name',rank)} series={[['要求均值减自评均值',data('gap',rank)]]} source={source} n={counts+'，逐项样本量见表4-3'} unit="分"/>
 {rows.length>0&&<div className="sheet"><Table name="表4-3 企业任务要求、重要性与学生自评对照" cols={header} rows={grid([...rank,...stats.filter(x=>x.gap==null)])} source="来源为两组问卷。各题只对1至5分有效回答求均值。不涉及、无法判断和跳题均不计入均值。"/>
 <p>差值为入职满一个月时企业要求的独立完成水平减去学生当前自评水平。重要性单独报告。差值仅用于描述两个样本的相对位置，不能据此认定个人能力不足。</p>
 {rank.length>0&&<p>表4-3中，差值最大的任务为“{rank[0].name}”，企业要求均值为{val(rank[0].em)}分（n={rank[0].e}），学生自评均值为{val(rank[0].sm)}分（n={rank[0].s}），差值为{val(rank[0].gap)}分。</p>}
 </div>}
 {roleRows.length>0&&<div className="sheet"><Table name="表4-4 不同岗位的入职任务要求对照" cols={['岗位','答卷数',...Object.values(topics).map(v=>T(v)),'重要性均值较高的任务（最多三项）']} rows={roleRows} source="按企业岗位分组，对各维度有评分的任务均值等权平均。缺少评分时显示破折号。"/></div>}
 <div className="figures">{radar.length>=3&&<Chart name="图4-6 共同任务的分维度水平" type="radar" labels={radar.map(x=>x[0])} series={[['学生自评',radar.map(x=>x[1])],['岗位要求',radar.map(x=>x[2])]]} n={counts} source={source} unit="分，匹配任务等权平均"/>}
 <Chart name="图4-7 招聘困难的选择频数" type="horizontal" labels={diff.map(d=>d.name)} series={[['选择次数',diff.map(d=>d.n)]]} source="企业招聘困难多选题" n={'n='+diff[0]?.total} unit="次"/>
 <Chart name="图4-8 受访学生就业准备程度" labels={freq('student','readiness').map(d=>d.name)} series={[['学生人数',freq('student','readiness').map(d=>d.n)]]} source="学生问卷" n={'n='+S.length} unit="人"/>
 <Chart name="图4-9 期望与招聘月起薪区间分布" type="stack" labels={sal.map(i=>T(forms.student.find(q=>q.id==='salary').o[i]))} series={categories.map((d,i)=>[i?'企业起薪':'学生期望',sal.map(j=>d.find(x=>x.i===j)?.n||0)])} source={source+'（税前越南盾）'} n={'学生 n='+(categories[0][0]?.total||0)+'，企业 n='+(categories[1][0]?.total||0)}/>
 </div>
 <Chart name="图4-10 有效问卷回收时间分布" type="line" labels={dates} series={[S,E].map((d,i)=>[i?'企业':'学生',dates.map(j=>d.filter(r=>r.created.startsWith(j)).length)])} source={source} n={counts} unit="份，按UTC日期"/>
 <div className="sheet"><h3>分组与交叉分析</h3><div className="flex noPrint"><select aria-label="调查对象" value={config[0]} onChange={e=>change(e.target.value==='student'?['student','intern','readiness']:['enterprise','job','experience'])}><option value="student">学生</option><option value="enterprise">企业</option></select>{[1,2].map(ix=><select key={ix} aria-label={ix===1?'行变量':'列变量'} value={config[ix]} onChange={e=>change(config.map((x,i)=>ix===i?e.target.value:x))}>{measures.map(q=><option key={q.id} value={q.id} disabled={config[3-ix]===q.id}>{T(q.label)}</option>)}</select>)}</div>
 <Table name={'表4-5 '+T(config[0]==='student'?'学生':'企业')+'问卷交叉频数表'} cols={tab.header} rows={tab.body} source={'列变量为'+tab.question+'，仅纳入两题均作答的记录，单位为份。'}/>
 <Table name="表4-6 高校培训内容选择情况" cols={['来源','内容','频数','答卷数','占比']} rows={['student','enterprise'].flatMap(k=>freq(k,'training').sort((a,b)=>b.n-a.n).map(d=>[k==='student'?'学生':'企业',d.name,d.n,d.total,d.rate]))} source="每人最多选择三项。"/>
 <h3>培养建议与访谈对照</h3><p>探索性筛选条件为企业重要性均值至少4分、任务差值为正，且三项评分各至少有5份有效回答。该条件用于排序，不是显著性检验。</p>
 {stage==='main'&&advice.length?advice.map(x=><p key={x.id}>可优先安排“{x.name}”的任务练习。表4-3中，该任务的重要性均值为{val(x.im)}分，差值为{val(x.gap)}分。建议结合岗位场景进一步核实。</p>):<p>当前阶段或数据尚不足以形成正式培养建议。</p>}
 <Table name="表4-7 访谈主题与问卷任务对照" cols={['人工标注主题','访谈数','记录编号前缀','对应问卷任务','重要性均值','任务差值']} rows={tags.map(z=>{let m=stats.find(x=>x.name===z.tag);return [z.tag,z.ids.length,z.ids.map(u=>u.slice(0,8)).join('、'),m?.id,val(m?.im),val(m?.gap)]})} source="每次访谈的同名主题只计一次。仅按相同标签对照，来源独立性及内容一致性需进一步核实。"/>
 </div>
 </div>
}
