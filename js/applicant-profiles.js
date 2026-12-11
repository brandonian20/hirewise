/* Fictional context, not inputs to calc(). Profiles never reveal results. */
const PROFILE_DETAILS=[
 {education:'BS Information Technology, provincial state university',experience:'Six-month internship and academic projects',skills:'Web development, data analysis, problem-solving',goal:'Find a first full-time technology role in Metro Manila',salary:'No previous full-time salary',connections:'No internal referrals',access:'Shared laptop and mobile internet',language:'Filipino and English, with a regional accent',work:'Academic projects and an internship portfolio',traits:'22 years old; early-career applicant',physical:'No stated job-specific physical requirements',quote:'I just want an opportunity to prove what I can do.'},
 {education:'BS Business Administration; recent technical training',experience:'15 years in operations and project coordination',skills:'Operations, business analysis, project coordination',goal:'Transition into a role that recognizes transferable skills',salary:'Previously underpaid relative to responsibilities',connections:'Former colleagues in the industry; no assumed referral',access:'Reliable computer and internet',language:'Filipino and English',work:'Prior employer projects, some confidential',traits:'42 years old; changing careers',physical:'No stated job-specific physical requirements',quote:'My previous salary shouldn’t define what I’m worth today.'},
 {education:'BS Computer Science',experience:'Five years of software development',skills:'Software engineering, databases, systems analysis',goal:'Advance her career in an accessible workplace',salary:'Previous professional employment',connections:'Professional network; no assumed referral',access:'Uses a wheelchair; may request accessible venues or assessments',language:'Filipino and English',work:'Public professional portfolio and authorized samples',traits:'28 years old; wheelchair user',physical:'May need reasonable accommodations unrelated to technical ability',quote:'I want to be evaluated on my abilities, not my disability.'}
];
const PROFILE_FIELD={access:'access',traits:'traits',physical:'physical',salary:'salary',pastwork:'work',education:'education',connections:'connections',language:'language',assessment:'skills',oversight:'experience',audit:'traits',transparency:'goal',security:'work'};
const IMPACT={
 Andrea:{access:{digital:'A shared laptop and mobile internet may make completing an online-only form harder.',hybrid:'Alternative channels offer another way to submit if her internet or laptop is unavailable.'},salary:{none:'She can apply without needing a previous full-time salary.',optional:'She may need to explain why she has no previous full-time pay to disclose.',required:'A required previous salary may be difficult to provide as a first-time applicant.'},education:{none:'Her university name is not used to filter her application.',degree:'Her degree can be considered when it is relevant to the role.',ranking:'Her provincial university may be less prominent in a ranking-based filter despite her technical qualifications.'},connections:{ignored:'Her lack of an insider referral does not affect the screening route.',noted:'She can apply through the ordinary route even without a referral.',fast:'Applicants with referrals may move ahead while she remains in the ordinary queue.'},language:{none:'Her regional accent is not separately evaluated.',job:'Her communication is considered when the role actually requires it.',ai:'Automated accent scoring could misinterpret her speech; the model does not predict an individual error.'},pastwork:{none:'She need not submit previous project evidence.',portfolio:'She can show academic and authorized internship projects.',confidential:'She may be asked for internship material she has no permission to share.'}},
 Miguel:{salary:{none:'His previously low pay is not requested as a basis for the new offer.',optional:'He can choose whether to disclose his previous pay, though he may feel pressure to do so.',required:'His previous underpayment could influence the new offer even after retraining.'},traits:{none:'His age is not requested as a protected characteristic.',audit:'His age may be used for group-level auditing, not individual scoring.',score:'Using age in scoring could disadvantage him during a career transition.'},pastwork:{none:'He need not disclose projects from his former employer.',portfolio:'He can provide authorized examples without sharing confidential work.',confidential:'He may face a conflict between demonstrating experience and protecting his former employer’s information.'},assessment:{loose:'Discretionary criteria may make it harder to compare his transferable experience consistently.',structured:'A job-related rubric gives reviewers a consistent basis for considering his transferable skills.'},education:{none:'His earlier degree is not used as an education filter.',degree:'A job-relevant degree requirement may matter if the new role calls for a different qualification.',ranking:'School prestige may receive attention independently of his recent training.'}},
 Sofia:{access:{digital:'A fixed digital assessment may not accommodate all of her accessibility needs.',hybrid:'Alternative channels and accommodation requests can help her participate on comparable terms.'},physical:{none:'She need not provide physical measurements or a photograph for this policy.',job:'Any physical requirement must relate to the job, rather than her wheelchair use alone.',all:'Universal physical requirements could introduce barriers unrelated to her software engineering abilities.'},traits:{none:'The application does not request her disability status as a protected trait.',audit:'Disability data may support group-level auditing if handled lawfully and securely.',score:'Using disability status for scoring could introduce discrimination unrelated to job performance.'},assessment:{loose:'An inconsistent assessment may overlook whether the format is accessible to her.',structured:'A shared job-related rubric can focus on her technical skills, although accessibility still needs separate attention.'},transparency:{undisclosed:'She has no specified formal route to ask whether an accommodation was considered.',disclosed:'She knows AI is used but has no specified formal appeal route.',reasons:'She can request reasons and contest a decision; the appeal route still needs to be accessible.'}}
};
const COMMON_IMPACT={oversight:{auto:'An automated rejection may leave relevant context unexamined by a recruiter.',shortlist:'A recruiter sees the shortlist, but a rejected application may not receive individual review.',all:'A reviewer can consider the context of a proposed rejection, without guaranteeing a different result.'},audit:{none:'Unequal outcomes affecting applicants with similar circumstances may remain undetected.',process:'A process audit can check whether procedures are applied consistently.',group:'A suitable group audit could reveal patterns affecting applicants with similar circumstances; it does not establish what happens to any one person.'},transparency:{undisclosed:'There is no specified formal way to learn how AI contributed to a rejection or contest it.',disclosed:'AI use is disclosed, but reasons and a formal appeal are not specified.',reasons:'Reasons and an appeal route give an opportunity to challenge a decision, not a guarantee of reversal.'},security:{basic:'The personal information submitted may be exposed to greater handling risk; no breach is predicted.',strong:'Access limits, retention controls, logs and recovery provide stronger modeled safeguards for submitted information.'}};
function personalImpact(p,k,o){if(p.custom)return customImpact(p,k,o);const d=PROFILE_DETAILS[APPLICANTS.indexOf(p)];return IMPACT[p.name]?.[k]?.[o]||COMMON_IMPACT[k]?.[o]||`Relevant context: ${d[PROFILE_FIELD[k]]}. The selected policy applies to this applicant as it does to the wider applicant pool; no individual outcome is inferred.`;}
/* Qualitative applicant implications, separate from organization-wide scores.
   Explicit policy mappings and profile overrides; never infer sentiment from prose. */
const IMPACT_LABELS={positive:'Supports applicant',negative:'Potential disadvantage',mixed:'Mixed implications',neutral:'Neutral impact'};
const IMPACT_TYPES={
 access:{digital:'mixed',hybrid:'mixed'},
 traits:{none:'positive',audit:'mixed',score:'negative'},
 physical:{none:'positive',job:'mixed',all:'negative'},
 salary:{none:'positive',optional:'mixed',required:'negative'},
 pastwork:{none:'neutral',portfolio:'positive',confidential:'negative'},
 education:{none:'neutral',degree:'mixed',ranking:'mixed'},
 connections:{ignored:'neutral',noted:'neutral',fast:'mixed'},
 language:{none:'neutral',job:'mixed',ai:'mixed'},
 assessment:{loose:'negative',structured:'positive'},
 oversight:{auto:'negative',shortlist:'mixed',all:'positive'},
 audit:{none:'negative',process:'positive',group:'mixed'},
 transparency:{undisclosed:'negative',disclosed:'mixed',reasons:'positive'},
 security:{basic:'negative',strong:'positive'}
};
const PERSONA_IMPACT_TYPES={
 Andrea:{access:{digital:'negative',hybrid:'positive'},education:{none:'positive',degree:'positive',ranking:'negative'},connections:{ignored:'positive',fast:'negative'},language:{none:'positive',ai:'negative'}},
 Miguel:{pastwork:{none:'positive',portfolio:'mixed'},education:{ranking:'mixed'}},
 Sofia:{access:{digital:'negative',hybrid:'positive'},assessment:{structured:'mixed'},transparency:{reasons:'mixed'}}
};
function personalImpactType(p,k,o){
 if(p.custom){
  const d=customValues;
  if(k==='access')return o==='digital'?(d.access==='Reliable digital access'?'mixed':'negative'):(d.access==='Reliable digital access'?'neutral':'positive');
  if(k==='connections'&&o==='fast')return d.connections==='No internal referral'?'negative':'positive';
  if(k==='education'&&o==='ranking')return d.education==='Highly ranked university'?'positive':'negative';
  if(k==='language'&&o==='ai')return d.language==='Comfortable using Filipino and English'?'mixed':'negative';
  if(k==='pastwork'&&o==='portfolio'&&d.work.includes('confidential'))return 'mixed';
  if(k==='pastwork'&&o==='none')return d.work.includes('confidential')?'positive':'neutral';
  if(k==='salary'&&o==='optional'&&d.salary==='No previous full-time salary')return 'neutral';
  return IMPACT_TYPES[k]?.[o]||'neutral';
 }
 // Generic context without a concrete personal implication stays neutral.
 if(!IMPACT[p.name]?.[k]?.[o]&&!COMMON_IMPACT[k]?.[o])return 'neutral';
 return PERSONA_IMPACT_TYPES[p.name]?.[k]?.[o]||IMPACT_TYPES[k]?.[o]||'neutral';
}
function renderPersonalImpact(p,k,o){
 const type=personalImpactType(p,k,o);
 return `<span class="personal-impact impact-${type}"><span class="impact-label">${IMPACT_LABELS[type]}</span><b>For ${p.name}:</b> ${personalImpact(p,k,o)}</span>`;
}
let profileIndex=0,profileOpener=null;
const profileDialog=$('applicant-profile');
function renderProfile(i){profileIndex=i;const a=APPLICANTS[i],d=a.custom?customDetails(a):PROFILE_DETAILS[i];$('profile-tabs').innerHTML=APPLICANTS.map((p,j)=>`<button type="button" class="secondary" data-profile-tab="${j}" aria-pressed="${i===j}">${p.custom?'Your applicant':p.name}</button>`).join('');if(a.custom){renderCustomEditor();return;}const fields=(pairs)=>pairs.map(([label,k])=>`<div><dt>${label}</dt><dd>${d[k]}</dd></div>`).join('');$('profile-content').innerHTML=`<div class="profile-hero">${photoMarkup(a.photo,true)}<div><h3>${a.name}, ${a.age}</h3><p>${a.role}</p><blockquote>“${d.quote}”</blockquote></div></div><p>${a.bio}</p><h3>Professional background</h3><dl class="profile-fields">${fields([['Education','education'],['Experience','experience'],['Skills','skills'],['Career aspiration','goal'],['Work samples','work']])}</dl><h3>Personal circumstances</h3><dl class="profile-fields">${fields([['Salary history','salary'],['Professional connections','connections'],['Application accessibility','access'],['Language','language'],['Personal context','traits'],['Physical requirements','physical']])}</dl><p class="muted profile-disclaimer">Fictional profile; stock photography is illustrative. These details are provided for ethical reflection, not as information employers are entitled to collect or use for scoring.</p>`;wireJourneyPhotos();}
function openProfile(i,opener){profileOpener=opener;renderProfile(i);profileDialog.showModal();$('profile-close').focus();}
$('meet-applicants').addEventListener('click',e=>openProfile(0,e.currentTarget));
$('profile-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-profile-tab]');if(b){renderProfile(+b.dataset.profileTab);$('profile-tabs').querySelector(`[data-profile-tab="${profileIndex}"]`).focus();}});
$('profile-close').addEventListener('click',()=>profileDialog.close());
profileDialog.addEventListener('close',()=>{if(profileOpener?.isConnected)profileOpener.focus();});
