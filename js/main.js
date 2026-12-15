import {items,outfits,statement} from './data.js';
import {load,fresh,Economy,KEY} from './save.js';
import {Run} from './world.js';
import {render} from './renderer.js';
import {Audio} from './audio.js';
const screen=document.querySelector('#screen'),hud=document.querySelector('#hud'),touch=document.querySelector('#touch');
let storage;try{storage=localStorage}catch{}
let s=load(storage),state='title',run=null,locked=false,dialogue='',debug=new URLSearchParams(location.search).has('debug');
const audio=new Audio();
let dialogueTimer;
function typeDialogue(){
 const el=document.querySelector('#dialogue');if(!el||s.settings.reduced)return;
 const full=el.textContent;let count=0;el.textContent='';
 const skip=document.createElement('button');skip.textContent='Show dialogue';skip.className='skip-dialogue';el.after(skip);
 const finish=()=>{clearInterval(dialogueTimer);el.textContent=full;skip.remove()};
 skip.onclick=finish;
 dialogueTimer=setInterval(()=>{el.textContent=full.slice(0,++count);if(count>=full.length)finish()},24);
}

function notice(message){document.querySelector('#notice').textContent=message}
function persist(){try{storage.setItem(KEY,JSON.stringify(s))}catch{notice('Storage unavailable. Progress lasts only for this visit.')}}
let economy=new Economy(s,persist);
const button=(label,action,cls='')=>'<button class="'+cls+'" data-action="'+action+'">'+label+'</button>';
const panel=(title,body,back='station',cls='')=>'<section class="panel '+cls+'"><div class="top"><span class="eyebrow">THE STATION / '+s.balance+' COINS</span>'+button('← Back',back)+'</div><h2>'+title+'</h2>'+body+'</section>';
function show(next){
 clearInterval(dialogueTimer);state=next;hud.hidden=state!=='run';touch.hidden=state!=='run';let html='';
 if(next==='title')html='<div class="title"><div class="eyebrow">An endless departure / 01</div><h1>GOING<br><span>NOWHERE</span></h1><p class="subtitle">How far can you go<br>without getting anywhere?</p><div class="actions">'+button('Begin the journey →','start','primary')+button('The Station','station')+'</div><div class="actions">'+button('About the work','about')+button('Settings','settings')+'</div><p class="small">AN ENDLESS RUNNER. A FINITE MOMENT.<br>Original procedural artwork & sound</p></div>';
 if(next==='station')html='<div class="station-title"><div class="eyebrow">A place between departures</div><h2>The Station</h2><p>The next train is always the next train.</p><span>'+s.balance+' COINS / '+s.stats.best+' m PERSONAL BEST</span></div><nav class="station-links">'+button('Depart →','start','primary')+button('General shop','shop')+button('Wardrobe','wardrobe')+button('Dealer’s room','dealer')+button('Your record','stats')+button('Settings','settings')+button('About','about')+'</nav>';
 if(next==='shop')html=panel('Small comforts.', '<p>Temporary relief. Prices include the promise of more.</p><div class="grid">'+Object.entries(items).map(([id,i])=>'<article class="item"><h3>'+i.name+'</h3><p>'+i.description+'</p><p>In pocket: '+s.inventory[id]+'</p>'+button('Buy · '+i.price,'buy:'+id)+ ' '+button(s.equipped===id?'Equipped':'Equip','equip:'+id)+'</article>').join('')+'</div><div class="actions">'+button('Wardrobe','wardrobe')+button('Meet the dealer','dealer')+'</div>');
 if(next==='wardrobe')html=panel('Someone like you.','<p>Change what you carry on the outside.</p><div class="grid">'+Object.entries(outfits).map(([id,o])=>'<article class="item"><svg width="60" height="70" viewBox="0 0 60 70" aria-label="'+o.name+' outfit preview"><path fill="'+o.jacket+'" d="M15 24h30v30H15zM10 28h8v28h-8zM43 28h8v28h-8z"/><path fill="#b4aa93" d="M22 9h17v17H22z"/><path fill="'+o.scarf+'" d="M15 24h30v5H15z"/><path fill="#303c44" d="M18 54h9v16h-9zM33 54h9v16h-9z"/></svg><h3>'+o.name+'</h3>'+button(s.owned.includes(id)?s.outfit===id?'Wearing':'Wear':'Buy · '+o.price,(s.owned.includes(id)?'wear:':'cosmetic:')+id)+'</article>').join('')+'</div>');
 if(next==='dealer')html=panel('A little uncertainty.','<p class="dialogue" id="dialogue">'+(dialogue||(s.stats.best>=600?'“Further than before. And yet, here you are.”':s.visits>1?'“Back already? The coin hasn’t gone anywhere.”':'“You brought all that effort. Shall we make it lighter?”'))+'</p><p class="small">Fictional coins only. Each side: 50%. Win: net +wager. Lose: −wager. Results save before the animation.</p><label>Wager <input id="wager" type="number" min="1" max="'+s.balance+'" step="1" value="1"></label><label>Your side <select id="side"><option value="heads">Heads</option><option value="tails">Tails</option></select></label>'+button('Confirm & flip','flip','primary'), 'station','dealer');
 if(next==='stats')html=panel('A record of movement.','<dl>'+Object.entries({ 'Total distance':s.stats.distance+' m','Longest run':s.stats.best+' m','Completed runs':s.stats.runs,'Coins collected':s.stats.collected,'Coins spent in shops':s.stats.spent,'Obstacles passed':s.stats.avoided,'Power-ups used':s.stats.used,'Places seen':s.biomes.join(', ')}).map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'</dl><p class="dialogue">“The numbers say you have been somewhere.”</p>');
 if(next==='settings')html=panel('Make yourself comfortable.', ['music','ambience','sfx'].map(k=>'<label>'+k+' <input data-setting="'+k+'" type="range" min="0" max="1" step=".05" value="'+s.settings[k]+'"></label>').join('')+'<label><input data-setting="reduced" type="checkbox" '+(s.settings.reduced?'checked':'')+'> Reduced ambient motion</label><p>Space / W / ↑: jump · S / ↓: slide<br>E: use equipped item · Esc: pause · R: restart after death<br>Touch buttons offer the same actions.</p><p class="small">Progress is saved in this browser. Use one tab at a time. Unfinished runs are discarded on refresh.</p>'+button('Reset progress…','reset'));
 if(next==='about')html=panel('Going Nowhere.','<div class="eyebrow">Artist statement / draft for revision</div><p>'+statement.split('\n\n').join('</p><p>')+'</p><p class="small">Creative references: Subway Surfers, Undertale, The Last Night, Eastward, Dead Cells. Original Canvas placeholder graphics and Web Audio synthesis; no external game assets. Created with AI-assisted implementation. Full supplied statement and process notes are in the documentation.</p><p>Space / W / ↑ to jump. S / ↓ to slide. E to activate. Escape to pause.</p>');
 if(next==='pause')html=panel('Between steps.','<p>The world can wait.</p><div class="actions">'+button('Continue','resume','primary')+button('Abandon run','abandon')+'</div>','resume');
 if(next==='rest')html=panel('You may stay.','<p class="dialogue">“Nothing is expected of you here.”</p><p>No clock. No reward. No need to leave.</p><div class="actions">'+button('Keep going','resume')+button('Return to the Station · bank coins','bank')+'</div>','resume','rest-panel');
 if(next==='over')html=panel('Here we are again.','<p>'+Math.floor(run.distance)+' metres travelled. '+run.coins+' coins brought home.</p><p>Personal best: '+s.stats.best+' m</p><div class="actions">'+button('Play again (R)','start','primary restart-button')+button('The Station','station')+'</div>');
 screen.innerHTML=html;if(next==='dealer')typeDialogue();if(next!=='run')requestAnimationFrame(()=>screen.querySelector('button')?.focus({preventScroll:true}));
}
function start(){run=new Run();show('run');document.activeElement?.blur();notice('Space to jump. Down to slide. Your coins are banked when the run ends.')}
function die(){audio.sound('die');economy.bank(run);show('over')}
function input(action){if(state!=='run')return;if(action==='power'&&run.restAvailable){show('rest');return}if(action==='jump')run.jump();if(action==='slide'&&run.grounded)run.slide=1.0;if(action==='power'){const id=s.equipped;if(id==='chance'){notice('Second chance activates automatically on an ordinary collision.');return}if(run.effect){notice('Wait for the active effect to end.');return}if(economy.consume(id)){run.effect=id;run.timer=items[id].duration;audio.sound('power')}else notice('Your equipped pocket is empty. Visit the shop.')}
}
async function act(action){
 if(locked)return;
 const [a,id]=action.split(':');audio.sound('menu');
 if(a==='start')return start();
 if(a==='resume'){show('run');document.activeElement?.blur();return}
 if(a==='abandon'){notice('Unfinished run discarded.');run=null;return show('station')}
 if(a==='bank'){economy.bank(run);return show('station')}
 if(a==='rest'&&run?.restAvailable)return show('rest');
 if(a==='buy'||a==='cosmetic'){const ok=economy.buy(id,a==='cosmetic');notice(ok?'Purchased. Another small comfort.':'Not enough coins, or already owned.');return show(a==='buy'?'shop':'wardrobe')}
 if(a==='equip'){s.equipped=id;persist();return show('shop')}
 if(a==='wear'){if(s.owned.includes(id))s.outfit=id;persist();return show('wardrobe')}
 if(a==='reset'){if(confirm('Erase all locally saved progress? This cannot be undone.')){s=fresh();economy=new Economy(s,persist);persist();show('settings')}return}
 if(a==='flip'){
 const wager=Number(document.querySelector('#wager').value),choice=document.querySelector('#side').value;
 const result=economy.flip(wager,choice);if(!result){notice('Enter a positive whole-number wager within your balance.');return}
 locked=true;screen.querySelectorAll('button,input,select').forEach(el=>el.disabled=true);clearInterval(dialogueTimer);document.querySelector('.skip-dialogue')?.remove();document.querySelector('#dialogue').textContent='“For a moment, anything is possible.”';audio.sound('flip');
 setTimeout(()=>{locked=false;dialogue=result===choice?'“'+result+'. A little more. Does it feel different?”':'“'+result+'. The coin keeps no memory.”';show('dealer')},1500);return;
 }
 if(a==='dealer'){s.visits++;persist();dialogue=''}
 show(a);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(b)act(b.dataset.action)});
document.addEventListener('input',e=>{const k=e.target.dataset.setting;if(k){s.settings[k]=e.target.type==='checkbox'?e.target.checked:Number(e.target.value);persist()}});
document.querySelector('#sound').onclick=async()=>{try{const on=await audio.toggle();document.querySelector('#sound').textContent=on?'SOUND ON':'SOUND OFF'}catch{notice('Audio could not start in this browser.')}};
document.addEventListener('keydown',e=>{
 if(e.target.matches('input,select,textarea')&&e.code!=='Escape')return;
 if(e.code==='Escape'){e.preventDefault();if(locked)return;if(state==='run')show('pause');else if(state==='pause'||state==='rest')show('run');else if(!['title','station','over'].includes(state))show('station');return}
 if(e.code==='KeyR'&&state==='over'){start();return}
 if(state!=='run'||e.repeat||e.target.closest('button,a'))return;
 if(['Space','KeyW','ArrowUp','KeyS','ArrowDown','KeyE'].includes(e.code)){e.preventDefault();input(['Space','KeyW','ArrowUp'].includes(e.code)?'jump':['KeyS','ArrowDown'].includes(e.code)?'slide':'power')}
});
document.addEventListener('keyup',e=>{if(state==='run'&&['Space','KeyW','ArrowUp'].includes(e.code)&&run.vy<-220)run.vy=-220});
touch.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-input]');if(b){e.preventDefault();input(b.dataset.input)}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='run')show('pause')});
let previous=0,accumulator=0,visualTime=0;
function frame(ms){
 const dt=Math.min(.05,(ms-previous)/1000||0);previous=ms;accumulator+=dt;if(!document.hidden&&state!=='pause'&&state!=='rest')visualTime+=dt;
 while(accumulator>=1/120){if(state==='run'){run.step(1/120,audio,()=>audio.sound('coin'),die,()=>s.equipped==='chance'&&economy.consume('chance'));if(run.distance>540&&!s.biomes.includes('Underground')){s.biomes.push('Underground');persist()}}accumulator-=1/120}
 if(state==='run'){const markup='<span>'+Math.floor(run.distance).toString().padStart(5,'0')+' m</span><span>◈ '+run.coins+'</span><span>'+items[s.equipped].name+' · '+(run.timer>0?run.timer.toFixed(1)+'s':s.inventory[s.equipped])+'</span>'+(run.restAvailable?button('Rest here','rest'):'')+button('Ⅱ Pause','pause');if(!hud.children.length||run.restAvailable!==hud.classList.contains('has-rest')){hud.innerHTML=markup;hud.classList.toggle('has-rest',run.restAvailable)}else{const labels=[Math.floor(run.distance).toString().padStart(5,'0')+' m','◈ '+run.coins,items[s.equipped].name+' · '+(run.timer>0?run.timer.toFixed(1)+'s':s.inventory[s.equipped])];hud.querySelectorAll('span').forEach((el,i)=>{el.textContent=labels[i]})}}
 audio.update(s.settings,state,run?.distance||0);render(state,run,s,visualTime,debug,locked);requestAnimationFrame(frame);
}
show('title');requestAnimationFrame(frame);

// Read-only observability for reproducible browser QA; absent from normal sessions.
if(new URLSearchParams(location.search).has('capture')){
 Object.defineProperty(window,'gameSnapshot',{get:()=>({state,locked,balance:s.balance,inventory:{...s.inventory},outfit:s.outfit,
 run:run?{distance:run.distance,scroll:run.scroll,y:run.y,grounded:run.grounded,slide:run.slide,effect:run.effect,timer:run.timer,coins:run.coins,restAvailable:run.restAvailable,objects:run.world.objects.map(o=>({...o}))}:null})});
}
