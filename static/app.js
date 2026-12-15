/* ============================================================
   DATA — verbatim from CV (single source of truth)
   ============================================================ */
const CV = {
  name:"Tamer Saeed", role:"Penetration Testing Engineer", handle:"0xlol",
  contact:{
    email:"tamersaied96@gmail.com", location:"Riyadh",
    linkedin:"https://linkedin.com/in/0xlol", tryhackme:"https://tryhackme.com/p/0XLOL"
  },
  summary:"Penetration tester and bug bounty hunter focused on web, API, and network testing with Burp Suite, Nmap, and Metasploit. Reported account takeover and IDOR issues on HackerOne, and delivered a black-box assessment with 10 findings (top CVSS 9.4). CAPT certified; BSc in Applied AI.",
  education:{
    degree:"BSc Applied Artificial Intelligence",
    org:"Damietta University, New Damietta, Egypt", when:"10/2022 – 06/2026",
    coursework:["Computer Networks","Data Communication","IoT","Embedded Systems","Cryptography"]
  },
  experience:[
    {title:"Bug Bounty & Vulnerability Researcher", org:"HackerOne", when:"01/2026 – Present", bullets:[
      "Found a JWT session cookie replay on trendyol.com that allowed account takeover.",
      "Found an IDOR on demeter-api.trendyol.com: changing the user_id parameter read and modified other users' data."
    ]},
    {title:"Vulnerability Assessment (Black-Box)", org:"University student portal and subdomains (Django 3.0.2)", when:"05/2026", bullets:[
      "Delivered 10 findings: 1 Critical, 4 High, 5 Medium. The top finding was an account takeover at CVSS 9.4.",
      "Wrote the report with CVSS v3.1 scoring, proof of concept, and remediation steps."
    ]},
    {title:"Cybersecurity Analyst (Virtual Experience)", org:"Mastercard via Forage", when:"04/2024", bullets:[
      "Phishing and social engineering awareness simulation."
    ]}
  ],
  training:[
    {title:"Associate Penetration Tester Labs", org:"Hackviser", when:"08/2025 – 10/2025"}
  ],
  findings:[
    {sev:"crit", name:"Account Takeover via JWT Session Cookie Replay", target:"trendyol.com · HackerOne",
     desc:"A valid JWT session cookie could be replayed, allowing account takeover."},
    {sev:"crit", name:"Account Takeover", target:"University student portal · black-box assessment", cvss:"9.4",
     desc:"Top finding of the assessment (10 findings: 1 Critical, 4 High, 5 Medium)."},
    {sev:"high", name:"Stored Cross-Site Scripting (XSS)", target:"University student portal · black-box assessment", cvss:"8.3",
     desc:"Persisted cross-site scripting allowing attacker-controlled script execution within other users' authenticated sessions."},
    {sev:"high", name:"IDOR — Unauthenticated Profile Image Enumeration", target:"University student portal · black-box assessment", cvss:"7.5",
     desc:"Direct object reference permitted unauthenticated mass enumeration of user profile images across the platform."},
    {sev:"high", name:"Unauthenticated API Surface Exposure", target:"University student portal · black-box assessment", cvss:"7.5",
     desc:"Sensitive API endpoints were reachable without authentication, exposing functionality and data to unauthenticated callers."},
    {sev:"high", name:"Absent Server-Side Input Validation", target:"University student portal · black-box assessment", cvss:"7.1",
     desc:"Server-side input validation was absent, leaving endpoints exposed to malformed and malicious input."},
    {sev:"disc", name:"Insecure Direct Object Reference (IDOR)", target:"demeter-api.trendyol.com · HackerOne",
     desc:"Changing the user_id parameter read and modified other users' data."}
  ],
  skills:{
    Core:["Web & API Testing (OWASP Top 10)","Network Testing","Exploitation","Privilege Escalation","OSINT","Reporting","SIEM","SOC Operations","Incident Response","Security Automation (SOAR)","Threat Intelligence","EDR","Detection Engineering","Adversary Emulation"],
    Tools:["Burp Suite","Nmap","Metasploit","SQLMap","Hydra","Gobuster","Wireshark","ELK","Elastic Defend","TheHive","Shuffle","Mythic C2","Fleet Server","T-Pot Honeypots","Docker"],
    Methodologies:["OWASP Top 10","MITRE ATT&CK","Cyber Kill Chain","Reconnaissance","Post-Exploitation","Threat Hunting","Log Analysis","Threat Detection & Response"],
    Languages:["Python","Bash","Linux","Windows","Arabic (native)","English (near-native)"]
  },
  certs:[
    {name:"Certified Associate Penetration Tester (CAPT)", bullets:[
      "Demonstrated penetration testing methodologies, ethical hacking principles, and vulnerability assessment across web and network environments.",
      "Conducted web application and network security testing: XSS, SQL injection, command injection, file inclusion — alongside privilege escalation and system auditing.",
      "Applied OSINT, cryptography fundamentals, and social engineering in penetration testing operations across Linux and Windows environments."
    ]},
    {name:"Google Cybersecurity Professional Certificate", bullets:[
      "Hands-on experience in network security, endpoint protection, incident response, and SIEM/Splunk operations in simulated enterprise environments.",
      "Applied risk management, GRC, threat modeling, and security controls; developed practical skills in Python scripting and SQL for cybersecurity tasks."
    ]}
  ],
  projects:[
    {feat:true, name:"SOClify — SOC-as-a-Service Platform", when:"Graduation Project", url:"https://soclify.vercel.app", bullets:[
      "Self-hosted SOC-as-a-Service across 3 servers.",
      "ELK SIEM, Elastic Defend EDR via Fleet, TheHive, and Shuffle SOAR.",
      "An SSH brute-force alert opens a TheHive case and sends a Telegram message.",
      "Detections were tested and tuned.",
      "Validated detection coverage via adversary emulation mapped to MITRE ATT&CK — SSH brute-force @T1110@, compromised credentials @T1078@, Mythic C2 delivery, HTTPS beaconing, and post-exploitation execution @T1105@ @T1071@ @T1059@ — confirming EDR alerting, host isolation, and automated SOAR case creation fired as designed.",
      "Operated T-Pot honeypots and a threat-intelligence pipeline (MalwareBazaar, URLhaus, OTX, VirusTotal); hardened Linux infrastructure with OOM tuning and automated backup & recovery."
    ]},
    {feat:false, name:"TryHackMe — Offensive Security Practice", when:"", url:"https://tryhackme.com/p/0XLOL", bullets:[
      "Completed Jr Penetration Tester and Web Fundamentals paths: web exploitation, Burp Suite, authentication bypass, file inclusion, SSRF, SQLi, XSS, and command injection.",
      "Rooted real-world-style machines (Mr. Robot, Steel Mountain) practising enumeration, service exploitation, and privilege escalation end-to-end.",
      "Earned 14 badges across web hacking, network exploitation, and offensive fundamentals — ranked in the top 5% of the platform globally."
    ]}
  ]
};

/* ============================================================ */
const screen = document.getElementById('screen');
const input  = document.getElementById('cmd');
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
                          .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const safeUrl = u => /^(https?:|mailto:)/i.test(String(u)) ? u : '#';
const attify = s => esc(s).replace(/@([A-Z]\d{4,5})@/g, '<span class="att">$1</span>')
                          .replace(/→/g,'<span class="cy">→</span>');
const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

function out(html){ const d=document.createElement('div'); d.innerHTML=html; screen.appendChild(d);
  screen.scrollTop = screen.scrollHeight; return d; }
function echo(cmd){ out(`<div class="cmd-echo"><span class="p">0xlol@blackbox</span><span class="u">:~$</span> <span class="c">${esc(cmd)}</span></div>`); }

/* ---------- renderers ---------- */
const R = {
  help(){
    const rows = NAV.map(n=>`  <span class="cy">${n.cmd.padEnd(13)}</span><span class="muted">${n.hint}</span>`).join('\n');
    return `<div class="blk"><div class="line muted">available commands — type one or click the index:</div>
<div class="line">${rows}</div>
<div class="line muted mt8">extras: <span class="cy">clear</span>  <span class="cy">resume</span> (dump everything)  <span class="cy">api</span> (query backend)</div></div>`;
  },
  whoami(){
    return `<div class="blk"><h2 class="sec">whoami <span class="tag">identity</span></h2>
<div class="line"><span class="br">${esc(CV.name)}</span> <span class="muted">//</span> <span class="cy">${esc(CV.role)}</span></div>
<div class="line mt8">${esc(CV.summary)}</div></div>`;
  },
  education(){
    const e=CV.education;
    return `<div class="blk"><h2 class="sec">education <span class="tag">academic</span></h2>
<div class="entry"><div class="h"><span class="title">${esc(e.degree)}</span><span class="when">${esc(e.when)}</span></div>
<div class="org">${esc(e.org)}</div>
<div class="line muted">coursework: ${e.coursework.map(c=>`<span class="chip">${esc(c)}</span>`).join(' ')}</div></div></div>`;
  },
  experience(){
    const items = CV.experience.map(x=>`<div class="entry">
      <div class="h"><span class="title">${esc(x.title)}</span><span class="when">${esc(x.when)}</span></div>
      <div class="org">${esc(x.org)}</div>
      <ul>${x.bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul></div>`).join('');
    return `<div class="blk"><h2 class="sec">experience <span class="tag">field ops</span></h2>${items}</div>`;
  },
  findings(){
    const items = CV.findings.map(f=>`<div class="finding">
      <div class="h"><span class="sev ${esc(f.sev)}">${f.sev==='crit'?'critical':'disclosed'}</span><span class="vname">${esc(f.name)}</span>${f.cvss?`<span class="cvss">CVSS ${esc(f.cvss)}</span>`:''}</div>
      <div class="tgt">target › ${esc(f.target)}</div><p>${esc(f.desc)}</p></div>`).join('');
    return `<div class="blk"><h2 class="sec">findings <span class="tag">disclosed</span></h2>${items}
    <div class="line muted">CVSS scores are from the independent black-box assessment; HackerOne items are listed without a severity or score.</div></div>`;
  },
  skills(){
    const rows = Object.entries(CV.skills).map(([k,v])=>`<div class="skillrow">
      <div class="lab">[${k}]</div><div class="chips">${v.map(s=>`<span class="chip${k==='Core'?' k':''}">${esc(s)}</span>`).join('')}</div></div>`).join('');
    return `<div class="blk"><h2 class="sec">skills <span class="tag">arsenal</span></h2><div class="skills">${rows}</div></div>`;
  },
  certs(){
    const items = CV.certs.map(c=>`<div class="entry"><div class="h"><span class="title">${esc(c.name)}</span></div>
      <ul>${c.bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul></div>`).join('');
    return `<div class="blk"><h2 class="sec">certifications <span class="tag">credentials</span></h2>${items}</div>`;
  },
  projects(){
    const items = CV.projects.map(p=>`<div class="proj ${p.feat?'feat':''}">
      <div class="h"><span class="name">${esc(p.name)}</span><span class="when">${esc(p.when)}</span></div>
      ${p.url?`<a class="url" href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener noreferrer">${esc(p.url.replace('https://',''))} ↗</a>`:''}
      <ul>${p.bullets.map(b=>`<li>${attify(b)}</li>`).join('')}</ul></div>`).join('');
    return `<div class="blk"><h2 class="sec">projects <span class="tag">build log</span></h2>${items}</div>`;
  },
  training(){
    const items = CV.training.map(x=>`<div class="entry">
      <div class="h"><span class="title">${esc(x.title)}</span><span class="when">${esc(x.when)}</span></div>
      <div class="org">${esc(x.org)}</div></div>`).join('');
    return `<div class="blk"><h2 class="sec">training <span class="tag">labs</span></h2>${items}</div>`;
  },
  stats(){
    const n=CV.findings, crit=n.filter(f=>f.sev==='crit').length;
    const maxCvss=Math.max(...n.filter(f=>f.cvss).map(f=>parseFloat(f.cvss)));
    const tools=CV.skills.Tools.length;
    const row=(k,v)=>`<span class="k">${k}</span><span>${esc(v)}</span>`;
    return `<div class="blk contact"><h2 class="sec">stats <span class="tag">telemetry</span></h2><div class="kv">
${row('findings listed',n.length)}${row('critical',crit)}${row('highest cvss',maxCvss.toFixed(1))}
${row('tools',tools)}${row('certs',CV.certs.length)}${row('projects',CV.projects.length)}
</div></div>`;
  },
  contact(){
    const c=CV.contact;
    return `<div class="blk contact"><h2 class="sec">contact <span class="tag">handshake</span></h2>
<div class="kv">
<span class="k">email</span><span><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></span>
<span class="k">location</span><span>${esc(c.location)}</span>
<span class="k">linkedin</span><span><a href="${esc(safeUrl(c.linkedin))}" target="_blank" rel="noopener noreferrer">${esc(c.linkedin.replace('https://',''))}</a></span>
<span class="k">tryhackme</span><span><a href="${esc(safeUrl(c.tryhackme))}" target="_blank" rel="noopener noreferrer">${esc(c.tryhackme.replace('https://',''))}</a></span>
</div></div>`;
  }
};

const NAV = [
  {cmd:"whoami",       fn:"whoami",     hint:"summary"},
  {cmd:"education",    fn:"education",  hint:"academic"},
  {cmd:"experience",   fn:"experience", hint:"field ops"},
  {cmd:"training",     fn:"training",   hint:"labs"},
  {cmd:"findings",     fn:"findings",   hint:"disclosed bugs"},
  {cmd:"skills",       fn:"skills",     hint:"arsenal"},
  {cmd:"certs",        fn:"certs",      hint:"credentials"},
  {cmd:"projects",     fn:"projects",   hint:"build log"},
  {cmd:"stats",        fn:"stats",      hint:"telemetry"},
  {cmd:"contact",      fn:"contact",    hint:"reach out"},
  {cmd:"help",         fn:"help",       hint:"command index"}
];

/* aliases */
const ALIAS = {summary:"whoami", about:"whoami", exp:"experience", work:"experience",
  bugs:"findings", finding:"findings", cert:"certs", certifications:"certs",
  project:"projects", proj:"projects", edu:"education", labs:"training", hackviser:"training", "?":"help", ls:"help", man:"help"};

function run(raw){
  const cmd = raw.trim(); if(!cmd) return;
  echo(cmd);
  const base = cmd.toLowerCase().split(/\s+/)[0];
  const key = ALIAS[base] || base;

  if(key==="clear"){ screen.innerHTML=""; return; }
  if(key==="resume"||key==="cat"){ dumpAll(); return; }
  if(key==="api"){ queryApi(); return; }
  if(key==="sudo"){ out(`<div class="blk line red">[sudo] password for 0xlol: <span class="muted">nice try. you don't get root here.</span></div>`); return; }
  if(key==="nmap"){ out(`<div class="blk line muted">Starting scan against <span class="cy">self</span>...\n22/tcp  open  ssh\n443/tcp open  https <span class="gr">(TLS 1.3)</span>\nHost is up. 1 attack surface: <span class="cy">hire me</span>.</div>`); return; }
  if(key==="exit"||key==="quit"){ out(`<div class="blk line muted">connection to blackbox closed. (refresh to reconnect)</div>`); return; }
  if(R[key]){ out(R[key]()); return; }

  out(`<div class="blk line"><span class="red">command not found:</span> ${esc(base)} <span class="muted">— type</span> <span class="cy">help</span></div>`);
}

function dumpAll(){
  ["whoami","education","experience","training","findings","skills","certs","projects","stats","contact"]
    .forEach(k=>out(R[k]()));
}

async function queryApi(){
  const d = out(`<div class="blk line"><span class="muted">GET</span> <span class="cy">/api/profile</span> <span class="typing"></span></div>`);
  try{
    const r = await fetch('/api/profile', {headers:{'Accept':'application/json'}});
    if(!r.ok) throw 0;
    const j = await r.json();
    d.innerHTML = `<div class="blk"><div class="line gr">200 OK — backend online (Flask)</div>
      <div class="line muted">operator=<span class="cy">${esc(j.handle||CV.handle)}</span> role="${esc(j.role||CV.role)}" findings=${(j.findings||CV.findings).length} skills_core=${(j.skills?.Core||CV.skills.Core).length}</div></div>`;
  }catch(e){
    d.innerHTML = `<div class="blk"><div class="line am">offline mode — no Flask backend on this host.</div>
      <div class="line muted">run <span class="cy">python app.py</span> to bring the API online, or keep browsing (data is embedded).</div></div>`;
  }
  screen.scrollTop = screen.scrollHeight;
}

/* ---------- boot sequence ---------- */
const BOOT = [
  {t:"[ <span class='gr'>OK</span> ] establishing secure channel — TLS 1.3 / AES-256-GCM", d:160},
  {t:"[ <span class='gr'>OK</span> ] mounting operator profile :: <span class='cy'>0xlol@blackbox</span>", d:140},
  {t:"[ <span class='gr'>OK</span> ] loading credentials, findings, build log", d:140},
  {t:"[ <span class='cy'>**</span> ] handshake complete — welcome, operator.", d:220}
];
function banner(){
  out(`<pre class="line banner">
 ████  ██  ██ ██      ██████  ██
██  ██  ████  ██     ██    ██ ██       <span class="muted">TAMER SAEED</span>
██  ██   ██   ██     ██    ██ ██       <span class="br">Penetration Testing Engineer</span>
 ████   ████  ██████  ██████  ██████   <span class="muted">penetration testing · bug bounty</span>
</pre>`);
}
async function boot(){
  if(reduce){ BOOT.forEach(b=>out(`<div class="line muted">${b.t}</div>`)); banner(); out(R.help()); input.focus(); return; }
  for(const b of BOOT){ out(`<div class="line muted">${b.t}</div>`); await sleep(b.d); }
  await sleep(120); banner(); await sleep(150); out(R.help()); input.focus();
}
const sleep = ms => new Promise(r=>setTimeout(r,ms));

/* ---------- wire up ---------- */
const nav = document.getElementById('nav');
NAV.forEach(n=>{ const b=document.createElement('button');
  b.innerHTML=`<span class="cmd">${n.cmd}</span><span class="hint">${n.hint}</span>`;
  b.addEventListener('click',()=>{ run(n.cmd); input.focus(); });
  nav.appendChild(b); });

const history=[]; let hpos=-1;
input.addEventListener('keydown',e=>{
  if(e.key==='Enter'){ const v=input.value; if(v.trim()){history.push(v);hpos=history.length;} run(v); input.value=''; }
  else if(e.key==='ArrowUp'){ if(hpos>0){hpos--;input.value=history[hpos];e.preventDefault();} }
  else if(e.key==='ArrowDown'){ if(hpos<history.length-1){hpos++;input.value=history[hpos];} else {hpos=history.length;input.value='';} }
  else if(e.key==='Tab'){ e.preventDefault(); const v=input.value.trim().toLowerCase();
    if(v){ const m=[...NAV.map(n=>n.cmd),'clear','resume','api'].filter(c=>c.startsWith(v)); if(m.length===1) input.value=m[0]; } }
  else if(e.key==='l'&&e.ctrlKey){ e.preventDefault(); screen.innerHTML=''; }
});
document.querySelector('main').addEventListener('click',e=>{ if(!e.target.closest('a')) input.focus(); });

/* clocks */
const start=Date.now();
function tick(){
  const now=new Date();
  document.getElementById('clock').textContent = now.toTimeString().slice(0,8);
  const u=Math.floor((Date.now()-start)/1000);
  const p=n=>String(n).padStart(2,'0');
  document.getElementById('uptime').textContent=`${p(u/3600|0)}:${p((u/60|0)%60)}:${p(u%60)}`;
}
setInterval(tick,1000); tick();

boot();
