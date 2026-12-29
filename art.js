function panorama(seed=1){
let rnd=()=> (seed=seed*16807%2147483647)/2147483647
let svg='<svg class="scene" viewBox="0 0 1600 950" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#205369"/><stop offset=".3" stop-color="#8ec4c2"/><stop offset=".51" stop-color="#ffcf91"/><stop offset=".72" stop-color="#f89569"/></linearGradient><radialGradient id="sun"><stop stop-color="#ffedb7"/><stop offset="1" stop-color="#ffbb77" stop-opacity="0"/></radialGradient><filter id="grain"><feTurbulence baseFrequency=".57" numOctaves="3" stitchTiles="stitch"/></filter></defs><rect width="1600" height="950" fill="url(#sky)"/><circle cx="1160" cy="453" r="550" fill="url(#sun)"/>'+nightSky()+'<ellipse class="solar"  cx="1160" cy="453" rx="105" ry="105" fill="#fff6ce"/>'
svg+='<g class="cirrus">'
for(let i=0;i<75;i++){
let x=rnd()*1800-200,y=120+rnd()*390,w=rnd()*370
svg+='<path fill="#fff6d8" opacity=".12" d="M'+x+' '+y+' q'+w*.4+' -'+rnd()*14+' '+w+' -9Z"/>'
}
svg+='</g><g class="birds" fill="none" stroke="#143746" stroke-width="2.2" stroke-linecap="round" opacity=".76"><path d="M1230 356q10 -6 21 2q6 -12 19 -13M1310 329q7 -5 14 1q4 -9 13 -10M1290 376q7 -5 14 1q4 -9 13 -10"/></g>'
let colors=['#c59886','#bb8070','#956d69','#68606a','#385362','#214451','#123541','#082731','#061d27']
let profiles=[[360,300,420,315,425,390,480,430,500,380,340],[320,390,280,430,390,470,525,480,530,460,380],[370,350,440,470,430,560,530,577,510,465,440],[380,460,420,490,550,510,610,590,570,520,470],[400,420,510,515,580,640,675,620,590,560,510],[420,490,560,610,600,690,725,680,640,570,540],[515,540,650,680,730,740,780,750,680,630,570],[550,630,680,730,760,820,855,810,750,700,610],[650,700,760,810,850,880,920,885,845,770,690]]
let lights=312
const spark=()=> (lights=lights*16807%2147483647)/2147483647
profiles.forEach((a,j)=>{
let p=[],noise=0
for(let x=0;x<=1600;x+=2){
let i=Math.min(9,Math.floor(x/160)),t=x/160-i
noise=noise*.94+(rnd()-.5)*(10-j*.8)
let y=a[i]*(1-t)+t*a[i+1]+noise+Math.sin(x/31+j)*7
p.push([x,Math.round(y)])
}
svg+='<path class="ridge ridge'+j+'" fill="'+colors[j]+'" d="M0 960L'+p.join(' ')+'V960Z"/>'
if(j<3)for(let k=3;k<790;k+=3){
let [x,y]=p[k],h=rnd()*88
svg+='<path fill="#ffe4c2" opacity=".17" d="M'+p[k-3]+' L'+x+' '+y+'l-'+h*.85+' '+h+'Z"/>'
}
if(j===3||j===5)svg+='<path class="mist" fill="#ffdca6" opacity=".10" d="M0 '+(j===3?555:695)+'q350 -45 660 0t950 -30v120H0Z"/>'
if(j>=3&&j<8){
 let lamps=''
 for(let k=0;k<17;k++){
  const mid=~~(spark()*760)+20
  for(let n=0;n<10;n++){
   let [x,y]=p[mid+~~(spark()*28)-14]
   lamps+='M'+x+' '+(y+~~(spark()*35)+12)+'h'+(1+~~(spark()*3))
  }
 }
 svg+='<path class="lights" d="'+lamps+'" stroke="'+(j%2?'#75fff3':'#ffb0c9')+'" stroke-width="1.8" opacity=".83"/>'
}
if(j>4)for(let [x,y] of p){
let h=(rnd()**3+.1)*(j-4)**2*(j==8?5:1.5)
svg+='<path class="pine ridge'+j+'" fill="'+colors[j]+'" d="M'+x+' '+(y-h)+'l'+h*.18+' '+(h+6)+'h-'+h*.36+'Z"/>'
}
})
return svg+'<rect width="100%" height="100%" filter="url(#grain)" opacity=".14"/></svg>'+wing()
}
function wing(){let lines='',cells=''
for(let i=0;i<=32;i++){
let t=i/32,x=10+t*300,y=110-315*t*(1-t),b=122-212*t*(1-t)
if(i%4==0)lines+='<path d="M'+x+' '+b+'L'+(i<16?149:169)+' 212"/>'
if(i<32)cells+='<path d="M'+x+' '+y+'q5 -4 10 '+((2*t-1)*9.8)+'L'+(x+9.7)+' '+(b+(2*t-1)*6.6)+'L'+x+' '+b+'Z" fill="'+(i<3||i>28?'#152c37':i==3||i==28?'#ffedce':i%2?'#ff5224':'#ff6329')+'" stroke="#c6361f" stroke-width=".6"/>'
}
return '<svg class="wing" viewBox="0 0 320 280" aria-hidden="true"><g fill="none" stroke="#142736" stroke-width=".85">'+lines+'</g>'+cells+'<path d="M10 110Q160 9 310 110Q160 34 10 110" fill="#9b2a1b"/><g class="pilot" fill="#102431"><circle cx="159" cy="211" r="6"/><path d="M154 216q-13 18 0 25l19 1 10 12 5-3-10-17-11-3-3-14Z"/><path fill="none" stroke="#102431" stroke-width="4" d="M158 226l-11-8-3-13m16 19 11-7 4-12"/></g></svg>'}

function roundSun(){
 const disc=document.querySelector('.scene .solar')
 if(!disc)return
 const box=disc.ownerSVGElement.getBoundingClientRect()
 if(!box.width||!box.height)return
 const radius=Math.min(box.width*.142,box.height*.105)
 disc.setAttribute('rx',radius*1600/box.width)
 disc.setAttribute('ry',radius*950/box.height)
}

function nightSky(){
 let seed=1211
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 let sky=`<defs>
 <radialGradient id="polar" cx=".74" cy=".58" r=".73"><stop stop-color="#fd55af"/><stop offset=".19" stop-color="#9442f4"/><stop offset=".4" stop-color="#372585"/><stop offset=".75" stop-color="#0a1438"/><stop offset="1" stop-color="#04091e"/></radialGradient>
 <linearGradient id="veil" x2=".06" y2="1"><stop stop-color="#4afbf5" stop-opacity="0"/><stop offset=".78" stop-color="#39ffe8" stop-opacity=".3"/><stop offset="1" stop-color="#32ffea" stop-opacity=".8"/></linearGradient>
 <linearGradient id="orb" x2="0" y2="1"><stop stop-color="#fff9df"/><stop offset=".54" stop-color="#ff9ac8"/><stop offset="1" stop-color="#ff3698"/></linearGradient>
 <filter id="soft" x="-25%" y="-100%" width="150%" height="300%"><feGaussianBlur stdDeviation="17"/></filter>
 </defs><g class="nightSky"><rect width="1600" height="950" fill="url(#polar)"/>
 <g filter="url(#soft)" opacity=".67"><path fill="url(#veil)" d="M-50 27L1700 -200V70C1350 65 1460 295 1080 188S600 310 300 254L-50 182Z"/><path fill="url(#veil)" opacity=".48" d="M750 -80L1700 -200V260Q1420 108 1210 272Q854 446 550 232Z"/></g>`
 for(let i=0;i<530;i++){
  let x=~~(random()*1600),y=~~(random()*492),r=random()**5*1.55+.45
  sky+='<circle cx="'+x+'" cy="'+y+'" fill="#deffff" opacity="'+(.22+random()*.78).toFixed(2)+'" r="'+r.toFixed(2)+'"/>'
  if(i%59===0)sky+='<path stroke="#a7fcff" opacity=".8" d="M'+x+' '+(y-5)+'v10m-5 -5h10"/>'
 }
 return sky+'</g>'
}

function descentFrames(heroSky){
 const w=heroSky.clientWidth,h=heroSky.clientHeight,wingEl=heroSky.querySelector('.wing')
 const compact=w<=760, size=wingEl.offsetWidth||wingEl.getBoundingClientRect().width
 const start=document.querySelector('header').getBoundingClientRect().bottom-heroSky.getBoundingClientRect().top+2
 const end=compact?document.querySelector('.intro small').getBoundingClientRect().top-heroSky.getBoundingClientRect().top-size*.61:Math.min(h*.59,h-215-size*.52)
 const frames=[]
 for(let i=0;i<=120;i++){
  const t=i/120
  const x=(compact ? .51:.765)+(compact ? .285:.105)*Math.cos(2*Math.PI*t+.12)+.53*t**8
  const y=start+Math.max(60,end-start)*(t+.03*Math.sin(t*2*Math.PI))
  const scale=1-.43*t,bank=-12*Math.sin(2*Math.PI*t+.23)+4*t
  frames.push({transform:'translate('+(x*w-size*.5)+'px,'+(y-size*.4*(1-scale))+'px) scale('+scale+') rotate('+bank+'deg)'})
 }
 return frames
}
