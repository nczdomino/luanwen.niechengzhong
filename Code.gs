// Google Apps Script: deploy as Web app, execute as owner. Keep the sheet private.
// First run setupResearch() in the editor, authorize, then read ADMIN_KEY in script properties.
function setupResearch() {
  const p = PropertiesService.getScriptProperties();
  if (p.getProperty('SHEET_ID')) throw new Error('Already configured; existing data preserved.');
  const ss = SpreadsheetApp.create('Private research responses — 聂诚忠');
  const sh = ss.getSheets()[0]; sh.setName('Responses');
  sh.appendRow(['id','group','submitted_at','version','answers_json']);
  p.setProperties({SHEET_ID:ss.getId(),ADMIN_KEY:Utilities.getUuid()+Utilities.getUuid()});
  console.log('Created private response sheet: '+ss.getUrl()+'. Find ADMIN_KEY in Project Settings → Script properties.');
}
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index').setTitle('Khảo sát nghề nghiệp | 中文岗位调查').addMetaTag('viewport','width=device-width,initial-scale=1');
}
function sheet_() {
  const id=PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  if (!id) throw new Error('Study storage not configured.');
  return SpreadsheetApp.openById(id).getSheetByName('Responses');
}
function validate_(r) {
  if (!r || r.version !== '1.0' || !['student','employee'].includes(r.group) || typeof r.id !== 'string' || !/^[\w-]{8,100}$/.test(r.id) || !r.answers || typeof r.answers !== 'object') throw new Error('Invalid response.');
  const a=r.answers, student=r.group==='student';
  const single={consent:2,adult:2};
  const multi={};
  if(student){Object.assign(single,{A2:2,A3:4,A4:3,A5:4,A6:6,A7:2,A8:4,A9:3,A10:3,F4:3});Object.assign(multi,{F1:7,F2:5,F5:5});}
  else{Object.assign(single,{W1:2,W2:2,W3:7,W4:5,W5:4,W6:4,W7:6,W10:6,W11:4});Object.assign(multi,{W8:5,W9:5});}
  const expected=['consent','adult'];
  for (const id in single){const allowed=Array.from({length:single[id]},(_,i)=>String(i)); if(!allowed.includes(a[id]))throw new Error('Invalid option.');expected.push(id);}
  if(a.consent!=='0'||a.adult!=='0'||(student?(a.A2!=='0'||a.A3==='3'||a.A4==='2'):(a.W1!=='0'||a.W2!=='0')))throw new Error('Not eligible.');
  for (const id in multi){const vals=a[id],allowed=Array.from({length:multi[id]},(_,i)=>String(i));if(!Array.isArray(vals)||!vals.length||new Set(vals).size!==vals.length||!vals.every(v=>allowed.includes(v)))throw new Error('Invalid multiple choice.');expected.push(id);}
  for(const [prefix,n] of [['B',6],['C',6],['D',5],['E',6]])for(let i=1;i<=n;i++){const id=prefix+i;if(!['1','2','3','4','5','NA'].includes(a[id]))throw new Error('Invalid rating.');expected.push(id);}
  if(student){if(!['1','2','3','4','5'].includes(a.F3))throw new Error('Invalid readiness.');expected.push('F3');}
  const text=student?'F6':'W12';if(typeof a[text]!=='string'||a[text].length>1500)throw new Error('Invalid comment.');expected.push(text);
  const result={};[...new Set(expected)].forEach(id=>result[id]=a[id]);return result;
}
function submitResponse(r) {
  const a=validate_(r);const sh=sheet_();const lock=LockService.getScriptLock();lock.waitLock(15000);
  try{
    if(sh.getLastRow()>1 && sh.getRange(2,1,sh.getLastRow()-1,1).createTextFinder(r.id).matchEntireCell(true).findNext())return {ok:true,duplicate:true};
    sh.appendRow([r.id,r.group,new Date().toISOString(),r.version,JSON.stringify(a)]);
    return {ok:true};
  }finally{lock.releaseLock();}
}
function getResponses(key) {
  const p=PropertiesService.getScriptProperties();const correct=p.getProperty('ADMIN_KEY');
  if(typeof key!=='string'||!correct||key!==correct)throw new Error('Access denied.');
  const sh=sheet_();if(sh.getLastRow()<2)return [];
  return sh.getRange(2,1,sh.getLastRow()-1,5).getValues().map(row=>({id:String(row[0]),group:String(row[1]),at:new Date(row[2]).toISOString(),version:String(row[3]),answers:JSON.parse(row[4])}));
}
