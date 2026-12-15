
/* ===================== MODEL (no page access in this block) ===================== */

const INDICATORS = [
  {k:'F', name:'Fairness', dim:'Equity and social justice', color:'#b4532a',
   means:'Whether applicants of equal ability are treated the same regardless of group. Low means some groups are systematically disadvantaged.'},
  {k:'A', name:'Accountability', dim:'Technology governance', color:'#2a6fdb',
   means:'Whether a person answers for each decision and it can be checked and corrected. Low means nobody can be held to account.'},
  {k:'S', name:'Environmental sustainability', dim:'Computing and sustainability', color:'#1f8a70',
   means:'How little energy the screening system uses. Low means a heavy electricity and carbon cost per applicant.'},
  {k:'P', name:'Privacy', dim:'Other: data rights', color:'#6b4fa8',
   means:'Whether only necessary personal data is collected. Low means excessive or sensitive data is gathered.'},
  {k:'E', name:'Hiring efficiency', dim:'Other: employer benefit', color:'#8a7a1c',
   means:'How quickly and cheaply the employer can process applications. Low means slow, labour-intensive hiring.'},
  {k:'T', name:'Applicant trust', dim:'Other: applicant experience', color:'#c2417a',
   means:'How willing people are to apply and accept the result. Low means applicants distrust or avoid the process.'},
  {k:'L', name:'Legal safeguards', dim:'Other: legal exposure', color:'#3c4a5c',
   means:'Relative presence of modeled legal safeguards. A low score suggests potential legal risk; no score establishes actual compliance.'}
];

const VARIABLES = [
  {k:'traits', name:'Protected traits', help:'Gender, age, ethnicity and disability (PWD) status.',
   opts:[['none','Not collected'],['audit','Collected only to check for bias'],['score','Used in scoring']]},
  {k:'physical', name:'Physical requirements', help:'Height, weight, and a photo with the application.',
   opts:[['none','None'],['job','Only where the job needs it'],['all','Required for all']]},
  {k:'salary', name:'Salary history', help:'Whether applicants must state what they were paid before.',
   opts:[['none','Not asked'],['optional','Optional'],['required','Required and used to set the offer']]},
  {k:'pastwork', name:'Past-work evidence', help:'What applicants must hand over to prove their experience.',
   opts:[['none','None'],['portfolio','Public portfolio'],['confidential','Specific projects from a previous employer']]},
  {k:'language', name:'Language proficiency', help:'How English ability is checked.',
   opts:[['none','Not tested'],['job','Tested where the job needs it'],['ai','AI scores English and accent for all']]},
  {k:'education', name:'Educational background', help:'How schooling is used to filter applicants.',
   opts:[['none','Not filtered'],['degree','Degree where the job needs it'],['ranking','Filtered by school ranking']]},
  {k:'connections', name:'Connections', help:'How referrals from insiders ("backers") are treated.',
   opts:[['ignored','Referrals ignored'],['noted','Referral noted'],['fast','Referred applicants fast-tracked']]},
  {k:'oversight', name:'Human oversight', help:'Who makes the rejection decision.',
   opts:[['auto','AI rejects automatically'],['shortlist','Human approves the shortlist'],['all','Human reviews every rejection']]},
  {k:'transparency', name:'Transparency', help:'What applicants are told.',
   opts:[['undisclosed','AI use not disclosed'],['disclosed','AI use disclosed'],['reasons','Disclosed with reasons and appeal']]},
  {k:'compute', name:'Compute', help:'What kind of AI model reads each application.',
   opts:[['large','Large general-purpose language model'],['light','Small task-specific model']]}
];

/* In "because" text, {key} is replaced by a linked in-text citation from REFS. */
const RULES = [
  /* --- Protected traits --- */
  {id:'R01', v:'traits', o:'none', fx:{P:10},
   because:'Race, ethnic origin, age and health are "sensitive personal information", and processing it is prohibited except in listed cases {ra10173} (Sec. 3(l), Sec. 13). Not collecting it is the simplest way to comply.',
   lens:'Duties and rights', concept:'Privacy: data minimization and proportionality (Topic 3)',
   assume:'Fairness is left unchanged: leaving traits out does not by itself prevent bias {bogen2018}.',
   gain:'All applicants: less sensitive data is held about them', lose:''},
  {id:'R02', v:'traits', o:'audit', fx:{F:5, P:-5},
   because:'Fairness checks "almost invariably require access to demographic attributes" {andrus2021}. Collecting them makes bias measurable, but it is still sensitive data {ra10173}.',
   lens:'Justice and fairness', concept:'AI ethics: fairness and non-discrimination (Topic 5)',
   assume:'The data is given voluntarily, because employers may not require applicants to declare age {ra10911} (Sec. 5(a)(2)). The gain is small unless results are shared (see Interaction 2).',
   gain:'Groups at risk of bias: disadvantage can be detected', lose:'All applicants: more sensitive data is held'},
  {id:'R03', v:'traits', o:'score', fx:{F:-20, L:-20, P:-10},
   because:'Screening models favoured White-associated names in 85.1% of cases and female-associated names in only 11.1% {wilson2024}; Amazon scrapped a tool that penalised the word "women\'s" {dastin2018}; GPT-4 ranked CVs with disability-related items lower {glazko2024}. Philippine law generally prohibits declining an application because of age {ra10911} (Sec. 5(a)(3)), screening out persons with disability {ra7277} (Title Three, Sec. 32), discrimination against women {ra9710} (Secs. 4(b), 22 and 35), and discrimination against indigenous peoples in recruitment {ra8371} (Sec. 23).',
   lens:'Justice and fairness', concept:'AI ethics: bias and discrimination risk (Topic 5); justice lens (Topic 2)',
   assume:'The name-based studies use United States data and demographic proxies; the direction of the effect is a classroom assumption for the Philippines. The age-discrimination statute includes exceptions (Sec. 6).',
   gain:'Applicants who resemble past hires', lose:'Women, older applicants, persons with disability, ethnic and indigenous minorities'},

  /* --- Physical requirements --- */
  {id:'R04', v:'physical', o:'none', fx:{F:5},
   because:'When CVs carried a photo, callbacks depended on looks: attractive men received significantly more callbacks than men with no picture {ruffle2015}. Asking for none removes that channel.',
   lens:'Justice and fairness', concept:'Justice lens: similar cases treated consistently (Topic 2)',
   assume:'Single field experiment in Israel.',
   gain:'Applicants judged on looks, height or weight', lose:''},
  {id:'R05', v:'physical', o:'job', fx:{L:5},
   because:'The Supreme Court accepts a physical standard as a bona fide occupational qualification when it reflects "an inherent quality reasonably necessary for satisfactory job performance" {yrasuegui2008}.',
   lens:'Duties and rights', concept:'Privacy: legitimate purpose and proportionality (Topic 3)',
   assume:'The employer can substantiate job necessity and comply with applicable disability and privacy protections. The cited case concerned airline cabin crew, not all occupations.',
   gain:'Employer: job relevance may support defensibility', lose:''},
  {id:'R06', v:'physical', o:'all', fx:{F:-10, L:-5, P:-5},
   because:'Appearance changes callbacks {ruffle2015} and heavier people fare worse in work outcomes {vanhove2014}. Selection criteria that tend to screen out persons with disability are prohibited unless job-related and consistent with business necessity {ra7277} (Sec. 32(b)). A photo and body measurements are extra personal data, and processing must be proportionate {ra10173} (Sec. 11).',
   lens:'Justice and fairness', concept:'Justice lens (Topic 2); privacy: proportionality (Topic 3)',
   assume:'Legal implications depend on job relevance, proportionality, disability protections and applicable exceptions; the penalty is illustrative.',
   gain:'Applicants who fit a preferred appearance', lose:'Shorter or heavier applicants, persons with disability, applicants judged "not pleasing"'},

  /* --- Salary history --- */
  {id:'R07', v:'salary', o:'none', fx:{F:5},
   because:'Where employers were barred from asking salary history, job changers earned 3.9% more, with larger gains for women (6.2%) and non-white workers (5.8%) {bessen2024}.',
   lens:'Justice and fairness', concept:'Justice lens: how benefits and burdens are distributed (Topic 2)',
   assume:'United States data. House Bill 9600 was a 19th Congress proposal {hb9600}, not treated here as enacted law.',
   gain:'Women and others who were underpaid before', lose:''},
  {id:'R08', v:'salary', o:'optional', fx:{T:-5},
   because:'"Recruiters make negative inferences about the quality and bargaining positions of nondisclosing candidates" {agan2025}, so an optional question still puts pressure on applicants to answer.',
   lens:'Duties and rights', concept:'Privacy: consent should be a genuine choice (Topic 3)',
   assume:'Experiment with United States recruiters.',
   gain:'', lose:'Applicants who prefer not to disclose'},
  {id:'R09', v:'salary', o:'required', fx:{F:-10, P:-5, E:5},
   because:'Offers anchored on past pay carry earlier pay gaps forward: removing the question raised pay most for women and non-white workers {bessen2024}. Salary disclosures can influence offers {agan2025}; anchoring an offer to past pay may perpetuate disadvantage. Processing past-pay data must have a legitimate purpose and be proportionate {ra10173} (Sec. 11).',
   lens:'Justice and fairness', concept:'Justice lens (Topic 2); privacy: proportionality (Topic 3)',
   assume:'No separate legal score is assigned to salary-history questions; this does not establish their legality. The historical proposal {hb9600} is not treated as law.',
   gain:'Employer: lower salary offers', lose:'Women and previously underpaid applicants: old pay gaps follow them'},

  /* --- Past-work evidence --- */
  {id:'R10', v:'pastwork', o:'portfolio', fx:{E:5},
   because:'Research on personnel selection supports job-relevant work samples as one possible source of performance evidence {sackett2023}; public portfolios are not necessarily equivalent to standardized work-sample tests.',
   lens:'Consequences', concept:'Consequences lens (Topic 2)',
   assume:'The portfolio contains authorized, job-relevant work and is assessed consistently; the quality adjustment is illustrative.',
   gain:'Employer: better evidence of skill; applicants with strong public work', lose:''},
  {id:'R25', v:'pastwork', o:'confidential', fx:{L:-10, E:5},
   because:'Unauthorized disclosure of qualifying secrets may be punishable under the specific conditions of Articles 291 and 292 of the Revised Penal Code {rpc1930}, as amended, and trade secrets can be protected from compulsory disclosure {pennswell2007}. Computing professionals must "protect confidentiality" of trade secrets and client data {acm2018} (1.7). Requesting such material invites applicants to break these duties. It still shows real work {sackett2023}.',
   lens:'Duties and rights', concept:'Intellectual property and confidentiality (Topics 1 and 3); ACM Code 1.7',
   assume:'The requested projects contain protected information and the applicant lacks authorization to share it. Not all nonpublic work is a trade secret or subject to criminal liability.',
   gain:'Employer: sees real past work', lose:'Former employers: their confidential work is exposed; applicants: put at legal risk'},

  /* --- Language --- */
  {id:'R11', v:'language', o:'job', fx:{E:5},
   because:'Accent affected employment decisions mainly for jobs with high communication demands {hosoda2010}, and accented applicants were rated higher for jobs without customer contact {timming2017}. Testing only where the job needs it screens on a job-relevant skill.',
   lens:'Consequences', concept:'Privacy: proportionality (Topic 3)',
   assume:'The language assessment is job-relevant and does not equate accent with competence; the quality gain is an illustrative assumption.',
   gain:'Employer: screens on a skill the job uses', lose:''},
  {id:'R12', v:'language', o:'ai', fx:{F:-10, E:10},
   because:'Research identifies speech recognition disparities as a potential recruitment risk {sheard2025}; five commercial systems had average word error rates of 0.35 for Black speakers and 0.19 for white speakers in a US study {koenecke2020}. A survey of HR professionals using automation or AI reported improvements in time to fill positions {shrm2022}.',
   lens:'Justice and fairness', concept:'AI ethics: fairness and non-discrimination (Topic 5)',
   assume:'The cited results do not quantify error rates for Filipino-accented English; transferability is a classroom assumption.',
   gain:'Employer: voice screening at scale', lose:'Applicants with regional or non-standard accents'},

  /* --- Education --- */
  {id:'R13', v:'education', o:'degree', fx:{E:5},
   because:'Recruitment systems commonly filter candidates using qualification criteria {fuller2021}. A genuinely necessary qualification may help identify job-relevant evidence; the quality effect is a classroom assumption.',
   lens:'Consequences', concept:'Consequences lens: benefits and harms (Topic 2)',
   assume:'The degree is genuinely needed for the job.',
   gain:'Employer: fewer applications to read', lose:''},
  {id:'R14', v:'education', o:'ranking', fx:{F:-10, E:10},
   because:'Research documents qualified candidates excluded by restrictive recruitment criteria {fuller2021}. A Philippine study of job advertisements describes the use of observable characteristics, including education, in screening {sanpascual2005}.',
   lens:'Justice and fairness', concept:'Justice lens: who bears the burden (Topic 2)',
   assume:'No Philippine study measuring school-prestige bias in hiring was found, so this value is hypothetical in direction and size.',
   gain:'Graduates of top-ranked schools; employer: faster filtering', lose:'Qualified graduates of provincial and lower-ranked schools'},

  /* --- Connections --- */
  {id:'R15', v:'connections', o:'noted', fx:{E:5},
   because:'A single-employer study found economic benefits from employee referral networks {fernandez2000}; applying that result to merely noting a referral is an illustrative assumption.',
   lens:'Consequences', concept:'Consequences lens (Topic 2)',
   assume:'Single United States employer.',
   gain:'Employer: cheaper screening', lose:''},
  {id:'R16', v:'connections', o:'fast', fx:{F:-10, E:10},
   because:'The Filipino "backer system" "reproduces inequality", so that "those with merit and cultural capital fail to advance" {maido2021}. People tend to refer people like themselves, which segregates jobs {rubineau2013}. Referrals still cut screening cost {fernandez2000}. Employee referral was the most commonly reported method of filling vacancies among Philippine establishments employing 10 or more workers (76.3%) {psa}. This prevalence does not itself establish discrimination.',
   lens:'Justice and fairness', concept:'Justice lens; virtue lens: integrity in selection (Topic 2)',
   assume:'The Philippine study covers seafaring only.',
   gain:'Applicants with insider connections; employer: faster hiring', lose:'Applicants with merit but no backer'},

  /* --- Human oversight --- */
  {id:'R17', v:'oversight', o:'auto', fx:{A:-20, T:-10, L:-5, E:10},
   because:'"An AI system can never replace ultimate human responsibility and accountability" {unesco2022} (para. 36). Americans oppose AI making final hiring decisions by 71% to 7% {pew2023}. The National Privacy Commission says organisations "shall implement mechanisms to allow for meaningful human intervention" {npc2024}. A survey of HR professionals using automation or AI reported improvements in time to fill positions {shrm2022}.',
   lens:'Duties and rights', concept:'AI ethics: human oversight and determination; overreliance risk (Topic 5)',
   assume:'Survey is of United States adults. The legal weight is small because the Commission\'s text is an advisory.',
   gain:'Employer: fastest processing', lose:'Rejected applicants: no person reviews the decision'},
  {id:'R18', v:'oversight', o:'shortlist', fx:{A:5},
   because:'A human signs off, but recruiters given a wrong algorithmic recommendation ranked the weaker CV first 55.4% of the time {lacroux2022}, and experimental research shows biased AI recommendations can influence human hiring choices {wilson2025}. The gain is therefore small.',
   lens:'Virtue and character', concept:'AI ethics: the rubber-stamp problem (Topic 5)',
   assume:'Experiments with fictional CVs.',
   gain:'Employer: a named person is responsible', lose:''},
  {id:'R19', v:'oversight', o:'all', fx:{A:10, F:5, E:-10},
   because:'Human review keeps responsibility with a person {unesco2022} (para. 36) and can catch errors: 19% of users say their tool overlooked qualified applicants. Meaningful review and correction require staff time and resources.',
   lens:'Duties and rights', concept:'AI ethics: human oversight and determination (Topic 5)',
   assume:'Reviewers have real authority to overturn the AI.',
   gain:'Wrongly rejected applicants', lose:'Recruiters: heavier workload; employer: slower hiring'},

  /* --- Transparency --- */
  {id:'R20', v:'transparency', o:'undisclosed', fx:{T:-10, A:-10, L:-10},
   because:'66% of adults say they would not want to apply to an employer that uses AI in hiring decisions {pew2023}, so hidden use damages trust when discovered. "People should be fully informed when a decision is informed by or is made on the basis of AI algorithms" {unesco2022} (para. 38). Philippine law gives applicants the right to information on automated processes that are the sole basis of a decision {ra10173} (Sec. 11, Sec. 16(c)(6)) and on "the existence of automated decision-making and profiling" {npcirr2016} (Sec. 34(a)(1)).',
   lens:'Duties and rights', concept:'AI ethics: transparency and explainability (Topic 5); privacy: transparency principle (Topic 3)',
   assume:'Applicants eventually learn that AI was used.',
   gain:'Employer: avoids questions about its system', lose:'All applicants: cannot question a decision they do not know about'},
  {id:'R21', v:'transparency', o:'disclosed', fx:{A:5},
   because:'Disclosure meets the duty to inform {unesco2022} (para. 38). Trust is left unchanged: describing how an automated interview works did not improve applicant reactions and can impair them {langer2021}.',
   lens:'Duties and rights', concept:'AI ethics: transparency and explainability (Topic 5)',
   assume:'Small study using a simulated interview.',
   gain:'All applicants: know AI is involved', lose:''},
  {id:'R22', v:'transparency', o:'reasons', fx:{A:10, T:5, L:5, E:-5},
   because:'"Individuals should be able to access the reasons for a decision affecting their rights" {unesco2022} (para. 38), and fairness requires "some avenue for redress of grievances" {acm2018} (1.4). The National Privacy Commission says data subjects must be able to "question and contest automated decisions" {npc2024}. Justifying the process improves applicant reactions {langer2021}. The model assumes that handling appeals requires staff time.',
   lens:'Justice and fairness', concept:'AI ethics: transparency and explainability; ACM Code 1.4 (Topics 2 and 5)',
   assume:'Reasons given are specific enough to be contested.',
   gain:'Rejected applicants: can understand and contest the result', lose:'Recruiters: time spent on explanations and appeals'},

  /* --- Compute --- */
  {id:'R23', v:'compute', o:'large', fx:{S:-20, E:5},
   because:'"Multi-purpose, generative architectures are orders of magnitude more expensive than task-specific systems" in energy {luccioni2024}. Coal supplied 61.9% of Philippine electricity in 2023 {ember2024}, and data-centre demand is set to more than double by 2030 {iea2025}. Software should not be approved if it will "harm the environment" {secode1999} (1.03). The study compares energy and performance across benchmark tasks {luccioni2024}; it does not establish recruitment accuracy.',
   lens:'Consequences', concept:'AI ethics: sustainability (Topic 5); Software Engineering Code, Principle 1 (Topics 2 and 6)',
   assume:'The system runs on the Philippine grid. Energy estimates are benchmark-specific; the assessment-quality adjustment is an illustrative assumption, not a validated hiring-performance gain.',
   gain:'Employer: reads varied CVs with no custom training', lose:'Society and future generations: higher electricity use and emissions'},
  {id:'R24', v:'compute', o:'light', fx:{S:10, E:-5},
   because:'Task-specific smaller models can reduce energy use substantially; performance depends on the task and model suitability {verdadero2025}.',
   lens:'Consequences', concept:'AI ethics: sustainability (Topic 5)',
   assume:'A suitable small model can be built for the employer\'s job types.',
   gain:'Society: lower energy use', lose:'Employer: more setup effort, weaker on unusual applications'}
];

const INTERACTIONS = [
  {id:'I1', pair:['oversight','transparency'], fx:{A:10},
   test:s=>s.oversight==='all' && s.transparency==='reasons',
   ifText:'Human reviews every rejection AND reasons and appeal are given',
   because:'Human oversight policies fail when "people are unable to perform the desired oversight functions" {green2022}. Reviewers can only check a decision whose reasons are recorded {unesco2022} (para. 38), so review and reasons together add more accountability than either alone.',
   lens:'Duties and rights', concept:'AI ethics: human oversight with transparency (Topic 5)',
   assume:'Reviewers read the recorded reasons.',
   gain:'Rejected applicants: reviews are meaningful', lose:''},
  {id:'I2', pair:['traits','transparency'], fx:{F:10},
   test:s=>s.traits==='audit' && s.transparency!=='undisclosed',
   ifText:'Traits collected only to check for bias AND AI use is disclosed (with or without reasons)',
   because:'A bias check needs demographic data {andrus2021}, and "effective remedy should be available against discrimination and biased algorithmic determination" {unesco2022} (para. 29). New York City allows an automated hiring tool only if its bias audit is made public and candidates are notified {nyc_aedt}. A check that stays hidden gives applicants no remedy, so the fairness gain appears only when the process is open.',
   lens:'Justice and fairness', concept:'AI ethics: fairness with transparency (Topic 5)',
   assume:'The employer acts on what the bias check finds.',
   gain:'Groups at risk of bias: findings are visible and acted on', lose:''},
  {id:'I3', pair:['language','oversight'], fx:{F:-10},
   test:s=>s.language==='ai' && s.oversight==='auto',
   ifText:'AI scores English and accent for all AND AI rejects automatically',
   because:'Speech recognition disparities documented in prior research {koenecke2020} may translate into uncorrected screening errors when decisions are fully automated {sheard2025}.',
   lens:'Justice and fairness', concept:'AI ethics: overreliance and fairness (Topic 5)',
   assume:'A human reviewer would catch at least some transcription errors.',
   gain:'', lose:'Applicants with regional accents: errors are never corrected'},
  {id:'I4', pair:['education','connections'], fx:{F:-10},
   test:s=>s.education==='ranking' && s.connections==='fast',
   ifText:'Filtered by school ranking AND referred applicants fast-tracked',
   because:'School filters screen out qualified candidates {fuller2021} and the backer system rewards privileged access {maido2021}. Both favour the same already-advantaged applicants, so together they narrow the pool further.',
   lens:'Justice and fairness', concept:'Justice lens: reinforcing existing inequality (Topics 2 and 5)',
   assume:'Elite schooling and insider connections overlap in the same social groups.',
   gain:'Well-connected graduates of top schools', lose:'First-generation and provincial graduates without connections'},
  {id:'I5', pair:['compute','language'], fx:{S:-10},
   test:s=>s.compute==='large' && s.language==='ai',
   ifText:'Large general-purpose model AND AI scores English and accent for all',
   because:'Energy use differs by orders of magnitude across tasks and model types {luccioni2024}. Running every applicant\'s recorded speech through a large model adds a second heavy workload per person.',
   lens:'Consequences', concept:'AI ethics: sustainability (Topic 5)',
   assume:'Voice scoring is run for every applicant, not only finalists.',
   gain:'', lose:'Society: further electricity use and emissions'}
];

const BASELINE = {traits:'none', physical:'all', salary:'required', pastwork:'portfolio', language:'job',
  education:'degree', connections:'noted', oversight:'shortlist', transparency:'undisclosed', compute:'large'};

const FIXED_PRESETS = [
  {name:'Common practice', desc:'The starting point: a typical setup with little disclosure.', state:BASELINE},
  {name:'Fastest hiring', desc:'The employer\'s interest only: every choice that speeds up screening.', state:{traits:'none', physical:'all', salary:'required', pastwork:'confidential', language:'ai',
    education:'ranking', connections:'fast', oversight:'auto', transparency:'undisclosed', compute:'large'}}
];

/* The four ethical lenses (IS 201 Topic 2). Each has a stated goal; its preset is computed, not hand-picked. */
const LENSES = [
  {name:'Consequences', goal:['F','A','S','P','E','T','L'], goalText:'Highest total across all seven indicators',
   basis:'Consequentialism weighs overall benefits and harms and asks which option gives the best overall outcome.'},
  {name:'Duties and rights', goal:['P','L','A'], goalText:'Highest Privacy + Legal safeguards + Accountability',
   basis:'Deontology stresses duties, rules and rights: respecting applicants\' data rights, obeying the law, and answering for decisions.'},
  {name:'Justice and fairness', goal:['F'], goalText:'Highest Fairness',
   basis:'The justice lens asks how benefits and burdens are distributed and whether some groups are disadvantaged.'},
  {name:'Virtue and character', goal:['T','A'], goalText:'Highest Applicant trust + Accountability',
   basis:'Virtue ethics asks what an honest, responsible professional would do: act so as to deserve trust and own the outcome.'}
];

/* Searches every combination of decisions and returns the one with the highest sum of the given indicators.
   Ties: higher total of all seven indicators wins, then the combination found first (earlier options). */
function optionLabel(v, o){
  const variable = VARIABLES.find(x=>x.k===v);
  return variable.opts.find(x=>x[0]===o)[1];
}

/* The whole model: returns capped scores, raw totals, per-indicator parts, and the fired rules. */
const REFS = {
  agan2025:{cite:'Agan et al., 2025', apa:'Agan, A. Y., Cowgill, B., &amp; Gee, L. K. (2025). Salary history and employer demand: Evidence from a two-sided audit. <i>American Economic Journal: Applied Economics, 17</i>(3), 380–413.', url:'https://doi.org/10.1257/app.20230365'},
  bessen2024:{cite:'Bessen et al., 2024', apa:'Bessen, J., Denk, E., &amp; Meng, C. (2024). Perpetuating wage inequality: Evidence from salary history bans. <i>The Journal of Economic Inequality, 22</i>(3), 709–733.', url:'https://doi.org/10.1007/s10888-023-09610-9'},
  hb9600:{cite:'House Bill No. 9600, 2023', apa:'House Bill No. 9600, Salary Transparency Act, 19th Congress, 2nd Regular Session. (2023). House of Representatives of the Philippines.', url:'https://docs.congress.hrep.online/legisdocs/basic_19/HB09600.pdf'},
  npc2024:{cite:'National Privacy Commission, 2024', apa:'National Privacy Commission. (2024, December 19). <i>NPC Advisory No. 2024-04: Guidelines on the application of Republic Act No. 10173 or the Data Privacy Act of 2012, its implementing rules and regulations, and the issuances of the Commission to artificial intelligence systems processing personal data</i>.', url:'https://privacy.gov.ph/wp-content/uploads/2025/02/Advisory-2024.12.19-Guidelines-on-Artificial-Intelligence-w-SGD.pdf'},
  npcirr2016:{cite:'National Privacy Commission, 2016', apa:'National Privacy Commission. (2016). <i>Implementing rules and regulations of Republic Act No. 10173, known as the "Data Privacy Act of 2012"</i>.', url:'https://privacy.gov.ph/implementing-rules-regulations-data-privacy-act-2012/'},
  nyc_aedt:{cite:'New York City Department of Consumer and Worker Protection, n.d.', apa:'New York City Department of Consumer and Worker Protection. (n.d.). <i>Automated employment decision tools (AEDT)</i>.', url:'https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page'},
  pennswell2007:{cite:'Air Philippines Corporation v. Pennswell, 2007', apa:'<i>Air Philippines Corporation v. Pennswell, Inc.</i>, G.R. No. 172835 (Supreme Court of the Philippines, December 13, 2007).', url:'https://lawphil.net/judjuris/juri2007/dec2007/gr_172835_2007.html'},
  rpc1930:{cite:'Act No. 3815, 1930', apa:'Act No. 3815, The Revised Penal Code. (1930), as amended (including Republic Act No. 10951).', url:'https://lawphil.net/statutes/acts/act1930/act_3815_1930.html'},
  sackett2023:{cite:'Sackett et al., 2023', apa:'Sackett, P. R., Zhang, C., Berry, C. M., &amp; Lievens, F. (2023). Revisiting the design of selection systems in light of new findings regarding the validity of widely used predictors. <i>Industrial and Organizational Psychology, 16</i>(3), 283–300.', url:'https://doi.org/10.1017/iop.2023.24'},
  acm2018:{cite:'ACM, 2018', apa:'Association for Computing Machinery. (2018). <i>ACM code of ethics and professional conduct</i>.', url:'https://www.acm.org/code-of-ethics'},
  andrus2021:{cite:'Andrus et al., 2021', apa:'Andrus, M., Spitzer, E., Brown, J., &amp; Xiang, A. (2021). "What we can\'t measure, we can\'t understand": Challenges to demographic data procurement in the pursuit of fairness. In <i>Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency</i> (pp. 249–260). ACM.', url:'https://doi.org/10.1145/3442188.3445888'},
  bogen2018:{cite:'Bogen &amp; Rieke, 2018', apa:'Bogen, M., &amp; Rieke, A. (2018). <i>Help wanted: An examination of hiring algorithms, equity, and bias</i>. Upturn.', url:'https://www.upturn.org/work/help-wanted/'},
  dastin2018:{cite:'Dastin, 2018', apa:'Dastin, J. (2018, October 10). <i>Amazon scraps secret AI recruiting tool that showed bias against women</i>. Reuters (republished by Euronews).', url:'https://www.euronews.com/2018/10/10/amazon-scraps-secret-ai-recruiting-tool-that-showed-bias-against-women'},
  ember2024:{cite:'Ember, 2024', apa:'Ember. (2024, July 1). <i>Record coal generation share in Indonesia and the Philippines surpasses Poland and China</i>.', url:'https://ember-energy.org/latest-updates/record-coal-generation-share-in-indonesia-and-the-philippines-surpasses-poland-and-china/'},
  fernandez2000:{cite:'Fernandez et al., 2000', apa:'Fernandez, R. M., Castilla, E. J., &amp; Moore, P. (2000). Social capital at work: Networks and employment at a phone center. <i>American Journal of Sociology, 105</i>(5), 1288–1356.', url:'https://doi.org/10.1086/210432'},
  fuller2021:{cite:'Fuller et al., 2021', apa:'Fuller, J. B., Raman, M., Sage-Gavin, E., &amp; Hines, K. (2021). <i>Hidden workers: Untapped talent</i>. Harvard Business School Project on Managing the Future of Work &amp; Accenture.', url:'https://www.hbs.edu/managing-the-future-of-work/research/hidden-workers-untapped-talent'},
  glazko2024:{cite:'Glazko et al., 2024', apa:'Glazko, K., Mohammed, Y., Kosa, B., Potluri, V., &amp; Mankoff, J. (2024). Identifying and improving disability bias in GPT-based resume screening. In <i>Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency</i> (pp. 687–700). ACM.', url:'https://doi.org/10.1145/3630106.3658933'},
  green2022:{cite:'Green, 2022', apa:'Green, B. (2022). The flaws of policies requiring human oversight of government algorithms. <i>Computer Law &amp; Security Review, 45</i>, Article 105681.', url:'https://doi.org/10.1016/j.clsr.2022.105681'},
  hosoda2010:{cite:'Hosoda &amp; Stone-Romero, 2010', apa:'Hosoda, M., &amp; Stone-Romero, E. (2010). The effects of foreign accents on employment-related decisions. <i>Journal of Managerial Psychology, 25</i>(2), 113–132.', url:'https://doi.org/10.1108/02683941011019339'},
  iea2025:{cite:'IEA, 2025', apa:'International Energy Agency. (2025). <i>Energy and AI</i> (World Energy Outlook Special Report).', url:'https://www.iea.org/reports/energy-and-ai'},
  koenecke2020:{cite:'Koenecke et al., 2020', apa:'Koenecke, A., Nam, A., Lake, E., Nudell, J., Quartey, M., Mengesha, Z., Toups, C., Rickford, J. R., Jurafsky, D., &amp; Goel, S. (2020). Racial disparities in automated speech recognition. <i>Proceedings of the National Academy of Sciences, 117</i>(14), 7684–7689.', url:'https://doi.org/10.1073/pnas.1915768117'},
  lacroux2022:{cite:'Lacroux &amp; Martin-Lacroux, 2022', apa:'Lacroux, A., &amp; Martin-Lacroux, C. (2022). Should I trust the artificial intelligence to recruit? Recruiters\' perceptions and behavior when faced with algorithm-based recommendation systems during resume screening. <i>Frontiers in Psychology, 13</i>, Article 895997.', url:'https://doi.org/10.3389/fpsyg.2022.895997'},
  langer2021:{cite:'Langer et al., 2021', apa:'Langer, M., Baum, K., König, C. J., Hähne, V., Oster, D., &amp; Speith, T. (2021). Spare me the details: How the type of information about automated interviews influences applicant reactions. <i>International Journal of Selection and Assessment, 29</i>(2), 154–169.', url:'https://doi.org/10.1111/ijsa.12325'},
  luccioni2024:{cite:'Luccioni et al., 2024', apa:'Luccioni, S., Jernite, Y., &amp; Strubell, E. (2024). Power hungry processing: Watts driving the cost of AI deployment? In <i>Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency</i> (pp. 85–99). ACM.', url:'https://doi.org/10.1145/3630106.3658542'},
  maido2021:{cite:'Maido, 2021', apa:'Maido, M. A. (2021). The Filipino "backer system" in the maritime industry: The privileged access to seafaring jobs. <i>Sociologija. Mintis ir veiksmas, 48</i>(1), 51–70.', url:'https://doi.org/10.15388/SocMintVei.2021.1.31'},
  pew2023:{cite:'Rainie et al., 2023', apa:'Rainie, L., Anderson, M., McClain, C., Vogels, E. A., &amp; Gelles-Watnick, R. (2023, April 20). <i>AI in hiring and evaluating workers: What Americans think</i>. Pew Research Center.', url:'https://www.pewresearch.org/internet/2023/04/20/ai-in-hiring-and-evaluating-workers-what-americans-think/'},
  ra7277:{cite:'Republic Act No. 7277, 1992', apa:'Republic Act No. 7277, Magna Carta for Disabled Persons, as amended by Republic Act Nos. 9442 and 10524. (1992).', url:'https://lawphil.net/statutes/repacts/ra1992/ra_7277_1992.html'},
  ra8371:{cite:'Republic Act No. 8371, 1997', apa:'Republic Act No. 8371, The Indigenous Peoples\' Rights Act of 1997. (1997).', url:'https://lawphil.net/statutes/repacts/ra1997/ra_8371_1997.html'},
  ra9710:{cite:'Republic Act No. 9710, 2009', apa:'Republic Act No. 9710, The Magna Carta of Women. (2009).', url:'https://lawphil.net/statutes/repacts/ra2009/ra_9710_2009.html'},
  ra10173:{cite:'Republic Act No. 10173, 2012', apa:'Republic Act No. 10173, Data Privacy Act of 2012. (2012).', url:'https://lawphil.net/statutes/repacts/ra2012/ra_10173_2012.html'},
  ra10911:{cite:'Republic Act No. 10911, 2016', apa:'Republic Act No. 10911, Anti-Age Discrimination in Employment Act. (2016).', url:'https://lawphil.net/statutes/repacts/ra2016/ra_10911_2016.html'},
  rubineau2013:{cite:'Rubineau &amp; Fernandez, 2013', apa:'Rubineau, B., &amp; Fernandez, R. M. (2013). Missing links: Referrer behavior and job segregation. <i>Management Science, 59</i>(11), 2470–2489.', url:'https://doi.org/10.1287/mnsc.2013.1717'},
  ruffle2015:{cite:'Ruffle &amp; Shtudiner, 2015', apa:'Ruffle, B. J., &amp; Shtudiner, Z. (2015). Are good-looking people more employable? <i>Management Science, 61</i>(8), 1760–1776.', url:'https://doi.org/10.1287/mnsc.2014.1927'},
  sanpascual2005:{cite:'San Pascual, 2005', apa:'San Pascual, M. R. S. (2005). Are you in or out? An inquiry into the source and audience of job advertisements. <i>Plaridel, 2</i>(1), 83–100.', url:'https://doi.org/10.52518/2005.2.1-05msnpscl'},
  secode1999:{cite:'Gotterbarn et al., 1999', apa:'Gotterbarn, D., Miller, K., &amp; Rogerson, S. (1999). Computer Society and ACM approve software engineering code of ethics. <i>Computer, 32</i>(10), 84–88.', url:'https://doi.org/10.1109/MC.1999.796142'},
  sheard2025:{cite:'Sheard, 2025', apa:'Sheard, N. (2025). Algorithm-facilitated discrimination: A socio-legal study of the use by employers of artificial intelligence hiring systems. <i>Journal of Law and Society, 52</i>(2), 269–291.', url:'https://doi.org/10.1111/jols.12535'},
  shrm2022:{cite:'SHRM, 2022', apa:'Society for Human Resource Management. (2022). <i>Fresh SHRM research explores use of automation and AI in HR</i> [Survey summary].', url:'https://www.shrm.org/about/press-room/fresh-shrm-research-explores-use-automation-ai-hr'},
  timming2017:{cite:'Timming, 2017', apa:'Timming, A. R. (2017). The effect of foreign accent on employability: A study of the aural dimensions of aesthetic labour in customer-facing and non-customer-facing jobs. <i>Work, Employment and Society, 31</i>(3), 409–428.', url:'https://doi.org/10.1177/0950017016630260'},
  unesco2022:{cite:'UNESCO, 2022', apa:'UNESCO. (2022). <i>Recommendation on the ethics of artificial intelligence</i>.', url:'https://www.unesco.org/en/legal-affairs/recommendation-ethics-artificial-intelligence'},
  vanhove2014:{cite:'Vanhove &amp; Gordon, 2014', apa:'Vanhove, A., &amp; Gordon, R. A. (2014). Weight discrimination in the workplace: A meta-analytic examination of the relationship between weight and work-related outcomes. <i>Journal of Applied Social Psychology, 44</i>(1), 12–22.', url:'https://doi.org/10.1111/jasp.12193'},
  verdadero2025:{cite:'Verdadero et al., 2025', apa:'Verdadero, L., Drobnjak, I., Bosilkovski, H., Wu, Z., Fischer, E., &amp; Pérez-Ortiz, M. (2025). <i>Smarter, smaller, stronger: Resource-efficient generative AI &amp; the future of digital transformation</i>. UNESCO.', url:'https://unesco.org.uk/site/assets/files/22732/394521eng.pdf'},
  wilson2024:{cite:'Wilson &amp; Caliskan, 2024', apa:'Wilson, K., &amp; Caliskan, A. (2024). Gender, race, and intersectional bias in resume screening via language model retrieval. <i>Proceedings of the AAAI/ACM Conference on AI, Ethics, and Society, 7</i>, 1578–1590.', url:'https://doi.org/10.1609/aies.v7i1.31748'},
  wilson2025:{cite:'Wilson et al., 2025', apa:'Wilson, K., Sim, M., Gueorguieva, A.-M., &amp; Caliskan, A. (2025). <i>No thoughts just AI: Biased LLM hiring recommendations alter human decision making and limit human autonomy</i> [Preprint]. arXiv.', url:'https://doi.org/10.48550/arXiv.2509.04404'},
  yrasuegui2008:{cite:'Yrasuegui v. Philippine Airlines, 2008', apa:'<i>Yrasuegui v. Philippine Airlines, Inc.</i>, G.R. No. 168081 (Supreme Court of the Philippines, October 17, 2008).', url:'https://lawphil.net/judjuris/juri2008/oct2008/gr_168081_2008.html'}
};

const ORIGINAL_LIMITS = [
  'The scores are additive and every indicator starts at 50. Real consequences do not add up this neatly, and a score of 50 is a neutral starting point, not a measurement.',
  'All point values are hypothetical. They are sized in three steps by strength of evidence, not estimated from data.',
  'Most of the empirical evidence comes from the United States and Europe. Local estimates of school-prestige and automated accent-screening effects are not established by the cited studies.',
  'Legal safeguards are illustrative and do not establish legal compliance.',
  'Decisions are treated as independent except for the modeled interactions. Other combinations may also matter.',
  'Environmental sustainability covers electricity for running the model only. It leaves out hardware manufacture, water use and model training.',
  'The model leaves out applicants who cannot apply online at all, the recruiters\' own working conditions, and the quality of the people eventually hired.',
  'The Common practice and Fastest hiring setups are illustrative combinations, not survey findings about Philippine employers. The four lens setups depend on the goal assigned to each lens.'
];


