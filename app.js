(() => {
  const matters = [
    {id:"property",name:"Property dispute — Dhanalakshmi",ref:"W.P. / Civil proceedings",type:"Civil",status:"Active",docs:5,updated:"Updated 12 Aug 2026"},
    {id:"recovery",name:"Recovery — Venkatesh",ref:"Employment dues and gratuity",type:"Recovery",status:"Review",docs:3,updated:"Updated 04 Jul 2026"}
  ];
  const documents = [
    {name:"Registered Sale Deed",matterId:"property",matter:"Property dispute — Dhanalakshmi",type:"Sale deed",date:"12 Aug 2026",source:"Document No. 5059/2017"},
    {name:"Subsequent Sale Deed",matterId:"property",matter:"Property dispute — Dhanalakshmi",type:"Sale deed",date:"18 Mar 2024",source:"Document No. 1087/2024"},
    {name:"Subsequent Sale Deed",matter:"Property dispute — Dhanalakshmi",type:"Sale deed",date:"18 Mar 2024",source:"Document No. 1088/2024"},
    {name:"Representation",matterId:"property",matter:"Property dispute — Dhanalakshmi",type:"Representation",date:"02 Jun 2026",source:"Office copy · illustrative"},
    {name:"Pahani Patrika",matterId:"property",matter:"Property dispute — Dhanalakshmi",type:"Revenue record",date:"15 May 2026",source:"Fasli 1425 · illustrative"},
    {name:"Resignation Letter",matterId:"recovery",matter:"Recovery — Venkatesh",type:"Employment record",date:"30 Apr 2026",source:"Office copy · illustrative"},
    {name:"Salary Statement",matterId:"recovery",matter:"Recovery — Venkatesh",type:"Financial record",date:"30 Apr 2026",source:"Employer record · illustrative"},
    {name:"Legal Notice",matterId:"recovery",matter:"Recovery — Venkatesh",type:"Notice",date:"04 Jul 2026",source:"Dispatch record · illustrative"}
  ];
  const events = [
    {matter:"property",date:"2026-08-12",title:"Registered sale deed identified",source:"Document No. 5059/2017 · sample record",detail:"Illustrative event entered for chronology preview."},
    {matter:"property",date:"2026-06-02",title:"Representation submitted",source:"Representation · sample record",detail:"Illustrative event; verify date and receipt against original."},
    {matter:"property",date:"2026-05-15",title:"Revenue record collected",source:"Pahani Patrika, Fasli 1425 · sample record",detail:"Illustrative event; page-level source link not yet implemented."},
    {matter:"property",date:"2024-03-18",title:"Subsequent sale deeds registered",source:"Document Nos. 1087/2024 and 1088/2024 · sample",detail:"Two instruments are shown as one grouped event for preview."},
    {matter:"recovery",date:"2026-07-04",title:"Legal notice issued",source:"Dispatch record · sample",detail:"Illustrative event relating to employment dues."},
    {matter:"recovery",date:"2026-04-30",title:"Resignation date",source:"Resignation letter · sample",detail:"Illustrative employment event; source must be verified."}
  ];
  const $ = id => document.getElementById(id);
  async function loadAmazonDemo(){
    const buttons=["loadAmazonDemo","loadAmazonDemoList"].map($).filter(Boolean);
    buttons.forEach(b=>{b.disabled=true;b.textContent="Loading case…";});
    try{
      const response=await fetch("./demo-cases/amazon-consumer-demo.json",{cache:"no-store"});
      if(!response.ok) throw new Error("The demo case file was not found in the deployed site (HTTP "+response.status+").");
      const data=await response.json();
      if(matters.some(m=>m.id===data.fixture_id)){showView("matters");alert("The Amazon test matter is already loaded in this page session.");return;}
      const m={id:data.fixture_id,name:data.matter.name,ref:data.matter.reference,type:data.matter.type,status:"Demo case",docs:data.documents.length,updated:"Loaded from repository fixture"};
      matters.unshift(m);
      data.documents.forEach(d=>documents.unshift({name:d.name,matterId:data.fixture_id,matter:m.name,type:d.category,date:d.date||"Date not specified",source:d.source+" · "+d.note}));
      data.events.forEach(e=>events.push({matter:data.fixture_id,date:e.date,title:e.title,source:e.source+" · "+e.status,detail:e.detail}));
      const option=document.createElement("option");option.value=data.fixture_id;option.textContent=m.name;$("timelineMatter").appendChild(option);
      const documentOption=document.createElement("option");documentOption.value=data.fixture_id;documentOption.textContent=m.name;$("documentMatterFilter").appendChild(documentOption);
      $("matterCount").textContent=String(matters.length).padStart(2,"0");
      $("documentCount").textContent=String(documents.length).padStart(2,"0");
      renderOverview();renderMatters();renderDocuments();$("timelineMatter").value=data.fixture_id;renderTimeline();showView("matters");
      alert("Amazon demo case loaded from the GitHub repository fixture. This is synthetic, anonymised test data; original documents are not included.");
    }catch(err){alert("Could not load the Amazon demo case: "+err.message);}
    finally{buttons.forEach(b=>{b.disabled=false;b.textContent="Load Amazon test case";});}
  }
  const esc = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function showView(name){
    document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+name));
    document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
    const label = ({overview:"Overview",matters:"Matters",documents:"Documents",chronology:"Chronology","case-intelligence":"Case intelligence"})[name];
    $("crumb").textContent=label;
    if(name==="matters") renderMatters();
    if(name==="documents") renderDocuments();
    if(name==="chronology") renderTimeline();
  }
  document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
  document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));
  function matterMarkup(m){return '<div class="matter-row"><div class="matter-symbol">▤</div><div><strong>'+esc(m.name)+'</strong><small>'+esc(m.ref||m.type)+'</small></div><div class="matter-meta"><em>'+esc(m.status)+'</em><small>'+m.docs+' documents</small></div></div>'}
  function renderOverview(){ $("recentMatters").innerHTML=matters.slice(0,4).map(matterMarkup).join(""); $("matterCount").textContent=String(matters.length).padStart(2,"0"); }
  function renderMatters(){
    const q=($("matterSearch").value||"").toLowerCase();
    const list=matters.filter(m=>(m.name+" "+m.ref+" "+m.type).toLowerCase().includes(q));
    $("matterTotal").textContent=list.length+" matters";
    $("matterGrid").innerHTML=list.length?list.map(m=>'<article class="matter-card"><h3>'+esc(m.name)+'</h3><p>'+esc(m.ref||"No case reference added")+'</p><div class="card-foot"><span>'+esc(m.type)+' · '+m.docs+' documents</span><button data-open-matter="'+m.id+'">Open matter →</button></div></article>').join(""):'<div class="panel muted">No matters match your search.</div>';
    document.querySelectorAll("[data-open-matter]").forEach(b=>b.addEventListener("click",()=>{showView("documents");$("documentSearch").value="";$("documentMatterFilter").value=b.dataset.openMatter;renderDocuments();}));
  }
  function renderDocuments(){
    const q=($("documentSearch").value||"").toLowerCase();
    const selectedMatter=$("documentMatterFilter").value;
    const list=documents.filter(d=>(selectedMatter==="all"||d.matterId===selectedMatter)&&(d.name+" "+d.matter+" "+d.type+" "+d.source).toLowerCase().includes(q));
    $("documentRows").innerHTML=list.map(d=>'<tr><td>'+esc(d.name)+'</td><td>'+esc(d.matter)+'</td><td>'+esc(d.type)+'</td><td>'+esc(d.date)+'</td><td>'+esc(d.source)+'</td></tr>').join("")||'<tr><td colspan="5">No matching documents.</td></tr>';
    $("documentCount").textContent=String(documents.length).padStart(2,"0");
  }
  function renderTimeline(){
    const filter=$("timelineMatter").value;
    const list=events.filter(e=>filter==="all"||e.matter===filter).sort((a,b)=>b.date.localeCompare(a.date));
    $("timeline").innerHTML=list.map(e=>'<article class="timeline-item"><div class="timeline-date">'+new Date(e.date+"T00:00:00").toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"})+'</div><strong>'+esc(e.title)+'</strong><p>'+esc(e.detail)+'</p><small>Source: '+esc(e.source)+'</small></article>').join("")||'<p class="muted">No events for this matter.</p>';
  }
  const matterDialog=$("matterDialog"), eventDialog=$("eventDialog");
  function openMatter(){ $("matterForm").reset();matterDialog.showModal(); }
  ["newMatter","newMatterTop","newMatterList"].forEach(id=>$(id).addEventListener("click",openMatter));
  ["loadAmazonDemo","loadAmazonDemoList"].forEach(id=>{if($(id))$(id).addEventListener("click",loadAmazonDemo);});
  $("matterForm").addEventListener("submit",e=>{
    if(e.submitter && e.submitter.id!=="saveMatter")return;
    e.preventDefault();
    const name=$("matterName").value.trim();if(!name)return;
    matters.unshift({id:"m"+Date.now(),name,ref:$("matterRef").value.trim(),type:$("matterType").value,status:"New",docs:0,updated:"Created just now"});
    matterDialog.close();renderOverview();renderMatters();showView("matters");
  });
  $("matterSearch").addEventListener("input",renderMatters);
  $("documentSearch").addEventListener("input",renderDocuments);
  $("documentMatterFilter").addEventListener("change",renderDocuments);
  $("timelineMatter").addEventListener("change",renderTimeline);
  $("fileInput").addEventListener("change",e=>{
    const selected=Array.from(e.target.files||[]);
    selected.forEach(f=>documents.push({name:f.name,matter:"Browser session — not assigned",type:f.type||"Unknown file type",date:"Selected now",source:Math.round(f.size/1024)+" KB · local selection"}));
    $("fileNote").textContent=selected.length+" file(s) selected. Only filenames and basic metadata are shown in this browser session; file contents are not read, uploaded or saved.";
    renderDocuments();e.target.value="";
  });
  $("addEvent").addEventListener("click",()=>{ $("eventForm").reset();eventDialog.showModal(); });
  $("eventForm").addEventListener("submit",e=>{
    if(e.submitter && e.submitter.id!=="saveEvent")return;
    e.preventDefault();
    events.push({matter:$("eventMatter").value,date:$("eventDate").value,title:$("eventDescription").value.trim(),source:$("eventSource").value.trim()||"No source reference entered",detail:"User-entered prototype event. Verify against the original record."});
    eventDialog.close();renderTimeline();
  });
  $("questionForm").addEventListener("submit",e=>{
    e.preventDefault();const q=$("caseQuestion").value.trim();if(!q)return;
    $("questionResult").textContent="Preview only: no AI model is connected, and no case documents have been analysed. Your question was not sent to a server.";
    $("caseQuestion").value="";
  });
  renderOverview();renderMatters();renderDocuments();renderTimeline();
})();