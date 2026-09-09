(() => {
  const source=(window.INVALIDATED_ARCHIVE_ITEMS||[]).filter(i=>i.published&&!i.duplicateOf);
  const ids=["T-001","T-012","T-038","T-072","T-105","T-148","P-031","P-032","P-033","P-034","P-035","P-037"];
  const records=ids.map(id=>source.find(i=>i.id===id)).filter(Boolean);
  const root="../assets/invalidated-tickets/";
  const defaults=[[13,19],[34,14],[59,20],[83,15],[18,52],[43,57],[67,49],[86,57],[29,82],[53,79],[75,82],[92,78]];
  const state={lens:"whole",positions:{},selected:null};
  const field=document.querySelector("[data-relation-field]");
  const layer=document.querySelector("[data-relation-objects]");
  const svg=document.querySelector("[data-relation-lines]");
  const panel=document.querySelector("[data-reading-panel]");
  const relationNode=document.querySelector("[data-relation-node]");
  const status=document.querySelector("[data-field-status]");
  const statusLens=document.querySelector("[data-lens-status]");

  const readings={
    whole:{node:"NO FIXED CENTRE",title:"Before a relation is selected",body:"Tickets, wrappers and labels remain together without being resolved into a final system.",operation:"No connection is privileged.",show:"Difference, proximity and material variety.",limit:"Former use, lived meaning or historical certainty.",status:"No relation is treated as primary. Change the lens to produce a temporary reading."},
    system:{node:"ALLOCATION / ACCESS",title:"A possible organising relation",body:"Ticket records are temporarily brought forward to ask how paper once organised quantity, eligibility and circulation.",operation:"Foreground ticket records and connect them provisionally.",show:"Repetition, denomination and systemic appearance.",limit:"How a particular person experienced the former system.",status:"System is a working lens for tickets—not a recovered account of their operation."},
    trace:{node:"TOUCH / MATERIAL TRACE",title:"Marks that cross object types",body:"Edges, folds, stains and ageing allow unlike paper objects to be approached through their material afterlife.",operation:"Connect selected tickets and printed images across type.",show:"Visible handling and material difference.",limit:"Who made a mark, when it happened or what it meant.",status:"Trace crosses categories, but visible damage cannot narrate its own history."},
    image:{node:"IMAGE / ATTRACTION",title:"A field organised by appearance",body:"Wrappers and labels are temporarily brought forward through colour, figure, typography and commodity imagination.",operation:"Foreground image-bearing records and connect them provisionally.",show:"Visual intensity, repetition and difference.",limit:"How the image was desired, remembered or valued.",status:"Image is a temporary close-reading lens—not a fixed material category."}
  };
  const edges={whole:[],system:[[0,1],[1,2],[2,3],[2,4],[4,5]],trace:[[0,6],[2,8],[4,9],[5,11],[7,10]],image:[[6,7],[7,8],[8,9],[9,10],[10,11],[6,10]]};
  const related={whole:new Set(records.map((_,i)=>i)),system:new Set([0,1,2,3,4,5]),trace:new Set([0,2,4,5,6,7,8,9,10,11]),image:new Set([6,7,8,9,10,11])};

  const renderPanel=()=>{
    const r=readings[state.lens];
    if(state.selected){
      const item=records.find(i=>i.id===state.selected);
      panel.innerHTML=`<span>Material record / ${item.id}</span><figure><img src="${root+item.image}" alt="${item.title}"></figure><h2 class="rf-record-title">${item.title}</h2><p>The selected object remains only partially documented.</p><dl><div><dt>Recorded</dt><dd>${item.source}, page ${item.page}.</dd></div><div><dt>Current lens</dt><dd>${state.lens} / provisional reading.</dd></div><div><dt>Unknown</dt><dd>Former user, occasion of use and lived meaning.</dd></div></dl><small>Click the active lens again to return to the field reading.</small>`;
      return;
    }
    panel.innerHTML=`<span>Reading lens / ${state.lens}</span><h2>${r.title}</h2><p>${r.body}</p><dl><div><dt>Operation</dt><dd>${r.operation}</dd></div><div><dt>Can show</dt><dd>${r.show}</dd></div><div><dt>Cannot show</dt><dd>${r.limit}</dd></div></dl><small>Select a record to inspect what is documented and what remains unknown.</small>`;
  };

  const line=(a,b,primary=false)=>{
    const A=layer.querySelector(`[data-index="${a}"]`),B=layer.querySelector(`[data-index="${b}"]`);if(!A||!B)return;
    const fb=field.getBoundingClientRect(),ab=A.getBoundingClientRect(),bb=B.getBoundingClientRect();
    const el=document.createElementNS("http://www.w3.org/2000/svg","line");
    el.setAttribute("x1",ab.left+ab.width/2-fb.left);el.setAttribute("y1",ab.top+ab.height/2-fb.top);el.setAttribute("x2",bb.left+bb.width/2-fb.left);el.setAttribute("y2",bb.top+bb.height/2-fb.top);if(primary)el.classList.add("is-primary");svg.appendChild(el);
  };
  const draw=()=>{const box=field.getBoundingClientRect();svg.setAttribute("viewBox",`0 0 ${box.width} ${box.height}`);svg.innerHTML="";edges[state.lens].forEach((e,i)=>line(e[0],e[1],i===0));};
  const renderObjects=()=>{
    layer.innerHTML="";records.forEach((item,index)=>{
      const p=state.positions[item.id]||defaults[index];const b=document.createElement("button");b.type="button";b.className="rf-object";b.dataset.index=index;b.dataset.id=item.id;b.style.left=`${p[0]}%`;b.style.top=`${p[1]}%`;b.classList.toggle("is-related",state.lens!=="whole"&&related[state.lens].has(index));b.classList.toggle("is-muted",state.lens!=="whole"&&!related[state.lens].has(index));b.innerHTML=`<img src="${root+item.image}" alt="${item.title}"><span>${item.id} / material record</span><strong>${item.title}</strong>`;
      let drag=false,moved=false,start=null;b.addEventListener("pointerdown",e=>{drag=true;moved=false;start=[e.clientX,e.clientY];b.classList.add("is-dragging");b.setPointerCapture(e.pointerId)});b.addEventListener("pointermove",e=>{if(!drag)return;const r=field.getBoundingClientRect();const x=Math.min(93,Math.max(7,(e.clientX-r.left)/r.width*100));const y=Math.min(91,Math.max(9,(e.clientY-r.top)/r.height*100));b.style.left=`${x}%`;b.style.top=`${y}%`;state.positions[item.id]=[x,y];if(Math.abs(e.clientX-start[0])>3||Math.abs(e.clientY-start[1])>3)moved=true;draw()});b.addEventListener("pointerup",()=>{drag=false;b.classList.remove("is-dragging");if(!moved){state.selected=item.id;renderPanel()}});layer.appendChild(b)
    });requestAnimationFrame(draw)
  };
  const setLens=lens=>{state.lens=lens;state.selected=null;document.querySelectorAll("[data-lens]").forEach(b=>b.classList.toggle("is-active",b.dataset.lens===lens));relationNode.textContent=readings[lens].node;status.textContent=readings[lens].status;statusLens.textContent=lens.toUpperCase();renderObjects();renderPanel()};
  document.querySelectorAll("[data-lens]").forEach(b=>b.addEventListener("click",()=>setLens(b.dataset.lens)));
  document.querySelector("[data-reset-field]")?.addEventListener("click",()=>{state.positions={};state.selected=null;renderObjects();renderPanel()});
  window.addEventListener("resize",draw);
  setLens("whole");
})();
