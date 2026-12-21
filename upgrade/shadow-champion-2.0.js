(() => {
  'use strict';
  if (window.__shadowChampion20Loaded) return;
  window.__shadowChampion20Loaded = true;
  const KEY = 'shadowChampion2Save';
  const defaults = {
    version: '2.0', level: 1, xp: 0, coins: 120, chapter: 1,
    quests: [
      {id:'q1',title:'Awakening in the Shadow Realm',detail:'Explore the realm and discover your first memory.',done:false,reward:50},
      {id:'q2',title:'A New Ally',detail:'Complete your first encounter to earn an ally token.',done:false,reward:75},
      {id:'q3',title:'Echoes of the Ancient Gate',detail:'Find the sealed gate in the first region.',done:false,reward:100}
    ]
  };
  function cloneDefaults(){ return JSON.parse(JSON.stringify(defaults)); }
  function load(){
    try { const v=JSON.parse(localStorage.getItem(KEY)||'null'); return v&&v.version==='2.0'?v:cloneDefaults(); }
    catch(e){ return cloneDefaults(); }
  }
  let state=load();
  const save=()=>localStorage.setItem(KEY,JSON.stringify(state));
  const css='#sc20-root{position:fixed;inset:0;z-index:2147483000;pointer-events:none;font-family:system-ui,sans-serif;color:#f7f3ff}' +
    '#sc20-open{pointer-events:auto;position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 12px);border:1px solid #a98cff;background:linear-gradient(135deg,#21133d,#080b19);color:#fff;border-radius:999px;padding:10px 14px;font-weight:800;box-shadow:0 0 22px #8b5cf677}' +
    '#sc20-panel{pointer-events:auto;position:fixed;inset:0;background:radial-gradient(ellipse at 50% 0%,#39205f 0,#111329 52%,#070914 100%);display:none;overflow:auto;padding:calc(env(safe-area-inset-top,0px) + 58px) 16px calc(env(safe-area-inset-bottom,0px) + 24px);box-sizing:border-box}' +
    '#sc20-panel.sc20-show{display:block}.sc20-wrap{max-width:620px;margin:auto}.sc20-top{display:flex;align-items:center;justify-content:space-between;gap:12px}' +
    '.sc20-brand{font-size:12px;letter-spacing:3px;color:#c7b4ff}.sc20-title{font-size:28px;font-weight:900;margin:5px 0}.sc20-sub,.sc20-muted{color:#bcb9d0;font-size:13px}' +
    '.sc20-card{background:linear-gradient(145deg,#211c3dE8,#111629F2);border:1px solid #8064bc77;border-radius:18px;padding:15px;margin:13px 0;box-shadow:0 10px 30px #0005}' +
    '.sc20-row{display:flex;justify-content:space-between;align-items:center;gap:10px}.sc20-pill{border:1px solid #9b7be8;border-radius:30px;padding:5px 10px;font-size:12px;color:#e4d9ff}' +
    '.sc20-stat{font-size:22px;font-weight:900}.sc20-bar{height:8px;background:#302b47;border-radius:20px;overflow:hidden;margin-top:8px}.sc20-fill{height:100%;background:linear-gradient(90deg,#8c5bff,#d3a7ff)}' +
    '.sc20-btn{border:1px solid #9d7bea;background:linear-gradient(135deg,#7145bd,#39265e);color:#fff;border-radius:12px;padding:10px 13px;font-weight:750}.sc20-btn:disabled{opacity:.45}' +
    '.sc20-quest{border-top:1px solid #ffffff18;padding:12px 0}.sc20-quest h3{font-size:14px;margin:0 0 5px}.sc20-quest p{font-size:12px;color:#bdb8d1;margin:0 0 9px}.sc20-done{color:#9be7c2}' +
    '.sc20-close{background:#ffffff16;border:1px solid #ffffff44;color:#fff;border-radius:50%;width:38px;height:38px;font-size:20px}.sc20-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.sc20-grid .sc20-card{margin:0;padding:11px}';
  const style=document.createElement('style'); style.textContent=css; document.head.appendChild(style);
  const root=document.createElement('div'); root.id='sc20-root';
  root.innerHTML='<button id="sc20-open" type="button">✦ SHADOW 2.0</button>' +
    '<section id="sc20-panel" aria-label="Shadow Champion 2.0"><div class="sc20-wrap">' +
    '<div class="sc20-top"><div><div class="sc20-brand">SHADOW CHAMPION · UPDATE</div><div class="sc20-title">Shadow Realm</div><div class="sc20-sub">A new chapter begins.</div></div><button class="sc20-close" id="sc20-close" aria-label="Close">×</button></div>' +
    '<div class="sc20-card"><div class="sc20-row"><div><div class="sc20-muted">YOUR CHAMPION</div><div class="sc20-stat">Hamza</div><div class="sc20-sub">The enigmatic wanderer</div></div><span class="sc20-pill" id="sc20-level">LEVEL 1</span></div>' +
    '<div class="sc20-row" style="margin-top:14px"><span class="sc20-muted">Experience</span><b id="sc20-xp">0 / 100 XP</b></div><div class="sc20-bar"><div class="sc20-fill" id="sc20-xpbar" style="width:0"></div></div></div>' +
    '<div class="sc20-grid"><div class="sc20-card"><div class="sc20-muted">GOLD</div><div class="sc20-stat" id="sc20-coins">120</div></div><div class="sc20-card"><div class="sc20-muted">CHAPTER</div><div class="sc20-stat" id="sc20-chapter">1</div></div><div class="sc20-card"><div class="sc20-muted">QUESTS</div><div class="sc20-stat" id="sc20-count">0/3</div></div></div>' +
    '<div class="sc20-card"><div class="sc20-row"><b>✧ Story missions</b><span class="sc20-pill">CHAPTER I</span></div><div id="sc20-quests"></div></div>' +
    '<div class="sc20-card"><b>Save data</b><p class="sc20-muted">Your 2.0 quest and progress data is saved on this device.</p><div class="sc20-row"><button class="sc20-btn" id="sc20-save">Save now</button><button class="sc20-btn" id="sc20-reset">Reset 2.0 data</button></div><p class="sc20-muted" id="sc20-status" aria-live="polite"></p></div>' +
    '<div class="sc20-muted" style="text-align:center;padding:8px">SHADOW CHAMPION 2.0 · Android-friendly interface</div></div></section>';
  document.body.appendChild(root);
  const $=id=>root.querySelector('#'+id);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function render(){
    $('sc20-level').textContent='LEVEL '+state.level;
    $('sc20-xp').textContent=state.xp+' / 100 XP';
    $('sc20-xpbar').style.width=Math.min(100,state.xp)+'%';
    $('sc20-coins').textContent=state.coins; $('sc20-chapter').textContent=state.chapter;
    const done=state.quests.filter(q=>q.done).length; $('sc20-count').textContent=done+'/'+state.quests.length;
    $('sc20-quests').innerHTML=state.quests.map(q=>'<div class="sc20-quest"><div class="sc20-row"><h3 class="'+(q.done?'sc20-done':'')+'">'+(q.done?'✓ ':'')+esc(q.title)+'</h3><span class="sc20-muted">+'+q.reward+' gold</span></div><p>'+esc(q.detail)+'</p><button class="sc20-btn" data-quest="'+q.id+'" '+(q.done?'disabled':'')+'>'+(q.done?'Completed':'Claim mission')+'</button></div>').join('');
  }
  $('sc20-open').addEventListener('click',()=>$('sc20-panel').classList.add('sc20-show'));
  $('sc20-close').addEventListener('click',()=>$('sc20-panel').classList.remove('sc20-show'));
  $('sc20-quests').addEventListener('click',e=>{
    const b=e.target.closest('[data-quest]'); if(!b)return;
    const q=state.quests.find(x=>x.id===b.dataset.quest); if(!q||q.done)return;
    q.done=true; state.coins+=q.reward; state.xp+=35;
    if(state.xp>=100){state.level+=1;state.xp-=100;}
    if(state.quests.every(x=>x.done))state.chapter=2;
    save();render();$('sc20-status').textContent='Mission progress saved on this device.';
  });
  $('sc20-save').addEventListener('click',()=>{save();$('sc20-status').textContent='Saved successfully.';});
  $('sc20-reset').addEventListener('click',()=>{
    if(!window.confirm('Reset only Shadow Champion 2.0 progress on this device?'))return;
    state=cloneDefaults();save();render();$('sc20-status').textContent='2.0 data reset. Original game data was not changed.';
  });
  render();
})();