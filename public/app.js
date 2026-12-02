'use strict';
const $ = (q) => document.querySelector(q);
const offerings = {
  strategy: { kicker: 'Strategy & growth', title: 'See the next move clearly.', description: 'Put a sharper point on where to play and how to win. We help leaders set priorities and give teams a plan they can execute.', items: ['Market and opportunity assessments','Go-to-market plans','Investment and prioritization frameworks'] },
  operations: { kicker: 'Operating models', title: 'Build a better operating rhythm.', description: 'Give people clear ownership and practical ways of working, from a single team to a network of sites.', items: ['Roles, workflows and decision rights','Performance routines and operating reviews','Pilot rollout and enablement'] },
  digital: { kicker: 'Digital transformation', title: 'Make technology earn its place.', description: 'Find the bottleneck first. Then choose tools and workflows that remove real friction for customers and teams.', items: ['Current-state workflow mapping','Tool selection and delivery roadmaps','Adoption and change measurement'] }
};
const tabs = Array.from(document.querySelectorAll('[data-service]'));
let activeService = 'strategy';
function selectService(tab, focus) {
  activeService = tab.dataset.service;
  const service = offerings[activeService];
  for (const item of tabs) { const selected = item === tab; item.setAttribute('aria-selected', String(selected)); item.tabIndex = selected ? 0 : -1; }
  $('#service-panel').setAttribute('aria-labelledby', tab.id);
  $('#service-kicker').textContent = service.kicker.toUpperCase();
  $('#service-title').textContent = service.title;
  $('#service-description').textContent = service.description;
  $('#service-list').replaceChildren(...service.items.map((item) => Object.assign(document.createElement('li'), {textContent:item})));
  if (focus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectService(tab, false));
  tab.addEventListener('keydown', (event) => {
    const next = {ArrowRight:(index+1)%tabs.length, ArrowLeft:(index+tabs.length-1)%tabs.length, Home:0, End:tabs.length-1}[event.key];
    if (next === undefined) return;
    event.preventDefault(); selectService(tabs[next], true);
  });
});
const brief = $('#brief');
$('#service-contact').addEventListener('click', () => { brief.elements.focus.value = offerings[activeService].kicker; updatePreview(); });
const caseStudies = {
  manufacturing: ['One operating rhythm for a multi-site business.', 'A fictional manufacturer managed production at three sites, each with a different way of escalating issues and reporting performance.', 'Map the differences, pilot a single daily review at one site, then give all three teams the same handoff checklist.', 'Compare escalation response times and missed handoffs before and after the pilot.'],
  saas: ['A sharper go-to-market plan for a new region.', 'A fictional software team had a broad prospect list, but no clear criteria for choosing a market or defining a qualified opportunity.', 'Interview prospects, select one segment, and build a six-week pilot with a defined buyer and outreach message.', 'Compare qualified conversations and next-step conversion across the pilot channels.'],
  retail: ['A returns flow people can finish in one visit.', 'A fictional retailer ran different returns checks at its online desk and physical locations.', 'Observe the most common return paths, agree one policy and pilot the same checklist in two stores.', 'Compare first-visit completion and time at the desk before and after the pilot.'],
  logistics: ['A shared queue for dispatch exceptions.', 'A fictional logistics operator handled delays across texts, spreadsheets and an inbox with no clear owner.', 'Put all exception types in one queue, define who owns each one and make the existing escalation steps explicit.', 'Compare exceptions left open overnight and handoffs without an owner.']
};
const dialog = $('#case-dialog');
let activeCase = '';
const caseFilters=$('#case-filters');
function filterCases(){
  const section=$('#case-sector').value, words=$('#case-query').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let count=0;
  document.querySelectorAll('[data-sector]').forEach(article=>{
    const sector=article.dataset.sector, haystack=(article.textContent+' '+caseStudies[sector].join(' ')).toLowerCase();
    const visible=(!section||section===sector)&&words.every(word=>haystack.includes(word));
    article.hidden=!visible;if(visible)count++;
  });
  $('#case-results').textContent=`${count} ${count===1?'scenario':'scenarios'}`;
  $('#case-empty').hidden=count>0;
}
caseFilters.addEventListener('input',filterCases);
caseFilters.addEventListener('reset',()=>setTimeout(filterCases,0));
caseFilters.addEventListener('submit',event=>{event.preventDefault();filterCases();});
filterCases();

document.querySelectorAll('[data-case]').forEach((button) => button.addEventListener('click', () => {
  activeCase=button.dataset.case;
  $('#case-brief').textContent='Start with this sample brief';$('#case-action-status').textContent='';
  const [title, ...parts] = caseStudies[activeCase];
  $('#case-title').textContent = title;
  $('#case-content').replaceChildren(...parts.flatMap((part, i) => [
    Object.assign(document.createElement('h3'), {textContent:['The situation','The approach','How to measure it'][i]}),
    Object.assign(document.createElement('p'), {textContent:part})
  ]));
  dialog.showModal();
}));
const nav = $('#nav');
const toggle = $('.menutoggle');
function setMenu(open) { nav.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); }
toggle.addEventListener('click', () => {
  const open=toggle.getAttribute('aria-expanded')!=='true';
  setMenu(open);if(open)nav.querySelector('a')?.focus({preventScroll:true});
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',event=>{
  const wasOpen=nav.classList.contains('open');setMenu(false);
  if(!wasOpen)return;
  const href=a.getAttribute('href'),section=$(href),heading=section?.querySelector('h2');
  if(!heading)return;
  event.preventDefault();
  if(location.hash!==href)history.pushState(null,'',href);
  heading.tabIndex=-1;heading.focus({preventScroll:true});section.scrollIntoView();
}));
document.addEventListener('click',event=>{if(nav.classList.contains('open')&&!nav.contains(event.target)&&!toggle.contains(event.target))setMenu(false);});
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); } });
$('#fill-sample').addEventListener('click', () => {
  brief.elements.project.value = 'Regional launch';
  brief.elements.focus.value = 'Strategy & growth';
  brief.elements.horizon.value = '90 days';
  brief.elements.outcome.value = 'Agree on one target segment and decide which channels to pilot in the first six weeks.';
  $('#brief-preview').open = true;
  updatePreview();
  $('#brief-status').textContent = 'Sample information filled in. Edit any field or download the brief.';
});
let attachedPlan=null;
const validFocus = new Set(Object.values(offerings).map(item=>item.kicker));
const validHorizons = new Set(['30 days','90 days','More than 90 days']);
function readBrief() {
  const data = new FormData(brief);
  const text = (key, limit) => String(data.get(key) ?? '').trim().slice(0, limit);
  const focus = text('focus', 60), horizon = text('horizon', 30);
  return { project:text('project', 90), focus:validFocus.has(focus)?focus:'', horizon:validHorizons.has(horizon)?horizon:'', outcome:text('outcome', 700), plan:attachedPlan };
}
function formatBrief({project,focus,horizon,outcome,plan}) {
  const lines=['NORTHLINE / DEMO PROJECT BRIEF','', 'Project: '+(project||'Not specified'), 'Focus: '+(focus||'Not selected'), 'Planning horizon: '+(horizon||'Not selected'), '', 'Desired outcome:', outcome||'Not specified'];
  if(plan)lines.push('', 'Illustrative engagement:', plan.summary, 'Preparation: '+plan.preparation, 'Deliverables: '+(plan.outputs.join(', ')||'None selected'), 'Milestones:', ...plan.milestones.map(item=>item.range+' · '+item.label));
  lines.push('', 'Generated locally. Nothing was submitted.', '');
  return lines.join(String.fromCharCode(10));
}
function updatePreview() { $('#brief-text').textContent = formatBrief(readBrief()); }
brief.addEventListener('input', () => { updatePreview(); $('#brief-status').textContent = ''; });
updatePreview();
brief.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = readBrief();
  if (!value.project || !value.focus || !value.outcome || !value.horizon) { $('#brief-status').textContent = 'Enter a project name, focus area, desired outcome, and planning horizon.'; return; }
  const file = new Blob([formatBrief(value)], {type:'text/plain;charset=utf-8'});
  const url = URL.createObjectURL(file);
  const link = Object.assign(document.createElement('a'), {href:url, download:'northline-project-brief.txt'});
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  $('#brief-status').textContent = 'Your brief is ready. Check your downloads. Nothing was submitted.';
});
