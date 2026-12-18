'use strict';
const $=id=>document.getElementById(id);
const states=[['unreviewed','Not reviewed'],['gap','Gap identified'],['progress','In progress'],['reviewed','Evidence reviewed'],['na','Not applicable — justify']];
function el(tag,txt){const x=document.createElement(tag);if(txt)x.textContent=txt;return x;}
for(const [id,title,ref,description] of CRA.controls){const row=el('div');row.className='item';const intro=el('div');intro.append(el('h3',title),el('small',ref),el('p',description));const status=el('div'),lab=el('label','Status');lab.htmlFor='status-'+id;const select=el('select');select.id=lab.htmlFor;for(const [v,t] of states){const opt=el('option',t);opt.value=v;select.append(opt)}status.append(lab,select);const evidence=el('div'),label=el('label','Owner / evidence / action');label.htmlFor='note-'+id;const note=el('textarea');note.id=label.htmlFor;note.placeholder='Evidence reference or next action';evidence.append(label,note);row.append(intro,status,evidence);$('checklist').append(row);select.addEventListener('change',update);}
function data(){return CRA.controls.map(([id,title,ref])=>({id,title,reference:ref,status:$('status-'+id).value,evidence:$('note-'+id).value}));}
function update(){const all=data(),reviewed=all.filter(x=>x.status==='reviewed').length,na=all.filter(x=>x.status==='na').length;$('progress').value=reviewed/all.length*100;$('progressText').textContent=`${reviewed} of ${all.length} selected items marked evidence reviewed · ${na} marked not applicable. This is a workflow count, not a compliance score.`;}
function showScope(){$('scope').textContent=CRA.scope(...['role','market','connected','excluded'].map(x=>$(x).value));}
for(const id of ['role','market','connected','excluded'])$(id).addEventListener('change',showScope);
$('export').onclick=()=>{const all=data();if(all.some(x=>x.status==='na'&&!x.evidence.trim())){alert('Add a justification for each not-applicable item before exporting.');return;}const report={schemaVersion:1,generatedAt:new Date().toISOString(),product:$('product').value,scopeAnswers:Object.fromEntries(['role','market','connected','excluded'].map(x=>[x,$(x).value])),scopeNote:$('scope').textContent,disclaimer:'Selected planning checklist only, not certification or legal advice.',items:all};const blob=new Blob([JSON.stringify(report,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download='cra-evidence-plan.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
$('print').onclick=()=>window.print();$('reset').onclick=()=>{if(!confirm('Clear checklist answers and evidence?'))return;for(const [id] of CRA.controls){$('status-'+id).value='unreviewed';$('note-'+id).value='';}$('product').value='';update();};
$('event').onchange=()=>{$('anchorLabel').textContent=$('event').value==='incident'?'Actual 72-hour notification submission (UTC, optional)':'Corrective or mitigating measure available (UTC, optional)';$('anchor').value='';$('dates').textContent='Enter the awareness time and calculate again.';};
$('calculate').onclick=()=>{try{const d=CRA.deadlines($('event').value,$('aware').value,$('anchor').value);$('dates').textContent=`Early warning: ${d.earlyWarning}\nMain notification: ${d.notification}\nFinal report: ${d.finalReport||'Enter the relevant anchor time to calculate.'}\nAll times UTC. Verify the dates and notify without undue delay.`;}catch(e){$('dates').textContent=e.message;}};update();showScope();

for (const id of ['aware', 'anchor']) {
  $(id).addEventListener('input', () => {
    $('dates').textContent = 'Time changed. Calculate planning dates again.';
  });
}
