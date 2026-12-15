export const PHYSICS={gravity:1800,jump:-620,ground:430,maxSpeed:360,boostSpeed:432};
export function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// Gap rewards stay on solid ground: never advertise a jump that ends in a pit.
export function coinPattern(hazard){
 const {x,type,w}=hazard,coins=[];
 const coin=(cx,y)=>coins.push({type:'coin',x:cx,y,w:8});
 for(let i=0;i<5;i++)coin(x-300+i*28,405);
 if(type==='crate'||type==='krail'){
  for(let i=0;i<5;i++)coin(x+w/2-60+i*30,345-Math.sin(i/4*Math.PI)*45);
 }else if(type==='pipe'){
  for(let i=0;i<3;i++)coin(x+15+i*30,416);
 }
 for(let i=0;i<5;i++)coin(x+w+90+i*28,405);
 return coins;
}
export class World{
 constructor(seed=Date.now()){this.random=rng(seed);this.objects=[];this.next=1100}
 generate(scroll){
  while(this.next<scroll+1600){
   const type=['crate','pipe','gap','krail'][Math.floor(this.random()*4)];
   const hazard={x:this.next,type,w:type==='gap'?80:type==='pipe'?95:type==='krail'?54:38,done:false};
   this.objects.push(hazard,...coinPattern(hazard));
   this.next+=650+this.random()*200;
  }
  this.objects=this.objects.filter(o=>o.x>scroll-200&&!o.collected);
 }

}
export class Run{
 constructor(seed){this.id=crypto.randomUUID();this.world=new World(seed);this.scroll=0;this.distance=0;this.coins=0;this.avoided=0;this.y=430;this.vy=0;this.grounded=true;this.coyote=.1;this.buffer=0;this.slide=0;this.effect=null;this.timer=0;this.immunity=0;this.nextRest=250;this.restAvailable=false;this.particles=[]}
 jump(){this.buffer=.12}
 step(dt,input,onCoin,onDie,onCollision){
 this.slide=Math.max(0,this.slide-dt);this.buffer-=dt;this.coyote=this.grounded?.1:this.coyote-dt;this.immunity=Math.max(0,this.immunity-dt);
 this.timer=Math.max(0,this.timer-dt);if(!this.timer)this.effect=null;
 const baseSpeed=Math.min(360,220+this.distance*.07);
 const speed=this.effect==='slow'?Math.max(180,baseSpeed*.62):baseSpeed*(this.effect==='boost'?1.2:1);
 this.scroll+=speed*dt;this.distance=this.scroll/10;this.world.generate(this.scroll);
 if(this.buffer>0&&this.coyote>0){this.vy=-620;this.grounded=false;this.coyote=0;this.buffer=0;input.sound('jump')}
 this.vy+=1800*dt;const old=this.y;this.y+=this.vy*dt;
 const px=this.scroll+360;const gap=this.world.objects.some(o=>o.type==='gap'&&px>o.x+6&&px<o.x+o.w-6);
 this.grounded=false;if(!gap&&this.vy>=0&&old<=430&&this.y>=430){this.y=430;this.vy=0;this.grounded=true}
 const h=this.slide>0&&this.grounded?23:51;
 for(const o of this.world.objects){
 const dx=o.x-px;
 if(o.type==='coin'){const range=this.effect==='magnet'?160:25;if(Math.abs(dx)<range&&Math.abs(o.y-(this.y-h/2))<(this.effect==='magnet'?160:38)&&!o.collected){o.collected=true;this.coins++;this.particles.push({x:o.x,y:o.y,life:.5});onCoin()}continue}
 if(!o.done&&o.x+o.w<px-15){o.done=true;this.avoided++}
 if(o.type==='gap'||o.done||this.immunity>0)continue;
 const top=o.type==='pipe'?342:o.type==='krail'?398:393,bottom=o.type==='pipe'?395:430;
 if(dx<14&&dx+o.w>-14&&this.y-5>top&&this.y-h+5<bottom){
 if(this.effect==='boost'){o.done=true;continue}
 if(onCollision()){this.immunity=2;o.done=true}else{onDie();return}
 }
 }
 if(this.y>570){onDie();return}
 this.restAvailable=this.distance>=this.nextRest&&this.distance<this.nextRest+45&&this.grounded&&!this.world.objects.some(o=>o.type!=='coin'&&o.x+o.w>px-25&&o.x<px+120);if(this.distance>this.nextRest+45)this.nextRest+=300;
 this.particles=this.particles.filter(p=>(p.life-=dt)>0);
 }
}
