const $ = (s) => document.querySelector(s);
const grid = $("#practical-grid");
const side = $("#side-practicals");
const homeView = $("#home-view");
const detailView = $("#detail-view");

function card(p) {
  const a = document.createElement("a");
  a.className = "practical-card";
  a.href = `#practical-${p.id}`;
  a.innerHTML = `<div class="card-number">${String(p.id).padStart(2,"0")}</div><div class="card-main"><div class="card-kicker">PRACTICAL ${String(p.id).padStart(2,"0")} · ${p.status.toUpperCase()}</div><h3>${p.title}</h3><p>${p.summary}</p></div><div class="card-arrow">↗</div>`;
  return a;
}
function sideLink(p) {
  const a = document.createElement("a");
  a.className = "side-practical";
  a.href = `#practical-${p.id}`;
  a.innerHTML = `<b>${String(p.id).padStart(2,"0")}</b><span>${p.title}</span>`;
  return a;
}
practicals.forEach(p => { grid.appendChild(card(p)); side.appendChild(sideLink(p)); });

function makeSection(section) {
  const el = document.createElement("article");
  el.className = "content-section";
  let html = `<h2>${section.heading}</h2>`;
  if (section.paragraphs) html += section.paragraphs.map(p=>`<p>${p}</p>`).join("");
  if (section.bullets) html += `<ul>${section.bullets.map(x=>`<li>${x}</li>`).join("")}</ul>`;
  if (section.ordered) html += `<ol>${section.ordered.map(x=>`<li>${x}</li>`).join("")}</ol>`;
  if (section.table) html += `<table class="data-table"><tbody>${section.table.map((r,i)=>`<tr>${r.map(c=>i===0?`<td>${c}</td>`:`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  if (section.code) html += `<pre class="code-block"></pre>`;
  el.innerHTML = html;
  if(section.code) el.querySelector("pre").textContent = section.code;
  return el;
}
function render() {
  const match = location.hash.match(/^#practical-(\d+)$/);
  const home = !match;
  homeView.classList.toggle("hidden",!home);
  detailView.classList.toggle("hidden",home);
  document.querySelectorAll(".side-practical").forEach(a=>a.classList.toggle("active",!home && a.getAttribute("href")===location.hash));
  document.querySelector("[data-home-link]").classList.toggle("active",home);
  if(home){ $("#breadcrumb-current").textContent="Overview"; $("#sidebar").classList.remove("open"); return; }
  const p = practicals.find(x=>x.id===Number(match[1]));
  if(!p){location.hash="#home";return;}
  $("#breadcrumb-current").textContent=p.title;
  $("#detail-index").textContent=`PRACTICAL ${String(p.id).padStart(2,"0")} / 08`;
  $("#detail-title").textContent=p.title;
  $("#detail-subtitle").textContent=p.subtitle;
  const content=$("#detail-content");content.innerHTML="";
  if(p.sections.length){p.sections.forEach(s=>content.appendChild(makeSection(s)));}
  else {
    const panel=document.createElement("div");panel.className="content-section placeholder-panel";
    panel.innerHTML=`<strong>Practical content will be added here.</strong><p>This project currently includes the activity title visible in the supplied reference. Upload the official lab manual or share the practical instructions to populate this page accurately, including theory, procedure, code and expected output.</p>`;
    content.appendChild(panel);
  }
  $("#prev-practical").disabled=p.id===1;
  $("#prev-practical").style.opacity=p.id===1?".45":"1";
  $("#next-practical").textContent=p.id===8?"Back to overview":"Next practical →";
  $("#next-practical").onclick=()=>location.hash=p.id===8?"#home":`#practical-${p.id+1}`;
  $("#prev-practical").onclick=()=>{if(p.id>1)location.hash=`#practical-${p.id-1}`;};
  $("#sidebar").classList.remove("open");
}
window.addEventListener("hashchange",render);
$("#mobile-menu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
render();
