import {outfits} from './data.js';
const c=document.querySelector('canvas').getContext('2d');
function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),w,h)}
function text(s,x,y,size=12,color='#c6ab75'){c.fillStyle=color;c.font=size+'px monospace';c.fillText(s,x,y)}
function glow(x,y,r,color){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function lamp(x,y,warm=true){rect(x,y,4,430-y,'#39484d');rect(x-20,y,45,5,'#63767b');rect(x-15,y+5,30,3,warm?'#d4bf8f':'#91bbc1');glow(x,y+25,100,warm?'#b39a5122':'#80c8d022')}
export function character(x,y,t,outfit,pose='idle',effect=null){
 const o=outfits[outfit];const sliding=pose==='slide',rest=pose==='rest';const bob=pose==='run'?Math.sin(t*18)*2:0;
 c.save();c.translate(Math.round(x),Math.round(y+bob));if(sliding)c.scale(1.3,.48);if(pose==='death'){c.rotate(-1.2);c.translate(15,-12)}
 const stride=pose==='run'?Math.sin(t*18)*8:rest?10:2;
 if(rest)c.translate(0,10);
 rect(-10,-22,8,22-stride,'#29363b');rect(3,-22,8,22+stride,'#242e35');rect(-13,-3-stride,13,5,'#11171c');rect(3,-3+stride,15,5,'#11171c');
 if(pose==='jump'||pose==='fall'){rect(-22,-45,8,pose==='jump'?12:22,o.jacket);rect(16,-49,7,16,o.jacket)}
 rect(-14,-44,28,28,o.jacket);rect(-17,-40,7,24,'#28363c');rect(11,-40,6,22,o.jacket);rect(-8,-60,18,19,'#b4aa93');rect(-10,-62,21,9,'#26343a');rect(7,-51,3,3,'#1a2028');rect(-12,-44,27,5,o.scarf);rect(-30,-43+Math.sin(t*7)*2,20,5,o.scarf);
 if(effect){c.strokeStyle='#c6ab7588';c.beginPath();c.arc(0,-28,40+Math.sin(t*4)*3,0,Math.PI*2);c.stroke()}
 c.restore();
}
export function render(state,run,s,t,debug=false,flip=false){
 const playing=['run','pause','over','rest'].includes(state)&&run;
 const scroll=playing?run.scroll:s.settings.reduced?0:t*15;
 const phase=playing?run.distance%1200:0;
 const underground=playing?Math.min(1,Math.max(0,(phase-540)/100),Math.max(0,(1200-phase)/100)):0;
 rect(0,0,960,540,'#15232d');
 const sky=c.createLinearGradient(0,0,0,430);sky.addColorStop(0,'#242c3e');sky.addColorStop(.55,'#394755');sky.addColorStop(1,'#596f74');c.fillStyle=sky;c.fillRect(0,0,960,430);
 glow(740,105,190,'#94b6c01b');glow(190,270,230,'#9160841c');rect(735,81,26,26,'#a9b7b533');
 for(let layer=0;layer<3;layer++){
 const bw=layer===0?100:150;const anomaly=playing&&run.distance>900&&Math.floor(run.distance/180)%4===1;
 const offset=scroll*[.08,.25,.55][layer]*(layer===0&&anomaly?-1:1);
 for(let i=-2;i<12;i++){const worldIndex=Math.floor(offset/bw)+i;const x=i*bw-offset%bw;const h=90+((worldIndex*73+layer*47)%130+130)%130;const y=420-h-layer*22;
 rect(x,y,bw-9,h+100,['#384a53','#3e535d','#435d66'][layer]);rect(x+7,y-5,bw-24,5,'#4a5d65');rect(x+19,y-20,3,20,'#394f58');
 for(let row=0;row<8;row++)for(let col=0;col<5;col++){const lit=(worldIndex+row*3+col*7)%5===0;rect(x+13+col*23,y+16+row*23,7,11,lit?'#bcab735c':'#263c4566')}
 if(layer===1){
 // Corporate towers, rooftop antennae and external utility ducts.
 rect(x+40,y-38,5,38,'#344751');rect(x+32,y-28,22,2,'#70868b');
 rect(x+42,y-40,2,3,'#bb717b');rect(x+112,y+10,9,h-10,'#30434d');
 for(let k=0;k<3;k++)rect(x+108,y+28+k*40,18,3,'#64777a55');
}
if(layer===2){
 rect(x+10,y+40,65,2,'#85929233');rect(x+80,y+30,23,110,'#172b33');
 const neon=worldIndex%2===0?'#7eb7b6':'#b285a6';
 rect(x+83,y+35,2,98,neon);glow(x+85,y+80,58,worldIndex%2===0?'#76c1c522':'#b972a222');
 if(Math.abs(worldIndex)%3===0){
  rect(x+15,y+60,45,71,'#222d3b');rect(x+15,y+60,2,71,neon);
  text('N',x+31,y+78,12,neon);text('E',x+31,y+93,12,neon);text('X',x+31,y+108,12,neon);
  text('CREDIT',x+19,y+124,7,'#b9b6be');
 }
 rect(x+15,y+145,48,20,'#33434b');for(let k=0;k<5;k++)rect(x+20,y+149+k*3,36,1,'#66777b');
}
 }
 }
 // Suspended cables and a distant patrol drone remain above the play space.
 c.strokeStyle='#23343d99';c.lineWidth=2;
 for(let i=-1;i<5;i++){const x=i*340-(scroll*.4)%340;c.beginPath();c.moveTo(x,125);c.quadraticCurveTo(x+160,205,x+340,132);c.stroke()}
 const droneX=760+(s.settings.reduced?0:Math.sin(t*.18)*80),droneY=125+(s.settings.reduced?0:Math.sin(t*.7)*5);
 rect(droneX-17,droneY,34,7,'#283840');rect(droneX-27,droneY-3,17,2,'#778f94');rect(droneX+10,droneY-3,17,2,'#778f94');
 rect(droneX-2,droneY+6,4,3,'#c58d96');glow(droneX,droneY+8,30,'#ba728519');
 // The tunnel enters as a gradual architectural overlay.
 c.globalAlpha=underground;rect(0,0,960,430,'#29363b');
 for(let i=-1;i<7;i++){const x=i*210-(scroll*.55)%210;rect(x,65,15,365,'#3f4a4c');rect(x,65,210,13,'#56615e');rect(x+25,120,145,230,'#26373e');rect(x+38,135,120,3,'#33474c');rect(x+55,89,80,4,'#bdad83');glow(x+95,100,100,'#c2a86522');text('SECTOR 00 / AUTHORIZED',x+29,310,8,'#92a5a6');rect(x+28,328,115,1,'#6c999a');rect(x+143,144,15,8,'#5c7076');rect(x+146,150,4,3,'#ca8491');glow(x+148,152,25,'#b96d881c')}
 for(let y=20;y<60;y+=12)rect(0,y,960,4,'#4f5a57');c.globalAlpha=1;
 c.globalAlpha=1-underground;
 if(!s.settings.reduced){c.strokeStyle='#b9ced218';c.beginPath();for(let i=0;i<95;i++){const x=(i*97+t*75)%1000,y=(i*71+t*240)%480;c.moveTo(x,y);c.lineTo(x-5,y+18)}c.stroke()}
 c.globalAlpha=1;
 // Haze softens distant architecture without blurring the gameplay layer.
 const haze=c.createLinearGradient(0,210,0,430);
 haze.addColorStop(0,'#a4b8bb00');haze.addColorStop(1,'#a4b8bb26');
 c.fillStyle=haze;c.fillRect(0,160,960,270);
 const signX=730-(scroll*.25)%1300;
 rect(signX,180,200,58,'#18242be8');rect(signX,180,200,2,'#a29372');text(playing?['YOU ARE ALMOST THERE.','EARN MORE. BECOME MORE.','PROGRESS IS MANDATORY.','REST IS LOST REVENUE.','PLEASE CONTINUE.'][Math.min(4,Math.floor(run.distance/300))]:'YOU ARE ALMOST THERE.',signX+12,205,12);text('NEX CIVIC / PRODUCTIVITY DIVISION',signX+12,224,8,'#92b4b8');rect(signX,180,200,2,'#87aaa9');glow(signX+100,200,110,'#6ea8b91b');
 rect(0,430,960,110,'#15212a');rect(0,430,960,6,'#8a9999');rect(0,440,960,8,'#35454a');
 for(let i=0;i<30;i++){const x=i*44-scroll%44;rect(x,435,24,3,'#c6ab7577');rect(x,476,2,64,'#263940');rect(x,492,40,2,'#23333b')}
 // Wet pavement carries broken reflections below the collision surface.
 for(let i=-1;i<7;i++){
 const x=i*185-(scroll*.55)%185;
 for(let k=0;k<5;k++)rect(x+Math.sin(k*2+i)*7,456+k*8,32-k*4,2,i%2===0?'#71aaa322':'#ac789329');
 }
 const cameraX=470-(scroll*.55)%1200;
 rect(cameraX,235,4,75,'#465c66');rect(cameraX-14,232,24,9,'#829293');rect(cameraX-16,235,4,4,'#c68b97');
 text('CIVIC EYE',cameraX-25,325,7,'#9aa7a6');
 lamp(180-(scroll*.55)%1100,240,false);lamp(900-(scroll*.55)%1100,215,false);
 if(playing){
 for(const o of run.world.objects){const x=o.x-scroll;if(o.type==='gap'){rect(x,430,o.w,110,'#080e13');rect(x-4,430,4,20,'#c6ab75');rect(x+o.w,430,4,20,'#c6ab75')}
 if(o.type==='crate'){rect(x,393,o.w,37,'#77584d');rect(x,393,o.w,4,'#cfaa80');rect(x+5,400,o.w-10,24,'#473b38');for(let j=0;j<3;j++)rect(x+5+j*11,401,5,21,'#a98763')}
 if(o.type==='krail'){
 c.fillStyle='#778589';c.beginPath();c.moveTo(x,430);c.lineTo(x+8,415);c.lineTo(x+15,398);c.lineTo(x+o.w-15,398);c.lineTo(x+o.w-8,415);c.lineTo(x+o.w,430);c.closePath();c.fill();
 rect(x+15,398,o.w-30,4,'#d1ccc0');rect(x+8,416,o.w-16,5,'#c6ab75');
 for(let j=12;j<o.w-10;j+=14)rect(x+j,416,7,5,'#29333a');
 rect(x+3,427,o.w-6,3,'#46545b');
 }
 if(o.type==='pipe'){rect(x,342,o.w,53,'#34464e');rect(x,389,o.w,6,'#c6ab75');for(let j=0;j<o.w;j+=20)rect(x+j,383,10,6,'#171f27')}
 if(o.type==='coin'&&!o.collected){glow(x,o.y,15,'#d8bd8325');c.fillStyle='#d7bd85';c.beginPath();c.ellipse(x,o.y,5,7,0,0,Math.PI*2);c.fill();rect(x-1,o.y-4,2,8,'#f0dfb5')}
 if(debug&&o.type!=='coin'){c.strokeStyle='#ff7777';c.strokeRect(x,o.type==='crate'?393:o.type==='krail'?398:o.type==='gap'?430:342,o.w,o.type==='crate'?37:o.type==='krail'?32:53)}
 }
 for(const p of run.particles){c.globalAlpha=p.life*2;text('+1',p.x-scroll,p.y-(.5-p.life)*60,14);c.globalAlpha=1}
 if(run.restAvailable||state==='rest'){rect(530,400,100,8,'#927f60');rect(540,408,5,22,'#4b514e');rect(615,408,5,22,'#4b514e');lamp(650,260);text('YOU MAY STAY.',530,375,11)}
 character(state==='rest'?570:360,run.y,t,s.outfit,state==='rest'?'rest':state==='over'?'death':run.slide>0&&run.grounded?'slide':run.grounded?'run':run.vy<0?'jump':'fall',run.effect||run.immunity>0);
 if(debug){c.strokeStyle='#80ffcc';c.strokeRect(346,run.y-(run.slide?23:51),28,run.slide?23:51);text('OBJECTS '+run.world.objects.length,20,100)}
 }else{
 // Station's warm platform, bench and departure board.
 lamp(650,180);rect(510,310,230,70,'#1b262b');rect(515,315,220,60,'#665b4266');text('DEPARTURES',532,335,12);text('NOWHERE       DELAYED',532,358,12,'#b8b19d');
 rect(540,395,150,8,'#81715c');rect(550,403,6,27,'#444b49');rect(675,403,6,27,'#444b49');character(775,430,t,s.outfit,'idle');
 }
 if(state==='dealer'){
 rect(0,0,960,540,'#100f10cc');glow(730,230,220,'#a883443b');rect(730,0,3,100,'#6b6251');rect(690,100,80,8,'#ad9673');rect(683,270,100,120,'#22292a');rect(709,224,45,48,'#6c6257');rect(700,216,62,20,'#151c20');rect(708,238,50,18,'#151b20');rect(680,350+(flip?Math.sin(t*8)*10:Math.sin(t)*2),30,18,'#8a7e6a');rect(765,350+(flip?Math.cos(t*8)*10:Math.cos(t)*2),30,18,'#8a7e6a');rect(610,370,250,20,'#6f5140');rect(627,390,12,150,'#372d27');rect(830,390,12,150,'#372d27');const cy=flip?285-Math.abs(Math.sin(t*8))*90:355;rect(736,cy,flip?4+Math.abs(Math.cos(t*15))*12:14,6,'#d9bb79');
 }
 // A near foreground layer stays below the collision plane.
 for(let i=-1;i<10;i++){const x=i*155-(scroll*1.15)%155;rect(x,520,65,20,'#0b141b');rect(x+5,510,3,30,'#18282e')}
 const vignette=c.createRadialGradient(480,270,180,480,270,590);vignette.addColorStop(0,'transparent');vignette.addColorStop(1,'#16232b44');c.fillStyle=vignette;c.fillRect(0,0,960,540);
}
