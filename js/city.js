// Original procedural pixel architecture. Cached layers keep detailed facades cheap.
import {rng} from './world.js';
const WIDTH=1920;
const layers=[];
function layer(index){
 const canvas=document.createElement('canvas');canvas.width=WIDTH;canvas.height=430;
 const c=canvas.getContext('2d'),random=rng(1900+index*391);
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)};
 const palette=[
  {body:'#42364e',side:'#393048',edge:'#65506a',window:['#725971','#785d79','#978080']},
  {body:'#302e43',side:'#25283b',edge:'#605067',window:['#536786','#668298','#b48893','#827391']},
  {body:'#262637',side:'#202432',edge:'#66546d',window:['#527c91','#86a7a7','#ca8b99','#c2a38e']}
 ][index];
 let x=-10;
 while(x<WIDTH){
  const w=Math.floor(48+random()*(index===2?90:65)),h=Math.floor(100+random()*(index===0?160:265));
  const y=430-h,style=Math.floor(random()*4);
  rect(x,y,w,h,palette.body);rect(x+w-12,y,12,h,palette.side);
  // Pitched roofs, stepped crowns, antennae and service housings.
  if(style===0){for(let k=0;k<6;k++)rect(x+8+k*4,y-3-k*4,Math.max(4,w-28-k*8),4,palette.body)}
  else if(style===1){rect(x+10,y-18,w-30,18,palette.body);rect(x+18,y-28,w-48,10,palette.side)}
  else if(style===2){c.fillStyle=palette.edge;c.beginPath();c.moveTo(x,y);c.lineTo(x+19,y-15);c.lineTo(x+w-15,y-15);c.lineTo(x+w,y);c.fill();for(let k=20;k<w-15;k+=13)rect(x+k,y-12,6,9,palette.side)}
  rect(x+10,y-39,1,39,palette.edge);rect(x+9,y-40,2,2,index===0?'#aa819a':'#e191a1');
  rect(x,y,w,2,palette.edge);rect(x,y,2,h,palette.edge);
  const pitch=index===0?10:7;
  for(let row=8;row<h;row+=pitch){
   if(style===3&&index>0)rect(x+4,y+row,w-20,1,'#61516788');
   for(let col=6;col<w-18;col+=7){
    const lit=random();
    if(lit>.43)rect(x+col,y+row,style===3?4:2,index===0?2:3,palette.window[Math.floor(random()*palette.window.length)]);
    else if(index===2)rect(x+col,y+row,3,2,'#35364a');
   }
  }
  if(index>0){
   for(let k=0;k<3;k++)rect(x+6+k*(w-20)/3,y+5,1,h-5,'#79627644');
   rect(x-3,y+h*.55,w+3,3,palette.side);rect(x-3,y+h*.55,w+3,1,palette.edge);
  }
  if(index===2&&random()>.35){
   const sx=x+w-27,sy=y+27,neon=random()>.5?'#e17eae':'#62b9c8';
   rect(sx-2,sy-2,24,71,'#171e30');rect(sx,sy,20,67,'#70435d');
   rect(sx,sy,1,67,neon);rect(sx+19,sy,1,67,neon);
   c.font='bold 12px monospace';c.fillStyle=neon;
   ['N','E','X'].forEach((v,i)=>c.fillText(v,sx+6,sy+17+i*15));
   c.font='5px monospace';c.fillText('CREDIT',sx+2,sy+61);
  }
  if(index===2&&w>95){
   const sy=y+Math.min(h-60,95);
   rect(x+12,sy,w-38,33,'#65354f');rect(x+12,sy,w-38,1,'#e986a7');rect(x+12,sy+32,w-38,1,'#e986a7');
   c.fillStyle='#efb6ba';c.font='bold 8px monospace';c.fillText('STAY USEFUL',x+17,sy+13);c.font='6px monospace';c.fillText('NEX / CIVIC SYSTEMS',x+17,sy+25);
  }
  x+=w+Math.floor(5+random()*16);
 }
 return canvas;
}
export function city(c,scroll,t,reduced){
 if(!layers.length)for(let i=0;i<3;i++)layers.push(layer(i));
 c.fillStyle='#29283e';c.fillRect(0,0,960,430);
 // Fixed stars and stepped cloud bands, not flashing particles.
 for(let i=0;i<130;i++){const x=(i*137)%960,y=(i*47)%155;c.fillStyle=i%4?'#7c71904a':'#ac9ca65c';c.fillRect(x,y,1,1)}
 const shift=reduced?0:t*1.4;
 for(let band=0;band<5;band++){
  c.fillStyle=['#533c58','#795061','#bd727e','#e39b93','#79536b'][band];
  for(let x=-8;x<968;x+=8){
   const y=140+band*8+Math.round((Math.sin((x+shift)/97)*12+Math.sin((x+shift)/39)*4)/3)*3;
   c.fillRect(x,y,8,band===4?29:11);
  }
 }
 for(let i=0;i<3;i++){
  const reverse=i===0&&scroll/10>900&&Math.floor(scroll/1800)%4===1;
  const offset=((scroll*[.08,.25,.55][i]*(reverse?-1:1))%WIDTH+WIDTH)%WIDTH;
  c.drawImage(layers[i],-Math.floor(offset),0);
  if(offset>WIDTH-960)c.drawImage(layers[i],WIDTH-Math.floor(offset),0);
 }
 // Localized purple mist leaves facade details visible.
 const mist=c.createLinearGradient(0,300,0,430);mist.addColorStop(0,'#87658200');mist.addColorStop(1,'#87658232');c.fillStyle=mist;c.fillRect(0,300,960,130);
}
