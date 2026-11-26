const $ = (s) => document.querySelector(s);
const frame = $("#siteFrame");
let items = [], selectedId = null, zoom = 100, project = {name:"Projeto sem título",visibility:"public",bg:"#ffffff",font:"Inter, Arial, sans-serif",radius:12};
let idCounter = 0;
const defaults = {
 heading:{text:"Crie algo incrível.",size:38,color:"#202435"},
 text:{text:"Este é o começo do seu próximo projeto. Personalize tudo do seu jeito.",size:16,color:"#687084"},
 button:{text:"Saiba mais",size:14,color:"#ffffff"},
 image:{text:"▧  Adicione sua imagem aqui",size:18,color:"#7375a2"},
 card:{text:"Título do card\\nAdicione uma descrição para apresentar sua ideia.",size:18,color:"#30364a"},
 divider:{text:"",size:1,color:"#dfe2ea"},spacer:{text:"",size:20,color:"#ffffff"},
 video:{text:"▶",size:30,color:"#ffffff"}
};
function addItem(type, textOverride){
 const d=defaults[type]; const item={id:++idCounter,type,text:textOverride??d.text,size:d.size,color:d.color,align:type==="heading"?"center":"left",padding:8,shadow:false,glow:false,fade:false};
 items.push(item); selectedId=item.id; render(); return item;
}
function render(){
 frame.innerHTML="";
 frame.style.background=project.bg;frame.style.fontFamily=project.font;frame.style.borderRadius=project.radius+"px";
 if(!items.length){frame.innerHTML='<div class="empty-state"><div class="empty-icon">✦</div><h2>Seu site começa aqui.</h2><p>Adicione elementos pelo painel ao lado ou aplique um estilo pronto.</p><button class="btn primary" id="emptyAdd">Adicionar título + texto</button></div>';$("#emptyAdd").onclick=starter; }
 items.forEach(item=>{
  const el=document.createElement("div");el.className="canvas-item "+item.type+(selectedId===item.id?" selected":"");
  el.dataset.id=item.id;el.style.color=item.color;el.style.fontSize=item.size+"px";el.style.textAlign=item.align;el.style.padding=item.padding+"px";
  if(item.shadow)el.classList.add("fx-shadow");if(item.glow)el.classList.add("fx-glow");if(item.fade)el.classList.add("fx-fade");
  if(item.type==="heading"){const h=document.createElement("h1");h.textContent=item.text;el.append(h)}
  else if(item.type==="text"){const p=document.createElement("p");p.textContent=item.text;el.append(p)}
  else if(item.type==="button"){el.textContent=item.text;el.setAttribute("role","button")}
  else if(item.type==="card"){el.textContent=item.text;el.style.borderRadius="14px";el.style.background="#f2f3f9"}
  else if(item.type==="divider"||item.type==="spacer"){el.textContent="";if(item.type==="divider")el.style.background=item.color;else el.style.height=Math.max(30,item.size)+"px"}
  else if(item.type==="image"){el.textContent=item.text;el.style.background="#e9eafa"}
  else if(item.type==="video"){el.textContent=item.text;el.style.background="#22283a"}
  el.addEventListener("click",e=>{e.stopPropagation();selectedId=item.id;render()});frame.append(el);
 });
 $("#topProjectName").textContent=project.name;
 $("#selectionStatus").textContent=selectedId?"Elemento selecionado":"Nenhum elemento selecionado";
 renderLayers();syncInspector();
}
function selected(){return items.find(x=>x.id===selectedId)}
function renderLayers(){
 $("#layersList").innerHTML="";
 [...items].reverse().forEach(item=>{const b=document.createElement("button");b.className="layer"+(selectedId===item.id?" active":"");b.textContent=(item.type==="heading"?"Tt ":item.type==="text"?"¶ ":item.type==="button"?"▭ ":"▤ ")+(item.text||item.type).slice(0,25);b.onclick=()=>{selectedId=item.id;render()};$("#layersList").append(b)});
}
function syncInspector(){
 const item=selected();$("#pageProperties").hidden=!!item;$("#elementProperties").hidden=!item;
 $("#inspectorTitle").textContent=item?"Elemento":"Página";
 if(item){$("#contentInput").value=item.text;$("#textColor").value=item.color;$("#textColorText").textContent=item.color;$("#fontSize").value=item.size;$("#fontSizeText").textContent=item.size+"px";$("#paddingSize").value=item.padding;$("#shadowEffect").checked=item.shadow;$("#glowEffect").checked=item.glow;$("#fadeEffect").checked=item.fade;document.querySelectorAll("[data-align]").forEach(b=>b.classList.toggle("active",b.dataset.align===item.align))}
 else{$("#bgColor").value=project.bg;$("#bgColorText").textContent=project.bg;$("#fontFamily").value=project.font;$("#roundness").value=project.radius}
}
function updateSelected(key,value){const item=selected();if(!item)return;item[key]=value;render()}
function starter(){items=[];addItem("heading","Seu próximo projeto começa aqui.");addItem("text","Use este espaço para apresentar sua ideia ao mundo.");addItem("button","Começar agora");selectedId=null;render()}
document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>addItem(b.dataset.add));
$("#starterBtn").onclick=starter;
$("#contentInput").oninput=e=>{const i=selected();if(i){i.text=e.target.value;const el=frame.querySelector(`[data-id="${i.id}"]`);if(el){if(i.type==="heading")el.querySelector("h1").textContent=i.text;else if(i.type==="text")el.querySelector("p").textContent=i.text;else el.textContent=i.text}renderLayers()}};
$("#textColor").oninput=e=>{updateSelected("color",e.target.value);$("#textColorText").textContent=e.target.value};
$("#fontSize").oninput=e=>{updateSelected("size",+e.target.value);$("#fontSizeText").textContent=e.target.value+"px"};
$("#paddingSize").oninput=e=>updateSelected("padding",+e.target.value);
$("#shadowEffect").onchange=e=>updateSelected("shadow",e.target.checked);
$("#glowEffect").onchange=e=>updateSelected("glow",e.target.checked);
$("#fadeEffect").onchange=e=>updateSelected("fade",e.target.checked);
document.querySelectorAll("[data-align]").forEach(b=>b.onclick=()=>updateSelected("align",b.dataset.align));
$("#deleteElement").onclick=()=>{items=items.filter(i=>i.id!==selectedId);selectedId=null;render()};
$("#bgColor").oninput=e=>{project.bg=e.target.value;$("#bgColorText").textContent=e.target.value;render()};
$("#fontFamily").onchange=e=>{project.font=e.target.value;render()};
$("#roundness").oninput=e=>{project.radius=+e.target.value;render()};
$("#zoomIn").onclick=()=>{zoom=Math.min(125,zoom+5);frame.style.transform=`scale(${zoom/100})`;$("#zoomLabel").textContent=zoom+"%"};
$("#zoomOut").onclick=()=>{zoom=Math.max(70,zoom-5);frame.style.transform=`scale(${zoom/100})`;$("#zoomLabel").textContent=zoom+"%"};
$("#desktopView").onclick=()=>{frame.classList.remove("mobile");$("#desktopView").classList.add("active");$("#mobileView").classList.remove("active")};
$("#mobileView").onclick=()=>{frame.classList.add("mobile");$("#mobileView").classList.add("active");$("#desktopView").classList.remove("active")};
document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===t));$("#elementsPanel").hidden=t.dataset.panel!=="elements";$("#layersPanel").hidden=t.dataset.panel!=="layers"});
document.querySelectorAll(".visibility").forEach(v=>v.onclick=()=>{document.querySelectorAll(".visibility").forEach(x=>x.classList.remove("selected"));v.classList.add("selected")});
document.querySelectorAll("[data-preset]").forEach(b=>b.onclick=()=>{
 const preset=b.dataset.preset;
 if(preset==="hero"){project.bg="#ffffff";items=[];addItem("heading","Design que acompanha suas ideias.");addItem("text","Crie experiências digitais com liberdade e personalidade.");addItem("button","Conheça o projeto");items.forEach(i=>{if(i.type==="heading")i.align="center";if(i.type==="text")i.align="center"})}
 if(preset==="dark"){project.bg="#171b2a";items.forEach(i=>{i.color=i.type==="button"?"#ffffff":"#f4f5ff"})}
 if(preset==="gradient"){project.bg="#eeeaff";items.forEach(i=>{if(i.type==="heading")i.color="#5946c9"})}
 selectedId=null;render();
});
function openSave(){ $("#projectName").value=project.name==="Projeto sem título"?"":project.name;$("#saveDialog").showModal()}
$("#saveBtn").onclick=openSave;
$("#saveForm").onsubmit=e=>{e.preventDefault();project.name=$("#projectName").value.trim()||"Meu projeto";project.visibility=new FormData(e.target).get("visibility")||"public";localStorage.setItem("frameStudioProject",JSON.stringify({project,items,idCounter}));$("#saveDialog").close();render();alert("Projeto salvo neste navegador!")};
function exportHTML(){
 const content=items.map(i=>{
  let style=`color:${i.color};font-size:${i.size}px;text-align:${i.align};padding:${i.padding}px;`;
  if(i.shadow)style+="filter:drop-shadow(0 5px 5px #0003);";if(i.glow)style+="text-shadow:0 0 13px #8c7bff88;";
  if(i.type==="heading")return `<h1 style="${style}font-family:Arial,sans-serif">${escapeHTML(i.text)}</h1>`;
  if(i.type==="text")return `<p style="${style}line-height:1.6;font-family:Arial,sans-serif">${escapeHTML(i.text)}</p>`;
  if(i.type==="button")return `<a href="#" style="${style}display:inline-block;background:#705ee8;border-radius:10px;text-decoration:none;font-weight:bold;font-family:Arial,sans-serif">${escapeHTML(i.text)}</a>`;
  if(i.type==="divider")return `<hr style="border:0;border-top:1px solid ${i.color};margin:15px">`;
  if(i.type==="spacer")return `<div style="height:${Math.max(30,i.size)}px"></div>`;
  if(i.type==="image")return `<div style="${style}background:#e9eafa;border-radius:12px;text-align:center">▧ ${escapeHTML(i.text)}</div>`;
  if(i.type==="video")return `<div style="${style}background:#22283a;color:white;height:180px;display:grid;place-items:center">▶</div>`;
  return `<div style="${style}background:#f2f3f9;border-radius:14px;margin:15px;white-space:pre-wrap">${escapeHTML(i.text)}</div>`;
 }).join("\\n");
 return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHTML(project.name)}</title><style>*{box-sizing:border-box}body{margin:0;background:${project.bg};font-family:${project.font};padding:30px 5%;max-width:1100px;margin:auto}h1,p{overflow-wrap:anywhere}a{color:white}</style></head><body>${content||"<h1>Meu site</h1>"}</body></html>`;
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("#publishBtn").onclick=()=>{$("#publishDialog").showModal()};
$("#confirmPublish").onclick=e=>{
 if(!$("#agreeTerms").checked){e.preventDefault();$("#publishWarning").textContent="Você precisa marcar a confirmação antes de continuar.";return}
 $("#publishDialog").close();
 const blob=new Blob([exportHTML()],{type:"text/html;charset=utf-8"});const url=URL.createObjectURL(blob);$("#downloadSite").href=url;$("#downloadSite").download=(project.name||"meu-site").toLowerCase().replace(/[^a-z0-9]+/g,"-")+".html";$("#resultDialog").showModal();
};
const saved=localStorage.getItem("frameStudioProject");
if(saved){try{const data=JSON.parse(saved);project=data.project;items=data.items||[];idCounter=data.idCounter||items.length}catch{}}
render();
