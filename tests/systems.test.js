import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,validate,load,Economy,KEY} from '../js/save.js';
import {World,Run,PHYSICS,coinPattern} from '../js/world.js';
test('save defaults, corruption, old version and unavailable storage',()=>{assert.deepEqual(load({getItem:()=>'{broken'}),fresh());assert.deepEqual(validate({version:9}),fresh());assert.deepEqual(load(),fresh());assert.equal(validate({version:1,balance:-2}).balance,0)});
test('validated saves round trip',()=>{const s=fresh();s.balance=25;s.inventory.magnet=2;s.owned.push('rust');s.outfit='rust';assert.deepEqual(validate(s),s)});
test('purchase, insufficient funds, inventory and cosmetic ownership',()=>{const s=fresh(),e=new Economy(s);assert.equal(e.buy('magnet'),false);s.balance=100;assert.equal(e.buy('magnet'),true);assert.equal(s.balance,88);assert.equal(e.consume('magnet'),true);assert.equal(e.consume('magnet'),false);assert.equal(e.buy('rust',true),true);assert.equal(e.buy('rust',true),false);assert.equal(e.buy('invalid'),false)});
test('bank exactly once and reject invalid coins',()=>{const s=fresh(),e=new Economy(s);const r={id:'one',coins:5,distance:50,avoided:1};assert.equal(e.bank(r),true);assert.equal(e.bank(r),false);assert.equal(s.balance,5);assert.equal(e.bank({...r,id:'bad',coins:-5}),false)});
test('dealer outcomes persisted before return and reject bad wagers',()=>{const s=fresh();s.balance=100;let stored;const e=new Economy(s,()=>stored=JSON.stringify(s));assert.equal(e.flip(10,'heads',()=>0),'heads');assert.equal(JSON.parse(stored).balance,110);assert.equal(e.flip(10,'heads',()=>1),'tails');assert.equal(s.balance,100);for(const n of [0,-1,1.1,NaN,Infinity,101,Number.MAX_SAFE_INTEGER])assert.equal(e.flip(n,'heads'),null);assert.equal(e.flip(1,'bad'),null)});
test('seeded templates bounded over extended travel and conservative clearance',()=>{const a=new World(42),b=new World(42);a.generate(0);b.generate(0);assert.deepEqual(a.objects,b.objects);let last=-Infinity;for(let x=0;x<1e6;x+=100){a.generate(x);assert.ok(a.objects.length<100);for(const o of a.objects.filter(o=>o.type!=='coin'&&o.x>last)){assert.ok(o.x-last>=650);last=o.x;if(o.type==='gap')assert.ok(o.w<220*2*Math.abs(PHYSICS.jump)/PHYSICS.gravity)}}});
test('jump buffer, fixed-step landing, slide and death callback',()=>{const r=new Run(1);r.world.objects=[];r.world.next=1e8;r.jump();let dead=false;for(let i=0;i<100;i++)r.step(1/120,{sound(){}},()=>{},()=>dead=true,()=>false);assert.equal(dead,false);assert.equal(r.grounded,true);assert.equal(r.y,430)});
test('effects expire, speed changes stay bounded, collision rescue works',()=>{
 const step=r=>r.step(1/120,{sound(){}},()=>{},()=>{},()=>true);
 const r=new Run(5);r.world.next=1e8;r.effect='boost';r.timer=.01;step(r);assert.ok(r.scroll<=PHYSICS.boostSpeed/120);step(r);assert.equal(r.effect,null);
 r.world.objects=[{type:'crate',x:r.scroll+360,w:38}];step(r);assert.equal(r.immunity,2);
});
test('slide clears pipes; ordinary collision and gaps are fatal',()=>{
 let deaths=0;const r=new Run(3);r.world.next=1e8;r.world.objects=[{type:'pipe',x:360,w:95}];r.slide=1.0;
 r.step(1/120,{sound(){}},()=>{},()=>deaths++,()=>false);assert.equal(deaths,0);
 r.slide=0;r.step(1/120,{sound(){}},()=>{},()=>deaths++,()=>false);assert.equal(deaths,1);
 r.world.objects=[{type:'gap',x:0,w:10000}];for(let i=0;i<60;i++)r.step(1/120,{sound(){}},()=>{},()=>deaths++,()=>false);assert.ok(deaths>1);
});
test('rest prompt requires grounded safe terrain',()=>{
 const r=new Run(3);r.scroll=2500;r.world.next=1e8;r.world.objects=[];
 r.step(1/120,{sound(){}},()=>{},()=>{},()=>false);assert.equal(r.restAvailable,true);
 r.jump();r.step(1/120,{sound(){}},()=>{},()=>{},()=>false);assert.equal(r.restAvailable,false);
});
test('prototype keys cannot become owned items or inventory',()=>{
 const s=validate({version:1,owned:['constructor','__proto__'],equipped:'constructor'});assert.deepEqual(s.owned,['default']);assert.equal(s.equipped,'magnet');const e=new Economy(s);assert.equal(e.buy('constructor'),false);assert.equal(e.consume('__proto__'),false);
});
test('magnet increases collection range without duplicating a coin',()=>{
 const r=new Run(2);r.world.next=1e8;r.effect='magnet';r.timer=15;r.world.objects=[{type:'coin',x:460,y:350,w:8}];let coins=0;
 for(let i=0;i<2;i++)r.step(1/120,{sound(){}},()=>coins++,()=>{},()=>false);assert.equal(coins,1);assert.equal(r.coins,1);
});
test('boost breaks a crate but never protects against a gap',()=>{
 const r=new Run(2);r.world.next=1e8;r.effect='boost';r.timer=8;r.world.objects=[{type:'crate',x:360,w:38}];let deaths=0;
 r.step(1/120,{sound(){}},()=>{},()=>deaths++,()=>false);assert.equal(deaths,0);assert.equal(r.world.objects[0].done,true);
 r.world.objects=[{type:'gap',x:0,w:10000}];for(let i=0;i<100;i++)r.step(1/120,{sound(){}},()=>{},()=>deaths++,()=>false);assert.ok(deaths>0);
});
test('each hazard is avoidable across minimum, maximum and modified speeds',()=>{
 for(const distance of [0,2500])for(const effect of [null,'boost','slow'])for(const type of ['crate','pipe','gap','krail']){
 const r=new Run(8);r.distance=distance;r.scroll=distance*10;r.effect=effect;r.timer=100;r.world.next=1e9;
 const base=Math.min(360,220+distance*.07),speed=effect==='slow'?Math.max(180,base*.62):base*(effect==='boost'?1.2:1);
 r.world.objects=[{type,x:r.scroll+360+speed*.25,w:type==='gap'?80:type==='pipe'?95:type==='krail'?54:38}];
 if(type==='pipe')r.slide=1.0;else r.jump();
 let dead=false;for(let i=0;i<115;i++)r.step(1/120,{sound(){}},()=>{},()=>dead=true,()=>false);
 assert.equal(dead,false,type+' at '+speed);assert.equal(r.grounded,true);
 }
});

test('gap rewards never lure a jump over the pit; more coins sit on safe ground',()=>{
 for(const x of [1100,4000]){
 const gap={type:'gap',x,w:80},coins=coinPattern(gap);
 assert.equal(coins.length,10);
 assert.ok(coins.every(c=>c.y===405&&(c.x<=x-180||c.x>=x+gap.w+90)));
 }
});
test('coin patterns reward solid-ground jumps and pipe slides',()=>{
 for(const type of ['crate','krail','pipe']){
 const coins=coinPattern({type,x:1100,w:type==='krail'?54:38});
 assert.ok(coins.length>=13);
 assert.ok(coins.some(c=>type==='pipe'?c.y===416:c.y<=345));
 }
 const w=new World(42);let rail=false;for(let x=0;x<10000;x+=500){w.generate(x);rail ||= w.objects.some(o=>o.type==='krail')}assert.ok(rail);
});
