const $=id=>document.getElementById(id);
const nameOf=k=>INDICATORS.find(i=>i.k===k).name;
const signed=n=>n>0?'+'+n:String(n);
const cite=t=>t.replace(/\{(\w+)\}/g,(m,k)=>REFS[k]?`(<a href="references.html#ref-${k}">${REFS[k].cite}</a>)`:m);
const effects=fx=>`<div class="effects">${Object.entries(fx).filter(([k,v])=>v).map(([k,v])=>`<span class="effect ${v>0?'pos':'neg'}">${nameOf(k)} ${signed(v)}</span>`).join('')}</div>`;
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
function motionAllowed(){return !document.body.classList.contains('paused')&&!motionPreference.matches;}
function pipeline(s,r){
 const stages=[{name:'Application intake',keys:['access','traits','physical','salary','pastwork'],icon:'01'},{name:'Assessment & screening',keys:['assessment','language','education','connections','compute','screen'],icon:'02'},{name:'Human review & assurance',keys:['oversight','audit'],icon:'03'},{name:'Decision & data protection',keys:['transparency','security'],icon:'04'}];
 const host=$('pipeline');
 const stageFor=k=>stages.findIndex(g=>g.keys.includes(k));
 const grouped=stages.map(()=>[]);for(const f of r.fired){const rule=f.rule;const idx=f.inter?Math.max(...rule.pair.map(stageFor)):stageFor(rule.v);if(idx>=0)grouped[idx].push(f);}
 host.innerHTML=stages.map((g,i)=>{
  const rules=grouped[i],totals={};for(const f of rules)for(const [k,v] of Object.entries(f.rule.fx))totals[k]=(totals[k]||0)+v;
  const values=Object.values(totals),positive=values.some(v=>v>0),negative=values.some(v=>v<0);
  const kind=positive&&negative?'mixed':negative?'negative':positive?'positive':'neutral';
  const status={mixed:'Mixed effects',negative:'Negative adjustments',positive:'Positive adjustments',neutral:'No net adjustment'}[kind];
  return `<article class="stage stage-${kind}"><div class="stage-header"><span class="index">${g.icon}</span><span class="stage-status">${status}</span></div><strong>${g.name}</strong><dl class="stage-policies">${g.keys.map(k=>`<div class="policy-choice"><dt class="policy-label">${VARIABLES.find(v=>v.k===k).name}</dt><dd class="policy-value">${optionLabel(k,s[k])}</dd></div>`).join('')}</dl><div class="stage-impact"><small>Modeled contributions before clipping</small>${effects(totals)}${!positive&&!negative?'<small>No net adjustment</small>':''}</div><small>${rules.length} active ${rules.length===1?'rule':'rules'} · ${rules.filter(f=>f.inter).length} ${rules.filter(f=>f.inter).length===1?'interaction':'interactions'}</small></article>`;
 }).join('');
 $('pipeline-note').textContent=`${r.fired.filter(f=>f.inter).length} conditional ${r.fired.filter(f=>f.inter).length===1?'interaction':'interactions'} active. Each direct rule is assigned to its policy stage; cross-stage interactions appear at the latest related stage. Contributions are not applicant counts.`;
}
function radar(r,prev){const cx=220,cy=155,R=105,N=INDICATORS.length;const point=(i,v)=>{const a=-Math.PI/2+2*Math.PI*i/N;return [cx+R*v/100*Math.cos(a),cy+R*v/100*Math.sin(a)];};const poly=values=>INDICATORS.map((x,i)=>point(i,values[x.k]).join(',')).join(' ');const ring=v=>INDICATORS.map((x,i)=>point(i,v).join(',')).join(' ');$('radar').innerHTML=`<svg viewBox="0 0 440 310" role="img" aria-label="Radar comparison; numerical values are listed above">${[25,50,75,100].map(v=>`<polygon points="${ring(v)}" fill="none" stroke="#d8ded4"/>`).join('')}${INDICATORS.map((x,i)=>{const [a,b]=point(i,100),[c,d]=point(i,119);return `<line x1="${cx}" y1="${cy}" x2="${a}" y2="${b}" stroke="#d8ded4"/><text x="${c}" y="${d}" text-anchor="middle" font-size="10" fill="#53645f">${x.k}</text>`;}).join('')}<polygon points="${poly(prev||r.scores)}" stroke="#a6532a" fill="none" stroke-dasharray="4 4"/><polygon points="${poly(r.scores)}" stroke="#12664e" stroke-width="2" fill="#12664e25"/></svg><p class="muted">Current (solid) · Previous (dashed) · letters correspond to indicator codes above.</p>`;}
function chain(s,r){
 const host=$('chain'), opened=new Set([...host.querySelectorAll('details[open]')].map(x=>x.dataset.id));
 const activeIds=new Set(r.fired.filter(f=>f.inter).map(f=>f.rule.id));
 const ordered=[...INTERACTIONS].sort((a,b)=>Number(activeIds.has(b.id))-Number(activeIds.has(a.id)));
 const chevron='<svg class="score-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
 host.innerHTML=`<p class="muted chain-count">${activeIds.size} of ${INTERACTIONS.length} interactions triggered</p>`+ordered.map(rule=>{
 const active=activeIds.has(rule.id), title=rule.pair.map(k=>VARIABLES.find(v=>v.k===k).name).join(' × ');
 return `<details class="score chain-disclosure" data-id="${rule.id}" ${opened.has(rule.id)?'open':''}><summary><div class="chain-heading"><span><small>${rule.id}</small> ${title}</span><span class="chain-end"><span class="chain-status ${active?'triggered':''}">${active?'Triggered':'Not triggered'}</span>${chevron}</span></div>${active?effects(rule.fx):''}</summary><div class="chain-content"><div class="chain">${rule.pair.map(k=>`<div class="chain-node"><b>${VARIABLES.find(v=>v.k===k).name}</b><br>${optionLabel(k,s[k])}</div>`).join('<div class="chain-arrow" aria-hidden="true">+</div>')}<div class="chain-arrow" aria-hidden="true">↓</div><div class="chain-node ${active?'active':''}"><b>${active?'Rule triggered':'Rule not triggered'}</b><p>${rule.ifText}</p>${active?effects(rule.fx)+`<div class="interaction-impact"><strong>Effect on final indices</strong>${Object.entries(rule.fx).map(([k,v])=>{const without=Math.max(0,Math.min(100,r.raw[k]-v));return `<p>${nameOf(k)}: ${without} → ${r.scores[k]} (${signed(r.scores[k]-without)})</p>`;}).join('')}<small>Compared with the same policy without this interaction, after clipping.</small></div>`:'<p>No additional score change from this interaction.</p>'}<p>${cite(rule.because)}</p><p class="muted">${cite(rule.assume)}</p><a href="model.html#rule-${rule.id}">Inspect rule in methodology →</a></div></div></div></details>`;
 }).join('');
}
