const cv=document.getElementById('cv'),g=cv.getContext('2d'),W=320,H=180,Z=['Houses','Farm','Market','Hospital','Barracks','School'];
const C=[['Oakvale',.14,.42,'#5fae4e',1],['Redmoor',.29,.27,'#c95a49',1],['Sunport',.28,.66,'#e3b341',1],['Pinehill',.1,.74,'#3f8f6b',2],['Frostholm',.52,.18,'#a9d3de',2],['Goldcrest',.5,.47,'#d98c3f',2],['Duskwood',.55,.76,'#8a6bb0',3],['Ironpeak',.77,.25,'#8d8f99',3],['Coral Isle',.89,.55,'#e58aa0',4],['Highcrown',.75,.76,'#4a67b8',4]];
const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,Math.ceil(w),Math.ceil(h))};
const txt=(s,x,y,c='#fff')=>{g.font='bold 8px monospace';g.textAlign='center';g.lineWidth=2;g.strokeStyle='#2b2118';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
const cells=[];
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=Math.sin(x*.19+y*.13)*5+Math.sin(y*.27-x*.15)*4+Math.sin((x+y)*.6)*2;let id=-1,best=48;C.forEach((c,i)=>{const d=Math.hypot(x-c[1]*W+k,(y-c[2]*H-k)*1.15)+k*.6;if(d<best){best=d;id=i}});cells.push(id)}
const at=(x,y)=>x<0||y<0||x>=W||y>=H?-1:cells[y*W+x];
function drawMap(S){
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=at(x,y),n=[at(x+1,y),at(x-1,y),at(x,y+1),at(x,y-1)];
  r(x,y,1,1,i<0?(n.some(v=>v>=0)?'#7fc4d8':y%5==0&&(x*3+y*7)%41<4?'#4a86b5':'#2a5d8f'):n.some(v=>v!=i)?'#2b2118':S.winter&&(x*7+y*3)%3?'#e8eef2':C[i][3])}
 C.forEach(([n,u,v,,l],i)=>{const x=u*W,y=v*H;r(x-4,y-4,9,6,'#f2dfae');r(x-5,y-7,11,3,'#7a3326');
  if(S.towns[i]||(S.ally&&i==2)){r(x+6,y-12,1,11,'#2b2118');r(x+7,y-12,6,4,S.towns[i]?'#fff':'#5cd0ff')}
  if(S.towns[i]&&Object.keys(S.towns[i].warn).length)txt('!',x-9,y-4,'#ffd23f');
  txt(n,x,y+10);txt('★'.repeat(l),x,y+18,'#ffd23f')});
}
function drawCity(t,winter){
 r(0,0,W,H,winter?'#e8eef2':'#6fbf5a');r(0,84,W,12,'#b9a98a');r(102,0,8,H,'#b9a98a');r(210,0,8,H,'#b9a98a');
 Z.forEach((z,i)=>{const x=(i%3)*107,y=(i/3|0)*90,cx=x+53,b=y+70;
  if(!t.has.includes(z)){r(cx-20,b-16,40,16,'#9a7b4f');for(let k=0;k<5;k++)r(cx-20+k*9,b-22,3,8,'#4a2f1a')}
  else if(z=='Farm')for(let k=0;k<5;k++){r(cx-28,b-30+k*7,56,4,'#8a5a2b');for(let j=0;j<9;j++)r(cx-27+j*6,b-32+k*7,2,3,winter?'#fff':'#e3b341')}
  else{r(cx-22,b-22,44,22,{Houses:'#d9b56b',Market:'#c98a5a',Hospital:'#f4f4f4',Barracks:'#7f8f6a',School:'#a76b6b'}[z]);for(let k=0;k<8;k++)r(cx-26+k*2,b-23-k*2,52-k*4,2,winter?'#fff':'#7a3326');r(cx-4,b-11,8,11,'#4a2f1a');r(cx-17,b-16,8,7,'#8fd0e8');r(cx+9,b-16,8,7,'#8fd0e8');if(z=='Hospital'){r(cx-2,b-22,4,10,'#d33');r(cx-5,b-19,10,4,'#d33')}}
  txt(z,cx,b+10);const w=t.warn[z];if(w){r(cx+22,y+6,12,16,w>1?'#d33':'#ffd23f');txt('!',cx+28,y+18)}});
}
function drawPerson(n,room,winter){
 r(0,0,W,H,room?'#7a4a3a':winter?'#b8c6d8':'#8fd0e8');
 if(room){r(20,22,64,72,'#e9c46a');r(26,28,52,60,'#8fd0e8');r(230,18,70,120,'#4a2f1a');for(let i=0;i<24;i++)r(236+(i%8)*7,28+(i/8|0)*34,5,24,C[i%4][3])}
 else for(let i=0;i<6;i++){const h=60+i*37%40;r(i*53+3,144-h,47,h,C[i][3]);r(i*53,139-h,53,6,'#7a3326');r(i*53+12,154-h,9,11,'#ffe9a0')}
 r(0,144,W,36,room?'#8a2f3a':winter?'#e8eef2':'#8b8578');
 const s=[...n].reduce((a,c)=>a+c.charCodeAt(0),0),q=(a,b,w,h,c)=>r(160+a*1.8,b*1.8,w*1.8,h*1.8,c),shirt=C[s%10][3],hair=['#4a2f1a','#999999','#222222','#a5521f'][s%4];
 q(-22,58,44,42,shirt);q(-30,60,9,32,shirt);q(21,60,9,32,shirt);q(-30,92,9,7,'#e8b48a');q(21,92,9,7,'#e8b48a');q(-22,93,44,7,'#3a4a6b');q(-6,49,12,11,'#d29a72');q(-16,20,32,32,'#e8b48a');q(-18,15,36,11,hair);q(-18,24,5,16,hair);q(13,24,5,16,hair);q(-10,33,5,4,'#222');q(5,33,5,4,'#222');q(-6,44,12,2,'#8a3b2b');
 if(room){q(-6,58,12,22,'#fff');q(-2,60,4,24,'#a33');r(64,155,192,25,'#5a361f')}
}
