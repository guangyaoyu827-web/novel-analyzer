// Layered ink washes on paper
function paint(){
const c=document.querySelector('canvas'),g=c.getContext('2d')
let seed=97
const r=()=> (seed=seed*16807%2147483647)/2147483647
c.width=2400;c.height=380
g.fillStyle='#f1f4ef';g.fillRect(0,0,2400,380)
g.fillStyle='#df8565';g.beginPath();g.arc(1720,112,57,0,7);g.fill()
function line(x,y,X,Y,w=1){g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
function pine(x,y,h){
line(x,y,x,y-h,h*.03)
for(let j=0;j<45;j++){
let p=r()*.8;line(x,y-h+p*h,x+(r()-.5)*p*h*.62,y-h+p*h+h*.12,h*.025)
}}
for(let [l,base,amp,color] of [[0,210,130,'#b4c9c5'],[1,254,132,'#89aca9'],[2,310,145,'#528786'],[3,398,160,'#235b5c']]){
let grad=g.createLinearGradient(0,base-amp,0,base+25)
grad.addColorStop(0,color);grad.addColorStop(1,'#eef3ef')
g.strokeStyle=color
for(let x=0;x<2400;x++){
let f=0
for(let k=1;k<400;k*=2) f+=Math.sin(x*k/149+l*8+k*3)/k**.82
let y=base-amp*(.42+.35*f)+r()*5- Math.max(0,x-1840)*.28
g.fillStyle=l===3?color:grad;g.fillRect(x,y,1,380-y)
g.globalAlpha=.1;g.fillStyle='#194142';g.fillRect(x,y,1,r()*55);g.globalAlpha=1
if(l>=2&&r()<.24)pine(x,y+5,r()**3*(l===3?90:24)+6)
}}
g.fillStyle=g.strokeStyle='#183f40'
for(let t=0;t<6;t++){
let y=124+t*21,w=20+t*4
g.fillRect(2070-w*.56,y,w*1.12,25)
g.beginPath();g.moveTo(2070-w,y);g.quadraticCurveTo(2064,y,2070,y-18);g.quadraticCurveTo(2080,y,2070+w,y);g.lineTo(2070+w*.55,y+5);g.lineTo(2070-w*.55,y+5);g.fill()
}
line(2070,90,2070,120,3)
for(let j=0;j<9;j++){
let x=1410+r()*195,y=54+r()*75,w=5+r()*10
for(let d of [-1,1]){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+d*w*.3,y-w*.69,x+d*w,y-r()*w);g.lineWidth=2;g.stroke()}
}
let fade=g.createLinearGradient(580,0,1660,0)
fade.addColorStop(0,'#f1f4ef');fade.addColorStop(1,'#f1f4ef00');g.fillStyle=fade;g.fillRect(0,0,2400,380)
let im=g.getImageData(0,0,2400,380)
for(let i=0;i<im.data.length;i+=4){let n=(r()-.5)*16;for(let j=0;j<3;j++)im.data[i+j]+=n}
g.putImageData(im,0,0)
}
paint()
