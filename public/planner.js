'use strict';
(() => {
  const form=$('#scope-form'), scopeStatus=$('#scope-status'), briefStatus=$('#brief-status'), draftKey='northline:brief:v2';
  const sectors={
    manufacturing:{label:'Manufacturing',focus:'Operating models',next:'Compare how each site manages performance and handoffs.'},
    saas:{label:'Software',focus:'Strategy & growth',next:'Choose a buyer segment and a decision metric before running the pilot.'},
    retail:{label:'Retail',focus:'Operating models',next:'Observe what changes between channels and agree one service standard.'},
    logistics:{label:'Logistics',focus:'Digital transformation',next:'Map exception volume and escalation ownership before choosing a tool.'}
  };
  const formats={
    diagnostic:{label:'Diagnostic',base:[2,3],outputs:['Baseline assessment','Decision memo','Prioritized opportunities']},
    pilot:{label:'Pilot',base:[4,6],outputs:['Pilot plan','Outcome scorecard','Operator playbook']},
    rollout:{label:'Rollout',base:[8,12],outputs:['Rollout plan','Training pack','Handover checklist']}
  };
  const sites={one:{label:'one team or site',stretch:0},two:{label:'two or three teams or sites',stretch:1},many:{label:'four or more teams or sites',stretch:3}};
  const readiness={owner:'Assign a decision owner',baseline:'Gather baseline data',team:'Identify a pilot team'};
  const has=(object,key)=>typeof key==='string'&&Object.hasOwn(object,key);
  const selected=(name)=>[...form.querySelectorAll(`input[name="${name}"]:checked`)].map(input=>input.value);
  const writeStatus=message=>{briefStatus.textContent=message;};
  let currentFormat='';
  function sourcePlan(){
    return {sector:form.elements.sector.value,format:form.elements.format.value,sites:form.elements.sites.value,ready:selected('ready'),deliverables:selected('deliverables')};
  }
  function enrich(plan){
    if(!plan||!has(sectors,plan.sector)||!has(formats,plan.format)||!has(sites,plan.sites))return null;
    const sector=sectors[plan.sector],format=formats[plan.format],site=sites[plan.sites];
    const ready=[...new Set(Array.isArray(plan.ready)?plan.ready.filter(key=>has(readiness,key)):[])];
    const deliverables=[...new Set(Array.isArray(plan.deliverables)?plan.deliverables.filter(item=>format.outputs.includes(item)):[])];
    const missing=Object.keys(readiness).filter(key=>!ready.includes(key));
    const extra=site.stretch+(missing.length>=2?1:0);
    const range=`${format.base[0]+extra}–${format.base[1]+extra} weeks`;
    return {sector:plan.sector,format:plan.format,sites:plan.sites,ready,deliverables,range,outputs:deliverables,
      summary:`${sector.label} · ${format.label} · ${site.label} · ${range} (illustrative)`,
      preparation:missing.length?missing.map(key=>readiness[key]).join('; ')+'.':'Core prerequisites are in place.',
      sectorAdvice:sector.next};
  }
  function renderScope() {
    const id=form.elements.format.value, choices=$('#scope-deliverables');
    if(currentFormat!==id){
      currentFormat=id;
      choices.replaceChildren(...formats[id].outputs.map(value=>{
        const label=document.createElement('label'),control=Object.assign(document.createElement('input'),{type:'checkbox',name:'deliverables',value,checked:true});
        label.append(control, ' '+value);return label;
      }));
    }
    const plan=enrich(sourcePlan());
    $('#scope-range').textContent=plan.range;
    $('#scope-advice').textContent=plan.sectorAdvice+' '+plan.preparation;
  }
  const attached=$('#attached-plan');
  function showPlan(plan){
    attachedPlan=plan;
    attached.hidden=!plan;
    attached.replaceChildren();
    if(plan) {
      const remove=Object.assign(document.createElement('button'),{className:'link-button',type:'button',textContent:'Remove plan'});
      remove.addEventListener('click',()=>{showPlan(null);updatePreview();brief.elements.project.focus({preventScroll:true});});
      attached.append(plan.summary, ' ', remove);
    }
    updatePreview();
  }
  form.addEventListener('input',()=>{renderScope();scopeStatus.textContent='';});
  form.addEventListener('submit',event=>event.preventDefault());
  $('#scope-apply').addEventListener('click',()=>{
    const plan=enrich(sourcePlan());
    if(!plan.outputs.length){scopeStatus.textContent='Select at least one deliverable to attach a plan.';return;}
    brief.elements.focus.value=sectors[plan.sector].focus;
    showPlan(plan);
    $('#brief-preview').open=true;
    writeStatus('Plan attached. Add the project name, outcome and horizon to complete the brief.');
    brief.elements.project.focus({preventScroll:true});
    $('#contact').scrollIntoView();
  });
  $('#case-plan').addEventListener('click',()=>{
    if(!has(sectors,activeCase))return;
    form.elements.sector.value=activeCase;
    renderScope();dialog.close();
    requestAnimationFrame(()=>{form.elements.sector.focus({preventScroll:true});$('#planner').scrollIntoView();});
  });
  $('#fill-sample').addEventListener('click',()=>showPlan(null));
  function exportPayload(){
    const value=readBrief();
    const plan=value.plan?Object.fromEntries(['sector','format','sites','ready','deliverables'].map(key=>[key,value.plan[key]])):null;
    return {schema:'northline-brief-v2',project:value.project,focus:value.focus,horizon:value.horizon,outcome:value.outcome,plan};
  }
  function parsePayload(json) {
    if(typeof json!=='string'||json.length>16000)return null;
    let value;
    try {value=JSON.parse(json);}catch{return null;}
    if(!value||value.schema!=='northline-brief-v2'||typeof value.project!=='string'||typeof value.outcome!=='string'||typeof value.focus!=='string'||typeof value.horizon!=='string')return null;
    if(value.focus&&!validFocus.has(value.focus)||value.horizon&&!validHorizons.has(value.horizon))return null;
    const plan=value.plan==null?null:enrich(value.plan);
    if(value.plan!=null&&!plan)return null;
    return {project:value.project.trim().slice(0,90),focus:value.focus,horizon:value.horizon,outcome:value.outcome.trim().slice(0,700),plan};
  }
  function restore(value) {
    for(const field of ['project','focus','horizon','outcome'])brief.elements[field].value=value[field];
    showPlan(value.plan);$('#brief-preview').open=true;
  }
  function complete(){
    const value=readBrief();
    if(!value.project||!value.focus||!value.horizon||!value.outcome){writeStatus('Enter a project name, focus area, desired outcome, and planning horizon first.');return false;}
    return true;
  }
  function download(value,type,name){
    const url=URL.createObjectURL(new Blob([value],{type}));
    const link=Object.assign(document.createElement('a'),{href:url,download:name});
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  $('#draft-save').addEventListener('click',()=>{
    if(!readBrief().project&&!readBrief().outcome&&!attachedPlan){writeStatus('Add sample brief details before saving a draft.');return;}
    try{localStorage.setItem(draftKey,JSON.stringify(exportPayload()));writeStatus('Draft saved in this browser. Nothing was sent.');}
    catch{writeStatus('This browser did not allow local draft storage. Export JSON to keep a copy.');}
  });
  $('#draft-load').addEventListener('click',()=>{
    try{const value=parsePayload(localStorage.getItem(draftKey));if(!value){writeStatus('No valid draft saved in this browser.');return;}restore(value);writeStatus('Draft restored.');}
    catch{writeStatus('This browser did not allow local draft storage.');}
  });
  $('#draft-clear').addEventListener('click',()=>{
    try{localStorage.removeItem(draftKey);writeStatus('Saved draft deleted. Current fields are unchanged.');}
    catch{writeStatus('This browser did not allow local draft storage.');}
  });
  $('#brief-json').addEventListener('click',()=>{
    if(!complete())return;
    download(JSON.stringify(exportPayload(),null,2)+String.fromCharCode(10),'application/json;charset=utf-8','northline-project-brief.json');
    writeStatus('JSON brief exported.');
  });
  $('#brief-import').addEventListener('change',async event=>{
    const input=event.currentTarget,file=input.files[0];
    if(!file)return;
    input.value='';
    if(file.size>16000){writeStatus('This file is too large for a Northline brief. Current fields are unchanged.');return;}
    try{const value=parsePayload(await file.text());if(!value){writeStatus('This is not a valid Northline brief. Current fields are unchanged.');return;}restore(value);writeStatus('JSON brief imported. Nothing was sent.');}
    catch{writeStatus('The file could not be read. Current fields are unchanged.');}
  });
  $('#brief-print').addEventListener('click',()=>{if(complete()){updatePreview();$('#brief-preview').open=true;window.print();}});
  $('#brief-copy').addEventListener('click',async ()=>{
    if(!complete())return;
    const text=formatBrief(readBrief()), fallback=$('#copy-fallback');
    fallback.replaceChildren();
    try{await navigator.clipboard.writeText(text);writeStatus('Brief copied.');}
    catch{
      const label=Object.assign(document.createElement('label'),{textContent:'Copy the selected brief text'});
      const field=Object.assign(document.createElement('textarea'),{value:text,readOnly:true});
      label.append(field);fallback.append(label);field.focus();field.select();
      writeStatus('Clipboard unavailable. Select and copy the brief below.');
    }
  });
  renderScope();
})();
