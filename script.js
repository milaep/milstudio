/* Mil Studio — page logic (rendering, slideshow, background, form). Edit content in config.js instead. */
/* ===== HELPERS ===== */
const $=s=>document.querySelector(s),C=CONFIG,ext='target="_blank" rel="noopener noreferrer"';
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ===== STATIC CONTENT ===== */
$("#name").textContent=C.name;$("#headline").textContent=C.headline||"";$("#bio").textContent=C.bio;
$("#more").href=C.tiktok;$("#yr").textContent=new Date().getFullYear();
$("#feat").innerHTML=`<div class="thumb feat" id="featbox" role="region" aria-roledescription="carousel" aria-label="Favorite team slideshow"><div class="slides" id="slides" aria-live="off">${C.team.map((s,i)=>`<div class="slide${i?"":" on"}" role="group" aria-roledescription="slide" aria-label="${i+1} of ${C.team.length}" aria-hidden="${i?"true":"false"}">${s.image?`<img src="${esc(s.image)}" alt="${esc(s.title)}" loading="lazy">`:`<i></i><span class="ph">Image ${i+1} · placeholder</span>`}<div class="ov"><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p></div></div>`).join("")}</div><span class="tagt" aria-hidden="true">Favorite team</span><div class="pills" role="group" aria-label="Choose slide">${C.team.length>1?`<button class="pp" id="featpp" type="button" aria-label="Pause slideshow"><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 6v12M15.5 6v12"/></svg><svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg></button>`:""}${C.team.map((s,i)=>`<button class="pl${i?"":" on"}" data-i="${i}" aria-label="Show slide ${i+1}"></button>`).join("")}</div></div>`;
const handle=(C.tiktok.match(/@[A-Za-z0-9._]+/)||["@m1l.aep"])[0];
const followLabel=`${ico("tiktok")}<span>Follow ${esc(handle)}</span>`;
$("#tt").href=C.tiktok;$("#tt").innerHTML=followLabel;
$("#strip").innerHTML=C.projects.map((p,i)=>`<a class="gitem" href="${esc(p.url)}" ${ext} draggable="false" aria-label="Watch edit ${i+1} by ${esc(handle)} on TikTok (opens in a new tab)"><div class="gthumb">${p.thumb?`<img src="${esc(p.thumb)}" alt="" loading="lazy" draggable="false">`:`<span class="gph" aria-hidden="true">${ico("play")}</span>`}</div><span class="gplay" aria-hidden="true">${ico("play")}</span><span class="gby">by ${esc(handle)}</span></a>`).join("");
/* Resources: featured items become large cards, the rest a row of smaller ones */
$("#res-p").textContent=C.resourcesIntro||"";
$("#rgrid").innerHTML=C.resources.map(r=>`<a class="card rcard${r.featured?" big":""}" href="${esc(r.url)}" ${ext}><span class="rmark" aria-hidden="true">${ico(r.icon)}</span><div class="rtop"><span class="rico" aria-hidden="true">${ico(r.icon)}</span>${r.tag?`<span class="rtag">${esc(r.tag)}</span>`:""}</div><h3>${esc(r.title)}</h3><p>${esc(r.desc||"")}</p><span class="rcta">${esc(r.cta||"Open")}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></span></a>`).join("");
/* Closing call to action: follow first, email second */
const CL=C.closing||{};
$("#end-h").textContent=CL.title||"";$("#end-p").textContent=CL.text||"";
$("#end-tt").href=C.tiktok;$("#end-tt").innerHTML=followLabel;
$("#end-mail").href="mailto:"+C.email;$("#end-mail").innerHTML=`${ico("mail")}<span>Email me</span>`;
$("#end-soc").innerHTML=C.socials.filter(x=>x.url!==C.tiktok).map(x=>`<a href="${esc(x.url)}" ${ext}>${ico(x.icon)}<span>${esc(x.label)}</span></a>`).join("")+`<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`;
/* ===== GALLERY SCROLL (buttons, drag, keyboard) ===== */
const strip=$("#strip"),gp=$("#gprev"),gn=$("#gnext");
const gstep=()=>((strip.querySelector(".gitem")||{}).offsetWidth||180)+16;
const gsmooth=reduce?"auto":"smooth";
function navState(){if(!strip)return;const max=strip.scrollWidth-strip.clientWidth-2;gp.disabled=strip.scrollLeft<=2;gn.disabled=strip.scrollLeft>=max}
if(strip&&gp&&gn){
 gp.onclick=()=>strip.scrollBy({left:-gstep()*2,behavior:gsmooth});
 gn.onclick=()=>strip.scrollBy({left:gstep()*2,behavior:gsmooth});
 strip.addEventListener("scroll",navState,{passive:true});
 addEventListener("resize",navState);
 strip.addEventListener("keydown",e=>{const k=e.key;if(k==="ArrowRight"||k==="ArrowLeft"){e.preventDefault();strip.scrollBy({left:(k==="ArrowRight"?1:-1)*gstep(),behavior:gsmooth})}else if(k==="Home"){e.preventDefault();strip.scrollTo({left:0,behavior:gsmooth})}else if(k==="End"){e.preventDefault();strip.scrollTo({left:strip.scrollWidth,behavior:gsmooth})}});
 let dx0=null,sl=0,moved=false;
 strip.addEventListener("pointerdown",e=>{delete strip.dataset.suppress;if(e.pointerType!=="mouse"||e.button!==0)return;dx0=e.clientX;sl=strip.scrollLeft;moved=false});
 strip.addEventListener("pointermove",e=>{if(dx0==null)return;const dx=e.clientX-dx0;
  if(!moved&&Math.abs(dx)>5){moved=true;strip.classList.add("drag");try{strip.setPointerCapture(e.pointerId)}catch{}}
  if(moved){e.preventDefault();strip.scrollLeft=sl-dx}});
 const endDrag=e=>{if(dx0==null)return;const was=moved;dx0=null;moved=false;strip.classList.remove("drag");try{strip.releasePointerCapture(e.pointerId)}catch{}
  if(was){strip.dataset.suppress="1";setTimeout(()=>delete strip.dataset.suppress,350)}};
 strip.addEventListener("pointerup",endDrag);strip.addEventListener("pointercancel",endDrag);strip.addEventListener("lostpointercapture",endDrag);
 addEventListener("blur",()=>endDrag({}));
 strip.addEventListener("click",e=>{if(strip.dataset.suppress){e.preventDefault();e.stopPropagation()}},true);
 navState();
}
/* ===== STATISTICS (edit the numbers in config.js) ===== */
const SIC={
 followers:'<circle cx="9.5" cy="8" r="3.2"/><path d="M4 19c0-3 2.4-4.8 5.5-4.8S15 16 15 19"/><path d="M16.2 5.3a3.2 3.2 0 0 1 0 5.6M17.6 14.6c2 .7 3.2 2.3 3.2 4.4"/>',
 following:'<circle cx="8.6" cy="8" r="3.2"/><path d="M3.4 19c0-3 2.3-4.8 5.2-4.8 1.1 0 2.1.25 2.9.72"/><path d="M14.8 15.6h5.4M18.1 13.3l2.3 2.3-2.3 2.3"/>',
 likes:'<path d="M12 19.6C8.2 17.1 4.8 14.1 4.8 10.7A3.7 3.7 0 0 1 12 8.4a3.7 3.7 0 0 1 7.2 2.3c0 3.4-3.4 6.4-7.2 8.9Z"/>',
 videos:'<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M10.2 9.6v4.8l4.2-2.4-4.2-2.4Z"/>',
 views:'<path d="M2.8 12S6.4 6.6 12 6.6 21.2 12 21.2 12 17.6 17.4 12 17.4 2.8 12 2.8 12Z"/><circle cx="12" cy="12" r="2.5"/>'
};
const shortStat=n=>n==null?"—":n>=1e9?(n/1e9).toFixed(1)+"B":n>=1e6?(n/1e6).toFixed(1)+"M":n>=1e3?(n/1e3).toFixed(1)+"K":String(Math.round(n));
const fullStat=n=>n==null?"—":Math.round(n).toLocaleString("en-US");
/* Every tile counts up once, together, when the section is first seen. */
function countUp(box){
 if(!box)return;
 const els=[...box.querySelectorAll(".n")].filter(e=>e.dataset.v!=="");
 if(!els.length)return;
 if(reduce){els.forEach(e=>{e.textContent=shortStat(+e.dataset.v)});return}
 /* The final value is already in the DOM, so a throttled or missing frame never leaves a wrong number. */
 const t0=performance.now(),dur=1100;
 const tick=t=>{
  const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);
  els.forEach((el,i)=>{const v=+el.dataset.v;el.textContent=shortStat(p<1?v*e:v)});
  if(p<1)requestAnimationFrame(tick);
 };
 requestAnimationFrame(tick);
}
/* Number pop-in (transitions.dev): changed digits swap on a drum; shared leading characters stay still. */
function popDigits(el,str){
 const cur=el.textContent.replace(/\s+/g,"");
 if(reduce||cur===str||!cur){el.textContent=str;return}
 let same=0;while(same<cur.length&&same<str.length&&cur[same]===str[same])same++;
 el.classList.add("t-digit-group");el.classList.remove("is-animating");el.replaceChildren();
 [...str].forEach((ch,i)=>{
  const fresh=document.createElement("span");fresh.className="t-digit";fresh.textContent=ch;
  if(i<same||!/\d/.test(ch)){fresh.dataset.same="";el.appendChild(fresh);return}
  const slot=document.createElement("span");slot.className="t-digit-slot";
  const fromEnd=str.length-1-i;if(fromEnd===1)slot.dataset.stagger="1";else if(fromEnd===0)slot.dataset.stagger="2";
  const oldCh=cur[cur.length-(str.length-i)];
  if(oldCh&&/\d/.test(oldCh)){const old=document.createElement("span");old.className="t-digit-old";old.setAttribute("aria-hidden","true");old.textContent=oldCh;slot.appendChild(old)}
  slot.appendChild(fresh);el.appendChild(slot);
 });
 void el.offsetHeight;el.classList.add("is-animating");
}
/* Start on load when the tiles are already on screen, otherwise the moment they scroll in. */
function startCount(box){
 if(!box||box.dataset.counted)return;
 box.dataset.counted="1";
 const r=box.getBoundingClientRect();
 if(r.top<innerHeight&&r.bottom>0){countUp(box);return}
 if(!("IntersectionObserver"in window)){countUp(box);return}
 const io=new IntersectionObserver((es,o)=>es.forEach(en=>{if(en.isIntersecting){o.disconnect();countUp(box)}}),{threshold:.2});
 io.observe(box);
}
/* ===== STATS CHARTS (data from stats/history.js, made by scripts/tiktok-export.mjs) ===== */
const DAY=864e5,MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function history(key){
 return((C.stats||{}).history||[]).filter(h=>h&&h[key]!=null).map(h=>({t:Date.parse(h.date),v:+h[key]})).filter(p=>!isNaN(p.t)&&isFinite(p.v)).sort((a,b)=>a.t-b.t);
}
/* Long daily series are grouped per week so a year reads as a trend, not noise. */
/* Views add up per week; follower counts are averaged. */
function weekly(P,add){
 if(P.length<=120)return P;const out=[];
 for(let i=0;i<P.length;i+=7){const w=P.slice(i,i+7),t=w.reduce((s,p)=>s+p.v,0);out.push({t:w[w.length-1].t,v:add?t:t/w.length})}
 return out;
}
const RANGES=[{d:7,label:"Week"},{d:30,label:"Month"},{d:365,label:"Year"}];
const inRange=(H,days)=>{const end=H[H.length-1].t;return H.filter(p=>p.t>end-days*DAY)};
const sum=P=>P.reduce((s,p)=>s+p.v,0);
/* Big number per card for the chosen range: views added up, viewers averaged per day, followers now. */
const CARDS={
 views:{label:"Views",big:P=>sum(P),add:true},
 viewers:{label:"Daily viewers",big:P=>sum(P)/P.length},
 followers:{label:"Followers",big:P=>P[P.length-1].v}
};
const fmtDate=t=>{const d=new Date(t);return`${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`};
/* Draws one chart into `box` and wires the hover readout (date and exact value under the pointer). */
function drawChart(box,H,days,add){
 const raw=inRange(H,days),P=weekly(raw,add),wk=P!==raw;if(P.length<2){box.innerHTML="";return}
 const W=600,Ht=180,t0=P[0].t,t1=P[P.length-1].t,vs=P.map(p=>p.v);let lo=Math.min(...vs),hi=Math.max(...vs);
 const pad=(hi-lo||hi*.05||1)*.12;lo=Math.max(0,lo-pad);hi+=pad;
 const X=t=>(t-t0)/(t1-t0||1)*W,Y=v=>Ht-(v-lo)/(hi-lo)*Ht,pts=P.map(p=>[X(p.t),Y(p.v)]);
 /* Smooth line through every point (Catmull-Rom as cubic Béziers). */
 let d=`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
 for(let i=0;i<pts.length-1;i++){const a=pts[i-1]||pts[i],b=pts[i],c=pts[i+1],e=pts[i+2]||c;
  d+=`C${(b[0]+(c[0]-a[0])/6).toFixed(1)} ${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)} ${(c[1]-(e[1]-b[1])/6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`}
 const grid=[0,.5,1].map(f=>`<span class="cy" style="top:${(1-f)*100}%">${shortStat(lo+(hi-lo)*f)}</span>`).join("");
 /* Day labels for a week or month, month labels for a year, thinned to at most six. */
 const ticks=[];
 if(days<=7)P.forEach(p=>ticks.push({t:p.t,l:`${MON[new Date(p.t).getMonth()]} ${new Date(p.t).getDate()}`}));
 else if(days<=31)for(let t=t0;t<=t1;t+=7*DAY)ticks.push({t,l:`${MON[new Date(t).getMonth()]} ${new Date(t).getDate()}`});
 else{const m=new Date(t0);m.setDate(1);m.setHours(0,0,0,0);for(m.setMonth(m.getMonth()+1);m.getTime()<=t1;m.setMonth(m.getMonth()+1))ticks.push({t:m.getTime(),l:MON[m.getMonth()]})}
 const shift=x=>x<6?0:x>94?-100:-50;
 const step=Math.ceil(ticks.length/6)||1,xl=ticks.filter((_,i)=>i%step===0).map(k=>{const x=X(k.t)/W*100;return`<span style="left:${x}%;transform:translateX(${shift(x)}%)">${k.l}</span>`}).join("");
 const end=pts[pts.length-1];
 box.innerHTML=`<div class="cplot"><svg viewBox="0 0 ${W} ${Ht}" preserveAspectRatio="none" aria-hidden="true"><path class="ca" d="${d}L${W} ${Ht}L0 ${Ht}Z"/><path class="cl" d="${d}"/></svg><i class="cdot" style="left:${end[0]/W*100}%;top:${end[1]/Ht*100}%"></i><div class="ctip" aria-hidden="true"><span></span><b></b></div>${grid}</div><div class="cx">${xl}</div>`;
 const plot=box.querySelector(".cplot"),dot=plot.querySelector(".cdot"),tip=plot.querySelector(".ctip");
 const at=i=>{const x=pts[i][0]/W*100,y=pts[i][1]/Ht*100;dot.style.left=x+"%";dot.style.top=y+"%";
  tip.style.left=x+"%";tip.style.top=y+"%";tip.style.transform=`translate(${shift(x)}%,calc(-100% - 12px))`;
  tip.firstChild.textContent=(wk?"Week to ":"")+fmtDate(P[i].t)+(wk&&!add?" · average":"");tip.lastChild.textContent=fullStat(P[i].v)};
 plot.onpointermove=e=>{const r=plot.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W;let i=0;
  pts.forEach((p,j)=>{if(Math.abs(p[0]-x)<Math.abs(pts[i][0]-x))i=j});at(i);plot.classList.add("hov")};
 plot.onpointerleave=()=>{plot.classList.remove("hov");dot.style.left=end[0]/W*100+"%";dot.style.top=end[1]/Ht*100+"%"};
}
function renderStats(){
 const S=C.stats||{},box=$("#stats"),rbox=$("#srange");if(!box)return;
 const foot=`<p class="stat-foot">${S.updated?`<span>Updated ${esc(S.updated)}</span>`:""}${S.profile?`<a href="${esc(S.profile)}" ${ext}>View TikTok profile<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></a>`:""}</p>`;
 /* Views when the export has them, otherwise TikTok's daily viewers; then followers. */
 const vk=history("views").length>=3?"views":"viewers";
 const ms=[vk,"followers"].map(k=>({k,H:history(k)})).filter(m=>m.H.length>=3);
 if(!ms.length){ /* No chart data yet: plain tiles from config.js */
  const items=(S.items||[]).filter(i=>i&&i.label);
  box.innerHTML=items.map(i=>`<div class="stat"><span class="k">${esc(i.label)}</span><span class="n" data-v="${i.value==null?"":esc(i.value)}" title="${esc(fullStat(i.value))}">${shortStat(i.value)}</span></div>`).join("")+foot;
  startCount(box);return;
 }
 const span=Math.max(...ms.map(m=>(m.H[m.H.length-1].t-m.H[0].t)/DAY)),rs=RANGES.filter((r,i)=>i===0||span>=RANGES[i-1].d*1.5);
 let cur=rs[rs.length-1];
 if(rbox&&rs.length>1)rbox.innerHTML=`<div class="cr" role="group" aria-label="Time range">${rs.map(r=>`<button type="button" data-d="${r.d}">${r.label}</button>`).join("")}</div>`;
 box.innerHTML=ms.map(m=>`<div class="chart t-resize" data-k="${m.k}"><div class="ctop"><span class="k">${CARDS[m.k].label}</span><span class="n" data-v=""></span></div><div class="cbody"></div></div>`).join("")+foot;
 /* Card resize (transitions.dev): a range with too few points draws no chart, so the card changes height.
    Pin the old height, render, then let .t-resize tween to the new one and hand back to auto at the end. */
 const resize=(el,render)=>{
  const h0=el.offsetHeight;el.style.height="";render();
  const h1=el.offsetHeight;if(reduce||h0===h1){el.classList.remove("resizing");return}
  el.classList.add("resizing");el.style.height=h0+"px";void el.offsetHeight;el.style.height=h1+"px";
  el.ontransitionend=e=>{if(e.target===el&&e.propertyName==="height"){el.style.height="";el.classList.remove("resizing")}};
 };
 const draw=first=>{
  ms.forEach(m=>{
   const el=box.querySelector(`.chart[data-k="${m.k}"]`),v=CARDS[m.k].big(inRange(m.H,cur.d));
   const n=el.querySelector(".n");n.dataset.v=v;n.title=fullStat(v);if(!first)popDigits(n,shortStat(v));
   const paint=()=>drawChart(el.querySelector(".cbody"),m.H,cur.d,CARDS[m.k].add);
   first?paint():resize(el,paint);
  });
  document.querySelectorAll("#srange [data-d]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.d===cur.d));
 };
 document.querySelectorAll("#srange [data-d]").forEach(b=>b.onclick=()=>{cur=rs.find(r=>r.d===+b.dataset.d);draw(false)});
 draw(true);startCount(box);
}
renderStats();
/* Follower count as proof next to the follow buttons (latest export, else the manual number) */
(()=>{const h=history("followers"),m=((C.stats||{}).items||[]).find(i=>i&&i.icon==="followers");
 const n=h.length?h[h.length-1].v:m&&m.value,p=$("#proof"),loc=C.location?esc(C.location):"";
 if(n==null){if(loc){p.textContent="Editing from "+C.location;p.hidden=false}return}
 p.innerHTML=`<b>${shortStat(n)}</b> followers on TikTok${loc?`, editing from ${loc}`:""}`;p.hidden=false;
 $("#end-p").insertAdjacentHTML("beforebegin",`<p class="end-n"><b>${shortStat(n)}</b> people already follow along</p>`)})();
/* ===== NAV + REVEAL ===== */
/* Dynamic Island header: shrinks into a compact pill after scrolling, a raised pill marks the
   section you are reading, and on mobile the island grows downward into the menu. */
const isl=$("#island"),bg=$("#burger"),nl=$("#nl"),ind=$("#nlind"),navA=[...nl.querySelectorAll("a")];
const secs=navA.map(a=>document.getElementById(a.hash.slice(1))).filter(Boolean);
const COMPACT_AT=120;
function setOpen(o){isl.classList.toggle("open",o);bg.setAttribute("aria-expanded",o);bg.setAttribute("aria-label",o?"Close menu":"Open menu")}
bg.onclick=()=>setOpen(!isl.classList.contains("open"));
document.addEventListener("click",e=>{if(isl.classList.contains("open")&&!isl.contains(e.target))setOpen(false)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&isl.classList.contains("open")){setOpen(false);bg.focus()}});
let curSec=null,navTick=false,navLock=false,lockT=0,placed=false;
function moveInd(){
 const a=navA.find(x=>x.hash.slice(1)===curSec);
 if(!a){ind.style.opacity=0;return}
 /* First placement snaps into position instead of sliding in from the left edge. */
 if(!placed){ind.style.transition="none";requestAnimationFrame(()=>requestAnimationFrame(()=>ind.style.transition=""));placed=true}
 ind.style.width=a.offsetWidth+"px";ind.style.transform=`translateX(${a.offsetLeft}px)`;ind.style.opacity=1;
}
function setCur(id){
 if(id===curSec)return;curSec=id;
 navA.forEach(a=>a.hash.slice(1)===id?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"));
 moveInd();
}
/* Clicking a link moves the pill straight there, and holds it while the page scrolls past the
   sections in between, so it no longer hops through every section on the way. */
function releaseLock(){clearTimeout(lockT);lockT=setTimeout(()=>{navLock=false},160)}
navA.forEach(a=>a.addEventListener("click",()=>{setOpen(false);navLock=true;setCur(a.hash.slice(1));releaseLock()}));
function navUpdate(){
 navTick=false;
 isl.classList.toggle("compact",scrollY>COMPACT_AT);
 const line=innerHeight*.35;let id=null;
 secs.forEach(s=>{if(s.getBoundingClientRect().top<=line)id=s.id});
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)id=secs[secs.length-1].id;
 if(!navLock)setCur(id);
}
addEventListener("scroll",()=>{if(navLock)releaseLock();if(!navTick){navTick=true;requestAnimationFrame(navUpdate)}},{passive:true});
addEventListener("resize",moveInd);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(moveInd);
navUpdate();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv:not(.in)").forEach(el=>io.observe(el));
/* ===== FAVORITE TEAM SLIDESHOW =====
   Auto-advances every 5 s. It pauses while hovered or focused, stops for good once the visitor picks a
   slide or presses pause, never autoplays under reduced motion, and announces slides only when paused. */
const fb=$("#featbox"),slideBox=$("#slides"),pp=$("#featpp"),sls=fb?[...fb.querySelectorAll(".slide")]:[],pls=fb?[...fb.querySelectorAll(".pl")]:[];let fi=0,ft,paused=reduce;
function go(n){if(!sls.length)return;fi=(n+sls.length)%sls.length;sls.forEach((s,i)=>{s.classList.toggle("on",i===fi);s.setAttribute("aria-hidden",i!==fi)});pls.forEach((p,i)=>{p.classList.toggle("on",i===fi);i===fi?p.setAttribute("aria-current","true"):p.removeAttribute("aria-current")})}
function stopAuto(){clearInterval(ft)}
function play(){stopAuto();if(!paused&&sls.length>1&&!document.hidden)ft=setInterval(()=>{if(!fb.contains(document.activeElement)&&!fb.matches(":hover"))go(fi+1)},5000)}
function setPaused(v){paused=v;if(pp){pp.classList.toggle("paused",v);pp.setAttribute("aria-label",v?"Play slideshow":"Pause slideshow")}if(slideBox)slideBox.setAttribute("aria-live",v?"polite":"off");play()}
if(fb){
 pls.forEach(p=>p.onclick=()=>{go(+p.dataset.i);setPaused(true)});
 if(pp)pp.onclick=()=>setPaused(!paused);
 fb.onclick=e=>{if(!e.target.closest(".pl,.pp")){go(fi+1);setPaused(true)}};
 fb.addEventListener("mouseenter",stopAuto);
 fb.addEventListener("mouseleave",()=>{if(!fb.contains(document.activeElement))play()});
 fb.addEventListener("focusin",stopAuto);
 fb.addEventListener("focusout",e=>{if(!fb.contains(e.relatedTarget))play()});
 document.addEventListener("visibilitychange",play);
 go(0);setPaused(paused);
}
