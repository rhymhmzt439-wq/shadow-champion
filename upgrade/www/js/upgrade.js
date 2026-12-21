/* Shadow Champion 2.0 — additive mobile RPG layer.
   Keeps the original game scripts and controls intact. */
(() => {
  "use strict";
  const KEY = "shadowChampion2Save";
  const defaults = { chapter: 1, quest: 0, gold: 0, unlocked: ["Hamza"], selected: "Hamza", savedAt: null };
  let save;
  try { save = { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; }
  catch (_) { save = { ...defaults }; }
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  const style = document.createElement("style");
  style.textContent = `
    #sc2-launch{position:fixed;z-index:9998;right:14px;top:calc(env(safe-area-inset-top,0px) + 14px);border:1px solid #9b7cff;background:linear-gradient(135deg,#24134b,#090b19);color:#fff;border-radius:24px;padding:10px 15px;font:700 12px system-ui;letter-spacing:1px;box-shadow:0 0 18px #8a55ff66}
    #sc2-panel{position:fixed;z-index:9999;inset:0;background:#080914f2;color:#f5f1ff;display:none;overflow:auto;font-family:system-ui,sans-serif;padding:calc(env(safe-area-inset-top,0px) + 18px) 16px calc(env(safe-area-inset-bottom,0px) + 22px)}
    #sc2-panel.sc2-open{display:block} #sc2-panel *{box-sizing:border-box}
    .sc2-wrap{max-width:620px;margin:auto}.sc2-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
    .sc2-title{font-size:23px;font-weight:900;letter-spacing:1px;background:linear-gradient(90deg,#fff,#b89aff);color:transparent;background-clip:text}
    .sc2-sub{color:#aaa2c6;font-size:12px;margin:4px 0 18px}
    .sc2-close,.sc2-tab,.sc2-action{border:1px solid #59427d;border-radius:12px;background:#171329;color:#fff;padding:10px 13px;font-weight:700}
    .sc2-tabs{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}.sc2-tab[aria-selected=true]{background:#6541a4;border-color:#b99aff}
    .sc2-card{background:linear-gradient(145deg,#1a1730,#10101d);border:1px solid #49366d;border-radius:17px;padding:16px;margin:10px 0}
    .sc2-card h3{margin:0 0 8px;font-size:16px}.sc2-muted{color:#aaa2c6;font-size:13px;line-height:1.5}
    .sc2-progress{height:8px;background:#302746;border-radius:20px;overflow:hidden;margin:12px 0}.sc2-progress i{display:block;height:100%;background:linear-gradient(90deg,#7952d5,#d6baff);width:0}
    .sc2-action{background:linear-gradient(100deg,#6240a6,#38266a);border:0;margin:5px 5px 0 0}.sc2-action:disabled{opacity:.4}
    .sc2-stat{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.sc2-stat div{background:#100e20;border-radius:12px;padding:10px;text-align:center}.sc2-stat b{display:block;font-size:20px}
  `;
  document.head.appendChild(style);
  const launch = document.createElement("button");
  launch.id = "sc2-launch"; launch.type = "button"; launch.textContent = "✦ SHADOW 2.0";
  const panel = document.createElement("section");
  panel.id = "sc2-panel"; panel.setAttribute("aria-label","Shadow Champion 2.0");
  panel.innerHTML = `<div class="sc2-wrap">
    <div class="sc2-head"><div><div class="sc2-title">SHADOW CHAMPION</div><div class="sc2-sub">2.0 • ANIME EXPANSION</div></div><button class="sc2-close" id="sc2-close">✕</button></div>
    <div class="sc2-stat"><div><b id="sc2-chapter">1</b><span class="sc2-muted">Chapter</span></div><div><b id="sc2-gold">0</b><span class="sc2-muted">Gold</span></div><div><b id="sc2-hero">Hamza</b><span class="sc2-muted">Hero</span></div></div>
    <nav class="sc2-tabs" aria-label="Game sections">
      <button class="sc2-tab" data-tab="story" aria-selected="true">Story</button><button class="sc2-tab" data-tab="quests" aria-selected="false">Quests</button><button class="sc2-tab" data-tab="heroes" aria-selected="false">Heroes</button><button class="sc2-tab" data-tab="save" aria-selected="false">Save</button>
    </nav><div id="sc2-content" aria-live="polite"></div>
  </div>`;
  document.body.append(launch, panel);
  const content = panel.querySelector("#sc2-content");
  function persist(){ save.savedAt = new Date().toISOString(); localStorage.setItem(KEY, JSON.stringify(save)); }
  function render(tab="story"){
    panel.querySelectorAll(".sc2-tab").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.tab===tab)));
    panel.querySelector("#sc2-chapter").textContent=save.chapter;
    panel.querySelector("#sc2-gold").textContent=save.gold;
    panel.querySelector("#sc2-hero").textContent=save.selected;
    if(tab==="story") content.innerHTML=`<article class="sc2-card"><h3>Chapter ${save.chapter}: Echoes of the Shadow Realm</h3><p class="sc2-muted">A mysterious rift has opened above the fallen kingdom. Hamza must uncover the source of the shadow and protect the realms beyond it.</p><div class="sc2-progress"><i style="width:${Math.min(100,save.quest*25)}%"></i></div><p class="sc2-muted">Chapter progress: ${Math.min(100,save.quest*25)}%</p><button class="sc2-action" id="sc2-advance">Continue story</button></article>`;
    if(tab==="quests") content.innerHTML=`<article class="sc2-card"><h3>✦ The First Rift</h3><p class="sc2-muted">Explore the corrupted frontier and prepare for the guardian encounter.</p><p class="sc2-muted">Objective: complete the next story milestone.</p><button class="sc2-action" id="sc2-quest">${save.quest>=4?"Quest completed":"Claim milestone"}</button></article><article class="sc2-card"><h3>Rewards</h3><p class="sc2-muted">Milestone reward: 25 gold. Progress is saved on this device.</p></article>`;
    if(tab==="heroes") content.innerHTML=`<article class="sc2-card"><h3>Playable hero</h3><p class="sc2-muted">Hamza — mysterious wanderer of the Shadow Realm.</p><button class="sc2-action" id="sc2-select">Select Hamza</button></article><article class="sc2-card"><h3>More heroes</h3><p class="sc2-muted">Additional heroes will unlock as their character art and combat animations are integrated.</p></article>`;
    if(tab==="save") content.innerHTML=`<article class="sc2-card"><h3>Local save</h3><p class="sc2-muted">Your chapter, quest progress, selected hero and gold are stored on this device using browser storage.</p><p class="sc2-muted">Last saved: ${esc(save.savedAt||"Not saved yet")}</p><button class="sc2-action" id="sc2-save">Save now</button><button class="sc2-action" id="sc2-reset">Reset 2.0 progress</button></article>`;
    const bind=(id,fn)=>{const el=content.querySelector("#"+id);if(el)el.addEventListener("click",fn);};
    bind("sc2-advance",()=>{save.chapter=Math.min(5,save.chapter+1);save.quest=0;persist();render("story");});
    bind("sc2-quest",()=>{if(save.quest<4){save.quest++;save.gold+=25;if(save.quest===4)save.chapter=Math.min(5,save.chapter+1);persist();render("quests");}});
    bind("sc2-select",()=>{save.selected="Hamza";persist();render("heroes");});
    bind("sc2-save",()=>{persist();render("save");});
    bind("sc2-reset",()=>{if(confirm("Reset only Shadow Champion 2.0 progress on this device?")){save={...defaults,unlocked:["Hamza"]};persist();render("save");}});
  }
  launch.addEventListener("click",()=>{panel.classList.add("sc2-open");render("story");});
  panel.querySelector("#sc2-close").addEventListener("click",()=>panel.classList.remove("sc2-open"));
  panel.querySelectorAll(".sc2-tab").forEach(b=>b.addEventListener("click",()=>render(b.dataset.tab)));
  render();
})();