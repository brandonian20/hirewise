let state={...BASELINE},previous=null,lastResult=null;
const GROUPS=[{name:'Application & access',keys:['access','traits','physical','salary','pastwork']},{name:'Assessment & screening',keys:['assessment','language','education','connections']},{name:'Oversight & governance',keys:['oversight','audit','transparency','security']},{name:'Computing resources',keys:['compute','screen']}];
const sequence=GROUPS.flatMap(g=>g.keys.map(k=>VARIABLES.find(v=>v.k===k)));
const OPTION_DESCRIPTIONS={
  "access": {
    "digital": "You apply through the company’s online form using the same format as every other applicant.",
    "hybrid": "You can apply online or through an alternative channel, and request accommodations such as an accessible form or assistance."
  },
  "traits": {
    "none": "The application does not ask for your age, gender, ethnicity or disability status.",
    "audit": "You may provide demographic details separately for checking recruitment patterns, not for scoring your application.",
    "score": "Your demographic details are among the inputs the employer uses to evaluate your application."
  },
  "physical": {
    "none": "You submit your application without a photo or measurements such as height and weight.",
    "job": "You provide physical information only if the particular role has a demonstrated need for it.",
    "all": "Every applicant submits a photo, height and weight, regardless of the position."
  },
  "salary": {
    "none": "The recruiter discusses the new role’s pay without asking what you earned before.",
    "optional": "The recruiter asks about your previous pay, but you can leave the answer blank.",
    "required": "You must disclose your previous salary, and the employer uses it when deciding your offer."
  },
  "pastwork": {
    "none": "You describe your experience without submitting examples of past projects.",
    "portfolio": "You share work samples that are public or that you have permission to disclose.",
    "confidential": "You are asked to show specific nonpublic work from your previous employer."
  },
  "assessment": {
    "loose": "Each interviewer decides which questions to ask and how to judge your answers.",
    "structured": "Interviewers use a common set of job-related criteria and scoring guidelines to assess applicants."
  },
  "language": {
    "none": "Your English proficiency is not separately assessed during screening.",
    "job": "Your language skills are assessed only when they are needed for the position.",
    "ai": "An AI system evaluates the English proficiency and accent of every applicant, regardless of the role."
  },
  "education": {
    "none": "The screening system does not filter applicants based on their educational background.",
    "degree": "A degree is checked only if the position actually requires that qualification.",
    "ranking": "The system uses the reputation or ranking of your school as part of its screening criteria."
  },
  "connections": {
    "ignored": "Whether you know someone at the company does not affect how your application is handled.",
    "noted": "The recruiter records who referred you, but your application follows the usual screening process.",
    "fast": "If a current employee refers you, your application is moved ahead in the recruitment process."
  },
  "oversight": {
    "auto": "The AI can reject your application without a recruiter reviewing that rejection.",
    "shortlist": "A recruiter approves the list of shortlisted candidates, but does not review every rejected application.",
    "all": "A recruiter checks each proposed rejection before it becomes final."
  },
  "audit": {
    "none": "The employer does not conduct a formal review of its screening system for bias.",
    "process": "The HR team reviews screening criteria, procedures and possible errors in the recruitment process.",
    "group": "The employer attempts to compare recruitment outcomes across demographic groups to identify differences."
  },
  "transparency": {
    "undisclosed": "The employer does not tell you that AI is involved in reviewing your application.",
    "disclosed": "You are told that AI is involved, but this policy does not provide individual reasons or an appeal route.",
    "reasons": "You are told that AI is involved, can receive reasons for a decision and have a way to contest it."
  },
  "security": {
    "basic": "The employer keeps your résumé in its recruitment system with basic security arrangements.",
    "strong": "The employer limits who can access your résumé and how long it is kept, records system activity and maintains recovery procedures."
  },
  "compute": {
    "large": "The employer uses a broad-purpose AI model, similar to a general AI assistant, to read and assess applications.",
    "light": "The employer uses a smaller AI model designed specifically for the recruitment screening task."
  },
  "screen": {
    "single": "The screening system processes your application once.",
    "repeat": "The screening system processes your application multiple times before producing its result."
  }
};
let mode='guided',draft=loadDraft(),step=0,category=0,revealed=false;

$('presets').innerHTML=PRESETS.map((p,i)=>`<button type="button" data-preset="${i}" aria-pressed="false">${p.name}<small>${p.desc}</small></button>`).join('');
$('controls').innerHTML=sequence.map((v,i)=>`<fieldset data-key="${v.k}"><legend>${String(i+1).padStart(2,'0')} · ${v.name}</legend><p class="muted">${v.help}</p>${v.opts.map(([o,t])=>`<label><input type="radio" name="${v.k}" value="${o}">${t}</label>`).join('')}</fieldset>`).join('');
$('scores').innerHTML=INDICATORS.map(i=>`<details class="score" id="score-${i.k}"><summary><div class="scoretop"><span>${i.name} <small>(${i.k})</small></span><span class="score-end"><span class="score-value"><span id="delta-${i.k}" class="delta"></span> <strong id="value-${i.k}">50</strong><small> /100</small></span><svg class="score-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span></div><div class="track" role="progressbar" aria-label="${i.name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><div class="fill" id="fill-${i.k}"></div></div></summary><div id="parts-${i.k}"></div></details>`).join('');
function render(){const r=calc(state);document.querySelectorAll('#controls input').forEach(x=>x.checked=state[x.name]===x.value);const matches=PRESETS.filter(p=>VARIABLES.every(v=>p.state[v.k]===state[v.k]));document.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',String(matches.includes(PRESETS[+b.dataset.preset]))));$('preset-note').textContent=matches.length?'Current: '+matches.map(x=>x.name).join(' / '):'Current: custom policy';for(const i of INDICATORS){const n=r.scores[i.k],d=previous?n-previous[i.k]:0;$('value-'+i.k).textContent=n;$('delta-'+i.k).textContent=d?signed(d):'';$('delta-'+i.k).className='delta '+(d<0?'neg':'pos');$('fill-'+i.k).style.width=n+'%';$('fill-'+i.k).parentElement.setAttribute('aria-valuenow',n);$('parts-'+i.k).innerHTML=`<p class="muted">${i.means}</p><ul><li>Baseline: 50</li>${r.parts[i.k].map(p=>`<li><a href="model.html#rule-${p.id}">${p.id}</a> · ${p.label}: ${signed(p.val)}</li>`).join('')}<li>Raw total: ${r.raw[i.k]}; final score: ${n}${r.raw[i.k]!==n?' (clipped)':''}</li></ul>`;}
 pipeline(state,r);radar(r,previous);$('radar').querySelector('p').textContent=mode==='guided'?'Your policy (solid) · Reference policy (dashed) · indicator codes are listed above.':'Current (solid) · Previous (dashed) · indicator codes are listed above.';chain(state,r);$('warnings').innerHTML=r.fired.some(f=>f.rule.id==='I6')?'<p class="notice">Feasibility warning: subgroup auditing without suitable audit-only group data cannot establish direct subgroup comparisons. Only process-review benefits are assumed.</p>':'';
 for(const [id,key] of [['gains','gain'],['losses','lose']])$(id).innerHTML=[...new Set(r.fired.map(f=>f.rule[key]).filter(Boolean))].map(t=>`<li>${t}</li>`).join('')||'<li>No specific effect recorded.</li>';
 $('tradeoffs').innerHTML=r.fired.filter(f=>Object.values(f.rule.fx).some(x=>x>0)&&Object.values(f.rule.fx).some(x=>x<0)).map(f=>`<div class="rule"><b>${f.rule.id} · ${f.label}</b>${effects(f.rule.fx)}</div>`).join('')||'<p>No mixed-sign direct rule is active.</p>';
 const open=new Set([...$('trace').querySelectorAll('details[open]')].map(x=>x.dataset.id));$('trace').innerHTML=r.fired.map(f=>`<details class="rule" data-id="${f.rule.id}" ${open.has(f.rule.id)?'open':''}><summary>${f.rule.id} · ${f.label}</summary>${effects(f.rule.fx)}<p>${cite(f.rule.because)}</p><p class="muted">${cite(f.rule.assume)}</p><a href="model.html#rule-${f.rule.id}">Inspect rule →</a></details>`).join('');$('announcement').textContent='Updated scores: '+INDICATORS.map(i=>`${i.name} ${r.scores[i.k]}`).join(', ');previous={...r.scores};lastResult=r;renderV5(state,r);storeDraft(draft,step);}
$('controls').addEventListener('change',e=>{if(e.target.matches('input[type=radio]')){state[e.target.name]=e.target.value;draft={...state};render();}});$('presets').addEventListener('click',e=>{const b=e.target.closest('[data-preset]');if(b){state={...PRESETS[+b.dataset.preset].state};draft={...state};render();}});$('reset').addEventListener('click',()=>{state={...BASELINE};draft={...state};render();});
function showCategory(i,moveFocus=false){if(i<0||i>=GROUPS.length)return;category=i;$('categories').innerHTML=GROUPS.map((g,n)=>`<button type="button" data-category="${n}" aria-pressed="${n===i}">${g.name}<small>${g.keys.length} decisions</small></button>`).join('');document.querySelectorAll('#controls fieldset').forEach(f=>f.hidden=!GROUPS[i].keys.includes(f.dataset.key));$('category-position').textContent=`Category ${i+1} of ${GROUPS.length}`;$('category-prev').hidden=i===0;$('category-prev').textContent=i>0?'← '+GROUPS[i-1].name:'';$('category-next').hidden=i===GROUPS.length-1;$('category-next').textContent=i<GROUPS.length-1?GROUPS[i+1].name+' →':'';if(moveFocus){const active=$('categories').querySelector('[aria-pressed=true]');active.focus({preventScroll:true});const panel=$('live-controls');panel.scrollTop=0;if(window.innerWidth<=900)panel.scrollIntoView({block:'start'});}}
function answered(){return sequence.filter(v=>Object.hasOwn(draft,v.k)).length;}
function guide(focus=false){const total=sequence.length,review=step===total;const v=sequence[step];const group=review?null:GROUPS.find(g=>g.keys.includes(v.k));$('guide-progress').innerHTML=`<div class="sectionline"><span class="progress-label">${review?'Final review':group.name}</span><span class="tag">${answered()} of ${total} answered</span></div><div class="guide-track" role="progressbar" aria-label="Answered decisions" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${answered()}"><div style="width:${answered()/total*100}%"></div></div><div class="guide-steps">${GROUPS.map(g=>`<span class="${g===group?'current':''}">${g.name} <b>${g.keys.filter(k=>Object.hasOwn(draft,k)).length}/${g.keys.length}</b></span>`).join('')}</div>`;
 $('guide-body').innerHTML=review?`<h2 id="question-title" tabindex="-1">Review your hiring policy.</h2><p class="muted">Check your choices before revealing the consequences. Results stay hidden until you reveal them.</p><div class="review-list">${sequence.map((x,i)=>`<button type="button" class="review-row" data-edit="${i}"><span><small>${String(i+1).padStart(2,'0')} · ${x.name}</small><strong>${Object.hasOwn(draft,x.k)?optionLabel(x.k,draft[x.k]):'Not answered'}</strong></span><span>Edit →</span></button>`).join('')}</div>`:`<div class="question"><p class="question-count">Question ${step+1} of ${total}</p><h2 id="question-title" tabindex="-1">${v.name}</h2><p class="lead">${v.help}</p><fieldset class="guide-options"><legend class="sr">${v.name}</legend>${v.opts.map(([o,t])=>`<label><input type="radio" name="guided-choice" value="${o}" ${draft[v.k]===o?'checked':''}><span class="guide-option-copy"><strong>${t}</strong><small>${OPTION_DESCRIPTIONS[v.k][o]}</small></span></label>`).join('')}</fieldset></div>`;
 $('guide-actions').innerHTML=`<button type="button" class="secondary" id="guide-back" ${step===0?'disabled':''}>← Back</button><button type="button" class="primary" id="guide-next" ${review?answered()!==total?'disabled':'':Object.hasOwn(draft,v.k)?'':'disabled'}>${review?'Reveal my results →':step===total-1?'Review decisions →':'Continue →'}</button>`;storeDraft(draft,step);if(focus)$('question-title').focus();}
function setMode(next){mode=next;revealed=false;$('guided-mode').setAttribute('aria-pressed',String(next==='guided'));$('live-mode').setAttribute('aria-pressed',String(next==='live'));$('guided').hidden=next!=='guided';$('workspace').hidden=next!=='live';$('preset-panel').hidden=next!=='live';$('live-controls').hidden=next!=='live';$('result-intro').hidden=true;$('workspace').classList.remove('guided-results');if(next==='live'){state={...BASELINE,...draft};previous=null;showCategory(category);render();$('preset-note').textContent+=' · Unanswered choices use the reference policy.';}else{step=sequence.findIndex(v=>!Object.hasOwn(draft,v.k));if(step<0)step=sequence.length;guide();}}
function reveal(){if(answered()!==sequence.length)return;state={...draft};previous=calc(BASELINE).scores;revealed=true;$('guided').hidden=true;$('workspace').hidden=false;$('workspace').classList.add('guided-results');$('result-intro').hidden=false;render();$('result-intro').querySelector('h2').setAttribute('tabindex','-1');$('result-intro').querySelector('h2').focus();$('result-intro').scrollIntoView({block:'start'});}
$('guided-mode').addEventListener('click',()=>{if(mode!=='guided')setMode('guided');});$('live-mode').addEventListener('click',()=>{if(mode!=='live')setMode('live');});$('categories').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(b)showCategory(+b.dataset.category);});
$('category-prev').addEventListener('click',()=>showCategory(category-1,true));$('category-next').addEventListener('click',()=>showCategory(category+1,true));
$('guide-body').addEventListener('change',e=>{if(e.target.name==='guided-choice'){draft[sequence[step].k]=e.target.value;storeDraft(draft,step); $('guide-next').disabled=false;const progress=$('guide-progress');progress.querySelector('.tag').textContent=`${answered()} of ${sequence.length} answered`;progress.querySelector('[role=progressbar]').setAttribute('aria-valuenow',answered());progress.querySelector('.guide-track div').style.width=answered()/sequence.length*100+'%';progress.querySelectorAll('.guide-steps b').forEach((b,i)=>b.textContent=GROUPS[i].keys.filter(k=>Object.hasOwn(draft,k)).length+'/'+GROUPS[i].keys.length);}});
$('guide-body').addEventListener('click',e=>{const b=e.target.closest('[data-edit]');if(b){step=+b.dataset.edit;guide(true);}});
$('guide-actions').addEventListener('click',e=>{if(e.target.id==='guide-back'&&step>0){step--;guide(true);}if(e.target.id==='guide-next'&&!e.target.disabled){if(step===sequence.length)reveal();else{step++;guide(true);}}});
$('edit-guided').addEventListener('click',()=>{setMode('guided');$('question-title').focus();});$('restart-guided').addEventListener('click',()=>{draft={};storeDraft(draft,0);setMode('guided');$('question-title').focus();});
setMode('guided');
