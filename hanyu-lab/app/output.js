const cache={}
export function loadLib(name){
 if(!cache[name])cache[name]=new Promise((ok,bad)=>{
 const el=document.createElement('script')
 el.src='/lib/'+name+'.js'
 el.onload=ok;el.onerror=()=>{delete cache[name];bad(new Error('load'))}
 document.head.append(el)
 })
 return cache[name]
}
function download(data,type,name){
 const url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a')
 a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),30000)
}
const safe=x=>{const s=String(x??'');return '"'+(/^\s*[=+@-]/.test(s)&&isNaN(Number(s))?"'":'')+s.replaceAll('"','""')+'"'}
export function makeBook(Excel,sheets){
 const wb=new Excel.Workbook()
 for(const [label,rows] of Object.entries(sheets)){
 const sheet=wb.addWorksheet(label,{views:[{state:'frozen',ySplit:1}]})
 sheet.addRows(rows)
 sheet.columns.forEach((col,i)=>{col.width=Math.max(13,Math.min(56,Math.max(...rows.slice(0,50).map(r=>[...String(r[i]??'')].reduce((n,c)=>n+(c.charCodeAt(0)>255?2:1),0)))+4))
 col.alignment={wrapText:true,vertical:'middle'}})
 sheet.getRow(1).eachCell(c=>{c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF00674A'}};c.font={color:{argb:'FFFFFFFF'},bold:true}})
 sheet.getRow(1).height=31
 }
 return wb.xlsx.writeBuffer()
}
export async function exportData(fmt,sheets,key,data){
 const name='岗位技能调查_'+data.stage+'_'+new Date().toISOString().slice(0,10)
 if(fmt==='json')return download(JSON.stringify({...data,tables:sheets},null,2),'application/json',name+'.json')
 if(fmt==='csv') return download('\uFEFF'+sheets[key].map(r=>r.map(safe).join(',')).join('\r\n'),'text/csv;charset=utf-8',name+'_'+key+'.csv')
 await loadLib('excel')
 download(await makeBook(window.ExcelJS,sheets),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',name+'.xlsx')
}
