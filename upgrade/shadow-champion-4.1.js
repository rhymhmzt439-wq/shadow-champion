(() => {
'use strict';
if (window.__shadowChampion41Loaded) return;
window.__shadowChampion41Loaded = true;
const KEY='shadowChampion4Save';
const fresh=()=>({v:4,level:1,xp:0,gold:120,hp:100,kills:0,bossDefeated:false,px:.5,py:.72});
let s;try{const v=JSON.parse(localStorage.getItem(KEY)||'null');s=v&&v.v===4?v:fresh();}catch(e){s=fresh();}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){}};
const css='@media (orientation:landscape){#sc30-screen.open{width:min(100vw,56.25vh);left:50%;right:auto;transform:translateX(-50%);box-shadow:0 0 0 100vmax #05040b}}'+
'#sc30-root{position:fixed;inset:0;z-index:2147483001;pointer-events:none;font-family:system-ui,sans-serif;color:#fff}'+
'#sc30-launch{pointer-events:auto;position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 58px);border:1px solid #c4a4ff;border-radius:30px;padding:10px 14px;background:linear-gradient(135deg,#472080,#11132d);color:white;font-weight:900;box-shadow:0 0 20px #a46cff77}'+
'#sc30-screen{pointer-events:auto;display:none;position:fixed;inset:0;background:#090817;overflow:hidden;touch-action:none}#sc30-screen.open{display:block}#sc30-canvas{display:block;width:100%;height:100%;touch-action:none}'+
'#sc30-hud{position:absolute;left:0;right:0;top:0;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 0;pointer-events:none}#sc30-hudtop{display:flex;justify-content:space-between;align-items:center;gap:8px}'+
'.sc30-chip{background:#130f2bdc;border:1px solid #aa8aff88;border-radius:14px;padding:7px 10px;font-size:12px;font-weight:800;text-shadow:0 1px 4px #000}#sc30-bars{width:min(220px,52vw);display:grid;gap:5px}.sc30-bar{height:9px;background:#241b3e;border:1px solid #ffffff55;border-radius:20px;overflow:hidden}.sc30-fill{height:100%;width:100%;background:linear-gradient(90deg,#ff4778,#ff9b9b)}#sc30-xpfill{background:linear-gradient(90deg,#8154ff,#d7b1ff)}'+
'#sc30-close{pointer-events:auto;border:1px solid #ffffff66;background:#17142ccc;color:#fff;border-radius:50%;width:38px;height:38px;font-size:22px}#sc30-mission{position:absolute;left:12px;top:calc(env(safe-area-inset-top,0px) + 76px);max-width:65%;background:#100d25c9;border:1px solid #a98aff66;border-radius:12px;padding:7px 10px;font-size:11px;color:#e9dcff;pointer-events:none}'+
'#sc30-controls{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);display:flex;justify-content:space-between;align-items:end;padding:0 18px;pointer-events:none}#sc30-pad{display:grid;grid-template-columns:48px 48px 48px;grid-template-rows:48px 48px 48px;gap:4px;pointer-events:auto}'+
'.sc30-control{border:1px solid #c9b3ff99;background:#251846cc;color:#fff;border-radius:14px;font-size:20px;font-weight:900;touch-action:none;user-select:none}#sc30-up{grid-column:2}#sc30-left{grid-column:1;grid-row:2}#sc30-down{grid-column:2;grid-row:2}#sc30-right{grid-column:3;grid-row:2}'+
'#sc30-actions{display:flex;gap:12px;pointer-events:auto;align-items:end}#sc30-attack{width:78px;height:78px;border-radius:50%;font-size:15px;background:linear-gradient(145deg,#a943ea,#4b1a88);box-shadow:0 0 24px #b15cff88}#sc30-special{width:58px;height:58px;border-radius:50%;font-size:11px;background:linear-gradient(145deg,#3e9eea,#243a87)}'+
'#sc30-toast{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);font-weight:900;font-size:22px;text-shadow:0 2px 8px #000;text-align:center;pointer-events:none;opacity:0;transition:opacity .2s}#sc30-help{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 126px);transform:translateX(-50%);white-space:nowrap;color:#eee5ff;font-size:10px;text-shadow:0 1px 4px #000;pointer-events:none}';
const style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
const root=document.createElement('div');root.id='sc30-root';
root.innerHTML='<button id="sc30-launch">⚔ PLAY 4.1</button><section id="sc30-screen"><canvas id="sc30-canvas"></canvas><div id="sc30-hud"><div id="sc30-hudtop"><div class="sc30-chip">HAMZA · LV <span id="sc30-level">1</span><div id="sc30-bars"><div class="sc30-bar"><div id="sc30-hpfill" class="sc30-fill"></div></div><div class="sc30-bar"><div id="sc30-xpfill" class="sc30-fill"></div></div></div></div><div class="sc30-chip">✦ <span id="sc30-gold">120</span>　☠ <span id="sc30-kills">0</span></div><button id="sc30-close">×</button></div></div><div id="sc30-mission">MISSION: Defeat shadow creatures · 0/5</div><div id="sc30-toast"></div><div id="sc30-help">Move with arrows · Attack to fight · Defeat 5 to summon the guardian</div><div id="sc30-controls"><div id="sc30-pad"><button class="sc30-control" id="sc30-up">▲</button><button class="sc30-control" id="sc30-left">◀</button><button class="sc30-control" id="sc30-down">▼</button><button class="sc30-control" id="sc30-right">▶</button></div><div id="sc30-actions"><button class="sc30-control" id="sc30-special">BURST</button><button class="sc30-control" id="sc30-attack">ATTACK</button></div></div></section>';
document.body.appendChild(root);
const $=id=>root.querySelector('#'+id),canvas=$('sc30-canvas'),ctx=canvas.getContext('2d');
let W=360,H=640,dpr=1,raf=0,last=0,opened=false,toastTimer=0,spawn=0,damage=0,boss=null,enemies=[],parts=[],bolts=[],spawnIndex=0;
const SPRITE_FILES={ASHFANG:'./assets/enemies/ashfang.png','HEX WRAITH':'./assets/enemies/hex-wraith.png',IRONHIDE:'./assets/enemies/ironhide.png','NIGHT ARCHER':'./assets/enemies/night-archer.png'};const sprites={};Object.entries(SPRITE_FILES).forEach(([name,path])=>{const img=new Image();img.onload=()=>{sprites[name]=img;};img.src=path;});
let player={x:180,y:460,atk:0,burst:0};const keys={up:false,down:false,left:false,right:false};
function resize(){dpr=Math.min(2,devicePixelRatio||1);const r=canvas.getBoundingClientRect();W=Math.max(300,r.width);H=Math.max(420,r.height);canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
function say(t){$('sc30-toast').textContent=t;$('sc30-toast').style.opacity=1;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('sc30-toast').style.opacity=0,1200);}
function hud(){$('sc30-level').textContent=s.level;$('sc30-gold').textContent=s.gold;$('sc30-kills').textContent=s.kills;$('sc30-hpfill').style.width=Math.max(0,s.hp)+'%';$('sc30-xpfill').style.width=(s.xp%100)+'%';$('sc30-mission').textContent=boss?'BOSS: THE ABYSSAL GUARDIAN':'MISSION: Defeat shadow creatures · '+Math.min(5,s.kills)+'/5';}
function level(){while(s.xp>=100){s.xp-=100;s.level++;s.hp=Math.min(100,s.hp+25);say('LEVEL UP!');}}
function particles(x,y,color,n){for(let i=0;i<n;i++){let a=Math.random()*6.28,v=1+Math.random()*4;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:30,color});}}
const ENEMY_TYPES=[
{name:'ASHFANG',hp:42,speed:82,damage:5,color:'#e45a42',glow:'#ff8a48',skill:'DASH'},
{name:'HEX WRAITH',hp:55,speed:34,damage:7,color:'#9862d9',glow:'#65e9ff',skill:'ARCANE BOLT'},
{name:'IRONHIDE',hp:105,speed:22,damage:10,color:'#668f8a',glow:'#77f0ce',skill:'STONE GUARD'},
{name:'NIGHT ARCHER',hp:48,speed:27,damage:8,color:'#354f9e',glow:'#7aa8ff',skill:'SHADOW ARROW'}
];
function spawnEnemy(){if(s.kills>=5&&!s.bossDefeated&&!boss){boss={x:W*.5,y:H*.28,hp:320,max:320,hit:0};say('THE ABYSSAL GUARDIAN AWAKENS');return;}if(enemies.length<4){const type=ENEMY_TYPES[spawnIndex%ENEMY_TYPES.length];spawnIndex++;enemies.push({type:type.name,x:Math.random()<.5?-20:W+20,y:H*(.2+Math.random()*.28),hp:type.hp,max:type.hp,hit:0,cooldown:1.2+Math.random()*1.5,attackCooldown:1.4+Math.random(),phase:Math.random()*6.28,guard:0});}}
function attack(power){if(player.atk)return;player.atk=18;let range=power===2?130:86,hit=false;if(boss&&Math.hypot(boss.x-player.x,boss.y-player.y)<range+40){boss.hp-=power===2?95:38;boss.hit=10;particles(boss.x,boss.y,'#d7aaff',20);hit=true;if(boss.hp<=0){boss=null;s.bossDefeated=true;s.gold+=500;s.xp+=100;level();say('GUARDIAN DEFEATED · +500 GOLD');save();}}enemies.forEach(e=>{if(Math.hypot(e.x-player.x,e.y-player.y)<range){const kind=ENEMY_TYPES.find(x=>x.name===e.type);const guarded=e.type==='IRONHIDE'&&e.guard>0; e.hp-=Math.round((power===2?70:45)*(guarded ? .35 : 1));e.hit=8;particles(e.x,e.y,kind.glow,12);hit=true;}});if(hit){s.xp+=power===2?22:12;level();}hud();}
function bindMove(id,k){const b=$(id),on=e=>{e.preventDefault();keys[k]=true;try{b.setPointerCapture(e.pointerId);}catch(x){}},off=e=>{e.preventDefault();keys[k]=false;};b.addEventListener('pointerdown',on);['pointerup','pointercancel','lostpointercapture'].forEach(n=>b.addEventListener(n,off));}
bindMove('sc30-up','up');bindMove('sc30-down','down');bindMove('sc30-left','left');bindMove('sc30-right','right');
$('sc30-attack').addEventListener('pointerdown',e=>{e.preventDefault();attack(1);});
$('sc30-special').addEventListener('pointerdown',e=>{e.preventDefault();if(s.gold<30){say('NEED 30 GOLD');return;}s.gold-=30;attack(2);player.burst=18;save();hud();});
window.addEventListener('keydown',e=>{if(!opened)return;const m={ArrowUp:'up',w:'up',ArrowDown:'down',s:'down',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'};if(m[e.key]){keys[m[e.key]]=true;e.preventDefault();}if(e.key===' '){attack(1);e.preventDefault();}});
window.addEventListener('keyup',e=>{const m={ArrowUp:'up',w:'up',ArrowDown:'down',s:'down',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'};if(m[e.key])keys[m[e.key]]=false;});
function background(t){let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#100d2b');g.addColorStop(.55,'#241443');g.addColorStop(1,'#080b19');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);for(let i=0;i<45;i++){let x=(i*97+Math.sin(t*.0004+i)*12)%W,y=i*139%H;ctx.fillStyle='rgba(210,190,255,.4)';ctx.fillRect(x,y,2,2);}ctx.fillStyle='#16112c';ctx.beginPath();ctx.moveTo(0,H*.57);for(let x=0;x<=W;x+=35)ctx.lineTo(x,H*.48+Math.sin(x*.035)*22);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();ctx.strokeStyle='#563b83';ctx.lineWidth=2;for(let x=18;x<W;x+=72){ctx.beginPath();ctx.moveTo(x,H*.55);ctx.lineTo(x,H*.36);ctx.lineTo(x+18,H*.31);ctx.lineTo(x+36,H*.36);ctx.lineTo(x+36,H*.55);ctx.stroke();}ctx.fillStyle='#33214e';ctx.beginPath();ctx.ellipse(W*.5,H*.73,W*.47,42,0,0,6.28);ctx.fill();}
function hero(t){ctx.save();ctx.translate(player.x,player.y+Math.sin(t*.009)*2);ctx.fillStyle='#070611';ctx.beginPath();ctx.ellipse(0,5,19,7,0,0,6.28);ctx.fill();ctx.fillStyle='#21143e';ctx.beginPath();ctx.moveTo(-12,-30);ctx.lineTo(-19,3);ctx.lineTo(-9,0);ctx.lineTo(0,10);ctx.lineTo(10,0);ctx.lineTo(18,3);ctx.lineTo(12,-30);ctx.closePath();ctx.fill();ctx.fillStyle='#151421';ctx.beginPath();ctx.moveTo(-11,-36);ctx.lineTo(-13,-12);ctx.lineTo(-7,-3);ctx.lineTo(0,-12);ctx.lineTo(8,-3);ctx.lineTo(14,-15);ctx.lineTo(10,-39);ctx.closePath();ctx.fill();ctx.fillStyle='#f0d6df';ctx.beginPath();ctx.ellipse(0,-43,10,13,0,0,6.28);ctx.fill();ctx.fillStyle='#090914';ctx.beginPath();ctx.moveTo(-11,-48);ctx.lineTo(-15,-60);ctx.lineTo(-5,-55);ctx.lineTo(1,-63);ctx.lineTo(5,-54);ctx.lineTo(14,-58);ctx.lineTo(10,-39);ctx.lineTo(5,-46);ctx.lineTo(-2,-43);ctx.lineTo(-8,-39);ctx.closePath();ctx.fill();ctx.fillStyle='#a879ff';ctx.fillRect(-6,-43,4,2);ctx.fillRect(3,-43,4,2);if(player.atk){ctx.strokeStyle=player.burst?'#fff1ff':'#c49aff';ctx.lineWidth=player.burst?8:4;ctx.beginPath();ctx.arc(0,-25,player.burst?75:55,-1.2,1.2);ctx.stroke();}ctx.restore();}
function foe(e,big){
 const kind=ENEMY_TYPES.find(x=>x.name===e.type)||{name:'ABYSSAL GUARDIAN',color:'#713d92',glow:'#d6aaff'};
 const img=sprites[e.type];const z=big?1.85:1;ctx.save();ctx.translate(e.x,e.y+Math.sin((performance.now()*.004)+(e.phase||0))*2);ctx.scale(z,z);
 ctx.shadowBlur=18;ctx.shadowColor=kind.glow;
 if(img&&img.complete&&img.naturalWidth){ctx.drawImage(img,-36,-62,72,72);}
 else{
  ctx.fillStyle='#090611';ctx.beginPath();ctx.ellipse(0,9,22,8,0,0,6.28);ctx.fill();
  ctx.fillStyle=e.hit?'#f2caff':kind.color;ctx.beginPath();ctx.moveTo(-17,-4);ctx.lineTo(-13,-35);ctx.lineTo(-5,-29);ctx.lineTo(0,-43);ctx.lineTo(8,-29);ctx.lineTo(17,-36);ctx.lineTo(20,-3);ctx.closePath();ctx.fill();
  if(e.type==='ASHFANG'){ctx.fillStyle='#ff8a48';ctx.beginPath();ctx.moveTo(-13,-31);ctx.lineTo(-25,-48);ctx.lineTo(-7,-39);ctx.moveTo(13,-31);ctx.lineTo(25,-48);ctx.lineTo(7,-39);ctx.fill();ctx.strokeStyle='#ffb05c';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-16,-8);ctx.lineTo(-27,-19);ctx.moveTo(16,-8);ctx.lineTo(27,-19);ctx.stroke();}
  else if(e.type==='HEX WRAITH'){ctx.fillStyle='#6c42a8';ctx.beginPath();ctx.moveTo(-14,-3);ctx.lineTo(-18,13);ctx.lineTo(-7,7);ctx.lineTo(0,15);ctx.lineTo(8,7);ctx.lineTo(18,13);ctx.lineTo(14,-3);ctx.closePath();ctx.fill();ctx.strokeStyle='#65e9ff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-19,7,0,6.28);ctx.stroke();}
  else if(e.type==='IRONHIDE'){ctx.fillStyle='#9bc4b8';ctx.fillRect(-22,-34,9,16);ctx.fillRect(13,-34,9,16);ctx.fillStyle='#304c52';ctx.fillRect(-10,-17,20,13);ctx.strokeStyle='#77f0ce';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-16);ctx.lineTo(-4,-7);ctx.lineTo(2,-2);ctx.stroke();}
  else if(e.type==='NIGHT ARCHER'){ctx.strokeStyle='#7aa8ff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(19,-22,13,-1.3,1.3);ctx.stroke();ctx.strokeStyle='#c5dcff';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(19,-35);ctx.lineTo(19,-9);ctx.stroke();ctx.fillStyle='#17294f';ctx.beginPath();ctx.moveTo(-13,-5);ctx.lineTo(-20,13);ctx.lineTo(0,4);ctx.lineTo(14,13);ctx.lineTo(12,-5);ctx.fill();}
  ctx.fillStyle=kind.glow;ctx.fillRect(-9,-25,5,3);ctx.fillRect(5,-25,5,3);
 }
 ctx.shadowBlur=0;ctx.fillStyle='#fff';ctx.font='bold 9px system-ui';ctx.textAlign='center';ctx.fillText(kind.name,0,-68);
 ctx.fillStyle='#27103b';ctx.fillRect(-22,-53,44,5);ctx.fillStyle=kind.glow;ctx.fillRect(-22,-53,44*Math.max(0,e.hp/e.max),5);
 if(e.guard>0){ctx.strokeStyle='#b5fff0';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-20,39,0,6.28);ctx.stroke();}
 ctx.restore();
}
function frame(t){if(!opened)return;let dt=Math.min(.04,(t-last)/1000||.016);last=t;background(t);let sp=190*dt;if(keys.left)player.x-=sp;if(keys.right)player.x+=sp;if(keys.up)player.y-=sp;if(keys.down)player.y+=sp;player.x=Math.max(24,Math.min(W-24,player.x));player.y=Math.max(H*.48,Math.min(H*.84,player.y));if(player.atk)player.atk--;if(player.burst)player.burst--;spawn-=dt;if(spawn<=0){spawn=2.3;spawnEnemy();}enemies.forEach(e=>{
 const kind=ENEMY_TYPES.find(x=>x.name===e.type);let dx=player.x-e.x,dy=player.y-15-e.y,d=Math.hypot(dx,dy)||1;e.phase+=dt;e.cooldown-=dt;e.attackCooldown-=dt;if(e.guard>0)e.guard=Math.max(0,e.guard-dt);
 if(e.type==='ASHFANG'){
  e.x+=dx/d*kind.speed*dt;e.y+=dy/d*kind.speed*.75*dt;
  if(e.cooldown<=0&&d<190){e.cooldown=2.8;e.x+=dx/d*58;e.y+=dy/d*40;if(d<100){s.hp=Math.max(0,s.hp-kind.damage);damage=8;}particles(e.x,e.y,kind.glow,10);}
 } else if(e.type==='HEX WRAITH'){
  if(d<145){e.x-=dx/d*kind.speed*dt;e.y-=dy/d*kind.speed*.5*dt;}else if(d>235){e.x+=dx/d*kind.speed*.45*dt;e.y+=dy/d*kind.speed*.35*dt;}
  if(e.cooldown<=0&&d<330){e.cooldown=2.6;bolts.push({x:e.x,y:e.y,vx:dx/d*115,vy:dy/d*115,life:3,damage:kind.damage,color:kind.glow,type:e.type});}
 } else if(e.type==='IRONHIDE'){
  e.x+=dx/d*kind.speed*dt;e.y+=dy/d*kind.speed*dt;
  if(e.cooldown<=0){e.cooldown=3.8;e.guard=.9;particles(e.x,e.y,kind.glow,14);if(d<105){s.hp=Math.max(0,s.hp-kind.damage);damage=10;say('IRONHIDE · STONE SLAM');}}
 } else if(e.type==='NIGHT ARCHER'){
  if(d<190){e.x-=dx/d*kind.speed*dt;e.y-=dy/d*kind.speed*.6*dt;}else if(d>300){e.x+=dx/d*kind.speed*.35*dt;e.y+=dy/d*kind.speed*.2*dt;}
  if(e.cooldown<=0&&d<360){e.cooldown=2.1;bolts.push({x:e.x,y:e.y,vx:dx/d*165,vy:dy/d*165,life:3,damage:kind.damage,color:kind.glow,type:e.type});}
 }
 if(d<34&&e.type!=='ASHFANG'&&Math.random()<.018){s.hp=Math.max(0,s.hp-kind.damage);damage=8;}
 if(e.hit)e.hit--;
});
bolts=bolts.filter(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;ctx.save();ctx.shadowBlur=14;ctx.shadowColor=b.color;ctx.fillStyle=b.color;ctx.beginPath();ctx.arc(b.x,b.y,5,0,6.28);ctx.fill();ctx.restore();if(Math.hypot(b.x-player.x,b.y-player.y)<22){s.hp=Math.max(0,s.hp-b.damage);damage=8;return false;}return b.life>0&&b.x>-30&&b.x<W+30&&b.y>-30&&b.y<H+30;});
if(s.hp<=0){s.hp=100;s.gold=Math.max(0,s.gold-20);player.x=W/2;player.y=H*.72;bolts=[];say('RECOVERED · -20 GOLD');save();}enemies=enemies.filter(e=>{if(e.hp<=0){s.kills++;s.gold+=12;s.xp+=18;level();particles(e.x,e.y,'#bd83ff',18);save();return false;}return true;});if(boss){let dx=player.x-boss.x,dy=player.y-boss.y,d=Math.hypot(dx,dy)||1;boss.x+=dx/d*22*dt;boss.y+=dy/d*18*dt;if(d<62&&Math.random()<.012){s.hp=Math.max(0,s.hp-9);if(!s.hp){s.hp=100;s.gold=Math.max(0,s.gold-50);say('THE GUARDIAN PUSHED YOU BACK');save();}}if(boss.hit)boss.hit--;foe(boss,true);}enemies.forEach(e=>foe(e,false));hero(t);parts=parts.filter(p=>p.life-->0);parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.04;ctx.globalAlpha=Math.max(0,p.life/30);ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,3,3);});ctx.globalAlpha=1;if(damage){ctx.fillStyle='rgba(255,30,90,.12)';ctx.fillRect(0,0,W,H);damage--;}if(Math.floor(t/500)!==Math.floor((t-dt*1000)/500))hud();raf=requestAnimationFrame(frame);}
function open(){opened=true;$('sc30-screen').classList.add('open');resize();player.x=W*(s.px||.5);player.y=H*(s.py||.72);hud();last=0;cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);}
function close(){opened=false;$('sc30-screen').classList.remove('open');cancelAnimationFrame(raf);keys.up=keys.down=keys.left=keys.right=false;s.px=player.x/W;s.py=player.y/H;save();}
$('sc30-launch').addEventListener('click',open);$('sc30-close').addEventListener('click',close);window.addEventListener('resize',()=>{if(opened)resize();});window.addEventListener('pagehide',save);hud();
})();