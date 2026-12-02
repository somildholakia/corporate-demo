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
// All organisations, constraints, and evaluation criteria below are fictional.
const caseStudies = {
  manufacturing:{sector:'manufacturing',goal:'pilot',title:'One operating rhythm for a multi-site business.',situation:'A fictional manufacturer managed production at three sites, each with a different way of escalating issues and reporting performance.',approach:'Map the differences, pilot a single daily review at one site, then give all three teams the same handoff checklist.',measure:'Compare escalation response times and missed handoffs before and after the pilot.',evidence:'Two weeks of shift logs, one escalation sample per site, and draft definitions for a missed handoff.',gate:'Extend only after the pilot owner can run the review without external support.',tags:'site operations handoff supervisor escalation'},
  saas:{sector:'saas',goal:'decision',title:'A sharper go-to-market plan for a new region.',situation:'A fictional software team had a broad prospect list but no criteria for choosing a market or defining a qualified opportunity.',approach:'Interview prospects, select one segment, and design a six-week pilot with a defined buyer and message.',measure:'Compare qualified conversations and next-step conversion across channels.',evidence:'A prospect interview guide, qualification rubric, and comparable channel cost assumptions.',gate:'Choose a segment only after the team agrees on what counts as a qualified conversation.',tags:'saas software growth regional market segmentation'},
  retail:{sector:'retail',goal:'pilot',title:'A returns flow people can finish in one visit.',situation:'A fictional retailer ran different returns checks at its online desk and physical locations.',approach:'Observe common return paths, agree one policy, and pilot the same checklist in two stores.',measure:'Compare first-visit completion and time at the desk before and after the pilot.',evidence:'Anonymized request categories, policy exception examples, and a sample staff checklist.',gate:'Do not widen the pilot until staff can explain the same exception rules in both stores.',tags:'returns customer service store frontline'},
  logistics:{sector:'logistics',goal:'scale',title:'A shared queue for dispatch exceptions.',situation:'A fictional logistics operator handled delays across texts, spreadsheets and an inbox with no clear exception owner.',approach:'Put all exception types in one queue, define who owns each one and make escalation steps explicit.',measure:'Compare exceptions left open overnight and handoffs without an owner.',evidence:'Five sample exception types, a dispatch handoff map, and a list of teams that acknowledge each transfer.',gate:'Scale only when dispatch leads agree who owns each exception at shift change.',tags:'dispatch queue exception owner shift logistics'},
  maintenance:{sector:'manufacturing',goal:'pilot',title:'A maintenance handoff before the next shift.',situation:'In this fictional plant, day-shift work orders arrived with different levels of detail, leaving the next shift to reconstruct what had happened.',approach:'Choose one line, standardize the handoff fields, and test a board that separates confirmed work from work awaiting a decision.',measure:'Compare reopened work orders and missing handoff fields, not machinery performance.',evidence:'Examples of anonymized work orders, the shift handoff calendar, and a nominated owner for the test line.',gate:'Continue only if both shifts agree on how to record work that remains open.',tags:'maintenance operations night shift work orders',preset:{project:'Maintenance shift handoff',format:'pilot',sites:'one',horizon:'90 days',outcome:'Test a common shift handoff and compare reopened work orders and incomplete fields.'}},
  inventory:{sector:'retail',goal:'scale',title:'One inventory picture across stores and online.',situation:'A fictional retailer offered pickup online, but store teams saw different availability snapshots and manually resolved most mismatches.',approach:'Trace the journey from promise to pickup, test one mismatch reason code, then stage the handoff in rollout waves.',measure:'Compare orders marked ready then cancelled and the number of manual availability checks.',evidence:'A sample of cancelled pickup events, definitions of availability statuses, and a candidate pilot store.',gate:'Expand only if store and digital teams use the same status definitions at the handoff.',tags:'inventory click-and-collect stock availability pickup',preset:{project:'Pickup availability rollout',format:'rollout',sites:'two',horizon:'More than 90 days',outcome:'Align availability states and compare ready-then-cancelled pickup orders across rollout waves.'}},
  kickoff:{sector:'professional',goal:'pilot',title:'A client kickoff every delivery team can run.',situation:'A fictional advisory co-op used three different kickoff templates and frequently repeated the same ownership decisions after a project changed teams.',approach:'Define what a completed kickoff must record. Run the same short session with two fictional delivery pods before standardizing anything.',measure:'Compare unresolved ownership questions and time to a confirmed handoff owner.',evidence:'Two anonymized kickoff templates, a log of unresolved decisions, and a delivery sponsor.',gate:'Adopt the format only if a new pod can run it without someone from the pilot.',tags:'professional services consultancy kickoff delivery onboarding owner charter',preset:{project:'Repeatable delivery kickoff',format:'pilot',sites:'two',horizon:'90 days',outcome:'Try one kickoff format and compare unresolved ownership questions across two pods.'}},
  fieldwork:{sector:'utilities',goal:'decision',title:'A clearer planning queue for field work.',situation:'A fictional facilities operator mixed planned visits with urgent requests in one list, obscuring who was waiting for a date or decision.',approach:'Draw a map from request to scheduling decision, then define priority wording and review points without changing live operations.',measure:'Compare time spent waiting for scheduling decisions and requests returned for missing information.',evidence:'A small fictional request sample, priority categories, and a weekly planning calendar.',gate:'Agree on one priority vocabulary before trialling any planning change.',tags:'utilities public facilities scheduling field work prioritization',preset:{project:'Field work planning queue',format:'diagnostic',sites:'one',horizon:'30 days',outcome:'Map the planning queue and agree one priority vocabulary before trialling a change.'}},
  onboarding:{sector:'saas',goal:'scale',title:'A cleaner onboarding handoff from sales to support.',situation:'A fictional software team sold two packages but routed all new customers through one onboarding path, leaving support to recover context from messages.',approach:'Agree on a minimum handoff packet, define when each package moves to support, and roll out ownership in two waves.',measure:'Compare accounts needing a repeated discovery call and the time to an assigned onboarding owner.',evidence:'Hypothetical package definitions, a discovery summary template, and example transfer timestamps.',gate:'Expand after support can identify an owner and package from the handoff packet alone.',tags:'customer onboarding saas sales support account transfer',preset:{project:'Onboarding handoff rollout',format:'rollout',sites:'two',horizon:'More than 90 days',outcome:'Test package-specific handoff packets and compare repeat discovery calls and time to an owner.'}}
};
const objectiveLabels={decision:'Decide what to do',pilot:'Test a change',scale:'Scale a tested approach'};
const searchText=value=>String(value??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const dialog = $('#case-dialog');
let activeCase = '';
const caseFilters=$('#case-filters');
const caseCards=[...document.querySelectorAll('.cases article')].map(article=>{
  const id=article.querySelector('[data-case]').dataset.case;
  const record=caseStudies[id];
  return {article,record,search:searchText(Object.values(record).filter(value=>typeof value==='string').join(' ')+' '+objectiveLabels[record.goal])};
});
function filterCases(){
  const section=$('#case-sector').value, goal=$('#case-goal').value, words=searchText($('#case-query').value).split(' ').filter(Boolean);
  let count=0;
  for(const {article,record,search} of caseCards){
    const visible=(!section||section===record.sector)&&(!goal||goal===record.goal)&&words.every(word=>search.includes(word));
    article.hidden=!visible;if(visible)count++;
  }
  $('#case-results').textContent=`${count} ${count===1?'scenario':'scenarios'}`;
  $('#case-empty').hidden=count>0;
}
caseFilters.addEventListener('input',filterCases);
caseFilters.addEventListener('reset',()=>requestAnimationFrame(()=>{filterCases();$('#case-query').focus({preventScroll:true})}));
caseFilters.addEventListener('submit',event=>{event.preventDefault();filterCases();});
filterCases();

document.querySelectorAll('[data-case]').forEach(button=>button.addEventListener('click',()=>{
  activeCase=button.dataset.case;
  const record=caseStudies[activeCase];
  $('#case-brief').textContent='Start with this sample brief';$('#case-action-status').textContent='';
  $('#case-title').textContent=record.title;
  $('#case-focus').textContent=objectiveLabels[record.goal]+' · fictional scenario, not a client result';
  const parts=[['The situation',record.situation],['The approach',record.approach],['How to measure it',record.measure],['Evidence to prepare',record.evidence],['Decision gate',record.gate]];
  $('#case-content').replaceChildren(...parts.flatMap(([heading,part])=>[
    Object.assign(document.createElement('h3'),{textContent:heading}),
    Object.assign(document.createElement('p'),{textContent:part})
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
  if(plan){
    lines.push('', 'Illustrative engagement:', plan.summary, 'Preparation: '+plan.preparation, 'Deliverables: '+(plan.outputs.join(', ')||'None selected'), 'Milestones:', ...plan.milestones.map(item=>item.range+' · '+item.label));
    if(plan.caseTitle)lines.push('', 'Fictional scenario reference: '+plan.caseTitle);
    lines.push('Evidence to prepare: '+plan.evidence, 'Decision gate: '+plan.decision);
  }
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
