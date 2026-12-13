// Shared content for all redesign versions, plus the version switcher.
{
const S='https://sanjayvonk.github.io';
window.SITE={
 projects:[
  {yr:'2025',t:'Risk control for teams of agents',d:'Calibrating each agent on its own can miss risk that only appears when they act together. I developed a system-level controller and tested it on drones navigating among pedestrians.',side:'Working paper',links:[['Interactive page',S+'/multi_agent_risk_control/'],['Paper',S+'/docs/MultiAgentRiskControl.pdf']]},
  {yr:'2024',t:'Brain tumour segmentation with calibrated uncertainty',d:'A U-Net segments glioma sub-regions on MRI, and conformal risk control bounds how much tumour goes undetected. The 3D viewer shows where the model is unsure, including a lesion the segmentation misses but the uncertainty flags.',side:'Turing Honours Award, best ML project · TMDL ’24',links:[['3D viewer',S+'/brain-tumour/'],['Paper',S+'/docs/Enhancing_Tumor_Segmentation_using_Conformal_Prediction.pdf']]},
  {yr:'2026',t:'When should an agent ask what you meant?',d:'With G-Research: evaluations of when an agent should route an ambiguous instruction and when it should ask the user.',side:'In progress',links:[]},
  {yr:'2026',t:'Risk-controlled autonomy across decision systems',d:'Online accept-or-defer policies benchmarked in six held-out experiments, from digit recognition and chest X-rays to intent routing, including drift and sparse feedback.',side:'Manuscript in preparation',links:[]},
  {yr:'2026',t:'Learning when to stop: earlier alarms for vaccine safety',d:'An anytime-valid monitor that learns how to spread its evidence across 13 adverse-event streams. In a retrospective simulation calibrated to the Oxford–AstraZeneca rollout, it raised an alarm after about 0.63 million vaccinations, or about 2.6 million with a conservative reporting-lag adjustment: roughly half the 5–5.5 million exposures before Europe’s first major pause.',side:'Graduate Seminar, St Peter’s College, Oxford',links:[['Paper',S+'/docs/learning_when_to_stop.pdf']]}
 ],
 papers:[
  ['Distribution-free risk control for multi-agent decision systems','Working paper, 2025',S+'/docs/MultiAgentRiskControl.pdf'],
  ['Enhancing tumour segmentation using conformal prediction','TMDL ’24',S+'/docs/Enhancing_Tumor_Segmentation_using_Conformal_Prediction.pdf'],
  ['Conditional coverage in conformal prediction','Manuscript in preparation',S+'/docs/Conditional_Coverage_Conformal_Paper.pdf'],
  ['Online risk control for multi-turn LLM assistants','Manuscript in preparation','']
 ],
 cv:[
  ['University of Oxford','MSc Statistical Science, St Peter’s College · 2026–2027'],
  ['Erasmus University Rotterdam','BSc Econometrics and Operations Research, 8.19/10 · Honours student (HonEURs) · 2021–2026'],
  ['Research assistant, Erasmus University','Machine learning for U.S. equity returns with Dr Onno Kleen · 2025–2026'],
  ['Teaching assistant, Machine Learning in Econometrics','Graduate lectures and notebooks on conformal prediction · 2025'],
  ['Quantitative research intern, MyArtBroker','Online learning to calibrate art price intervals · 2024–2025'],
  ['Quantitative research intern, Velador Associates','U.S. Treasury signals and portfolio optimisation · 2024']
 ],
 cvUrl:S+'/docs/CVs/CV.pdf',
 email:'sanjay.vonk@stats.ox.ac.uk'
};
const lk=l=>l.map(([n,u])=>`<a href="${u}">${n}</a>`).join('');
window.renderSite=()=>{
 const $=id=>document.getElementById(id);
 if($('projects'))$('projects').innerHTML=SITE.projects.map(p=>`<article class="proj"><div class="yr">${p.yr}</div><div><h3>${p.t}</h3><p>${p.d}</p></div><div class="side">${lk(p.links)}<div>${p.side}</div></div></article>`).join('');
 if($('papers-list'))$('papers-list').innerHTML=SITE.papers.map(([t,s,u])=>`<div class="pub"><b>${t}</b><span>${s}${u?` · <a href="${u}">PDF</a>`:''}</span></div>`).join('');
 if($('cv-list'))$('cv-list').innerHTML=SITE.cv.map(([a,b])=>`<div class="row"><b>${a}</b><span>${b}</span></div>`).join('');
};
// version switcher (demo only)
const vs=[['index.html','Field'],['v4.html','Airspace'],['v7.html','Evidence'],['v9.html','Ask first'],['v16.html','Morph']];
const here=location.pathname.split('/').pop()||'index.html';
const bar=document.createElement('div');
bar.setAttribute('style','position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:99;display:flex;gap:4px;padding:5px;background:#111;border-radius:999px;font:600 13px/1 system-ui,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.3);max-width:calc(100vw - 24px);overflow-x:auto');
bar.innerHTML=vs.map(([f,n])=>`<a href="${f}" style="padding:9px 14px;border-radius:999px;text-decoration:none;white-space:nowrap;color:${f===here?'#111':'#eee'};background:${f===here?'#fff':'transparent'}">${n}</a>`).join('');
addEventListener('DOMContentLoaded',()=>document.body.appendChild(bar));
}
