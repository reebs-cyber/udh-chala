const auroraPreview=['aurora.html','descent.html'].includes(location.pathname.split('/').pop())
let page=location.pathname.split('/').pop().split('.')[0]||'index',params=new URLSearchParams(location.search),home=auroraPreview||page==='index',one=page==='site',dest=Object.hasOwn(placeById,params.get('id'))?placeById[params.get('id')]:undefined
const rootTheme=document.documentElement
let dark=auroraPreview||params.get('theme')==='neon'
try{if(!auroraPreview&&params.has('theme'))localStorage.setItem('udh-night',dark?'on':'off');if(!auroraPreview&&!params.has('theme'))dark=localStorage.getItem('udh-night')==='on'}catch{}
rootTheme.classList.toggle('neon',dark)
let button=(url,label)=>'<a class="btn" href="'+url+'">'+label+'　 →</a>'
let unique=k=>[...new Set(records.map(d=>d[k]))].sort()
let header='<header><a class="brand" href="index.html"><span class="logoMark m0"><svg aria-hidden="true" viewBox="0 0 72 62"><path fill="var(--sail)" d="M2 39C5 10 41-3 70 16C49 10 19 20 2 39Z"/><path fill="var(--sail)" d="M10 36Q33 13 67 19Q47 21 33 31L27 29Z"/><path d="M9 36 35 49 59 21M29 31 35 49" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="37" cy="44" r="3.8" fill="currentColor"/><path d="m31 48 8 7 9-4" fill="none" stroke="currentColor" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>UDH <b>CHALA</b></span></span></a>'
function socialLink(url){
 return url?'<a class="source" href="'+url+'" target="_blank" rel="noopener">Instagram ↗</a>':''
}
function contact(d){
 return `<article class="contact directContact"><small>Fly with</small><h2>${d.provider}</h2>
 <div class="reach"><a class="btn" href="${d.i===513?'https://wa.me/91'+d.phone.slice(3):'tel:'+d.phone}">${d.i===513?'WhatsApp':'Call'} ${tel(d.phone)}</a>
 <a class="source" target="_blank" rel="noopener" href="${d.site}">Website ↗</a>${socialLink(d.instagram)}</div>
 <p>Confirm the meeting point, permission to fly and total price before travelling or paying. <a class="inline" href="safety.html">Check credentials and safety questions ↗</a></p></article>`
}
const el=id=>document.getElementById(id),esc=safeText
const pages={index:'Home',atlas:'Explore Map',training:'Training',about:'About Us'}
const navigation=Object.entries(pages).map(([k,v])=>`<a href="${k}.html" ${page===k?'class="active" aria-current="page"':''}>${v}</a>`).join('')
header+='<nav aria-label="Main">'+navigation+'</nav><button id="nightMode" type="button" aria-label="Dark mode" aria-pressed="'+dark+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="moon" d="M21 14A9 9 0 0 1 10 3a9.1 9.1 0 1 0 11 11Z"/><g class="sunny"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></g></svg><span>Night</span></button></header>'
const footer='<footer>'+navigation+'<a href="safety.html">Before you fly</a></footer>'
const tel=n=>n.replace(/^(\+91)(\d{5})(\d{5})$/,'$1 $2 $3')
const fare=d=>d.fare||['--','--']
const feature=[0,11],pics={0:1,11:3,49:4,118:4}
const mapIntro=`<section class="mapIntro"><div><small>Interactive atlas</small><h2>Where will you fly?</h2><p><a class="atlasIndex" href="atlas.html?mode=places">Browse places across 28 States & 4 Union Territories ↗</a></p><a href="atlas.html?mode=fly" class="routeChoice">Where I can fly <span>${records.length} areas ↗</span></a><a href="atlas.html?mode=learn" class="routeChoice motor">Where I can learn <span>${trainingPlaces.filter(r=>!r[10]).length} providers ↗</span></a></div><div class="mini" aria-label="Featured flying areas"><a class="mapBase" href="atlas.html" aria-label="Explore all flying locations"></a>${[0,2,123,6,513].map(i=>{let d=byId[i];return `<a class="mapPin ${d.kind==='Powered'?'motor':''}" style="left:${(+d.x-60)*2.5}%;top:${(40-d.y)*100/37}%" href="atlas.html?q=${encodeURIComponent(d.name)}">${d.name.split(' · ')[0]}</a>`}).join('')}<a class="mapEnter" href="atlas.html">Explore Map ↗</a></div></section>`
const highlights=`<main class="showcase">${mapIntro}${home&&!auroraPreview?flightCarousel():""}<div class="paths"><a href="training.html"><small>Take the controls</small><h3>Learn to fly ↗</h3>Compare training days, course fees and schools.</a><a href="operators.html"><small>Plan your trip</small><h3>Who can I fly with? ↗</h3>Find contact details for flight operators.</a></div><section class="trustInvite"><small>Fly informed</small><h2>Choose your flight with confidence.</h2><p>Understand pilot credentials, official school accreditation and the questions to ask before booking.</p><a class="btn" href="safety.html">Before you fly →</a></section></main>`
const searchText=v=>String(v).normalize('NFD').replace(/[\u0300-\u036f’']/g,'').replace(/[-–·,]/g,' ').toLowerCase().trim()
const searchTerms=v=>searchText(v).split(/\s+/)
function matchesFlight(d,terms){
 const text=searchText([d.name,d.state,d.district,d.provider,d.region,d.type,d.search].join(' '))
 return terms.every(t=>['patna','viha'].includes(t)?text.split(/\s+/).includes(t):text.includes(t))
}
const who=page==='operators'
const menu=(name,label,items)=>`<select name="${name}" aria-label="${label}"><option value="">${label}</option>${items.map(v=>`<option>${v}</option>`).join('')}</select>`
const browse=`<small>India · ${unique('state').length} states and territories</small><h1>${who?'Who can I fly with?':'Where to fly'}</h1><p>${who?'Contact the flight team directly to confirm availability.':'Choose a tandem flight with a pilot or a motor-powered ride. Prices are package examples. Confirm availability and final costs before booking.'}</p>
<form id="find"><input type="search" name="q" placeholder="Search places or operators" aria-label="Search places or operators">${menu('state','All states and UTs',unique('state'))}${menu('type','All flights',unique('type'))}${menu('visitor','All contacts',unique('visitor'))}<button type="reset">Clear</button></form>
<div class="count"><b id="num" aria-live="polite"></b><a class="source" id="maplink" href="atlas.html">Show on map ↗</a></div>
<div id="results"></div><p class="fine">Prices and flight times can change. We use -- for details we couldn’t verify. Ask about insurance, transport, video and the refund policy before paying.</p>`
function browseNow(){
 const f=el('find')
 for(let c of f.elements)if(c.name)c.value=params.get(c.name)||''
 function update(){
 let q=new URLSearchParams(new FormData(f))
 for(let k of [...q.keys()])if(!q.get(k))q.delete(k)
 let words=searchTerms(q.get('q')||'')
 let results=records.filter(d=>['state','type','visitor'].every(k=>!q.get(k)||d[k]===q.get(k))&&matchesFlight(d,words))
 const route=page+'.html'+(q.size?'?'+q:'')
 history.replaceState(null,'',route)
 el('maplink').href='atlas.html?mode=fly&'+q
 let groups=new Map()
 for(let d of results){let k=who?d.phone:d.i;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(d)}
 let items=[...groups.values()]
 if(who)items.sort((a,b)=>a[0].provider.localeCompare(b[0].provider))
 el('num').textContent=items.length+' '+(who?'contacts':'locations')
 el('results').innerHTML=items.map(group=>{
 const d=group.find(x=>x.visitor==='Flight provider')||group[0],to=x=>'site.html?id='+x.i+'&from='+encodeURIComponent(route)
 const [price,time]=fare(d)
 return who?`<section class="listing"><div><small>${group.some(x=>x.visitor!==d.visitor)?'Provider & booking desk':d.visitor}</small><h3>${d.provider}</h3>${group.map(x=>`<a class="source" href="${to(x)}">${x.name} · ${x.state} ↗</a>`).join('')}</div><div>${socialLink(d.instagram)}<a class="call" href="${d.i===513?'https://wa.me/91'+d.phone.slice(3):'tel:'+d.phone}">${d.i===513?'WhatsApp ':''}${tel(d.phone)}</a><br>${d.email?`<a class="source" href="mailto:${d.email}">${d.email}</a>`:''}</div><a class="visit" href="${d.site}" target="_blank" rel="noopener">Website ↗</a></section>`:
 `<a class="listing" href="${to(d)}"><div><small>${d.state}</small><h3>${d.name}</h3><span>${d.type} · ${d.provider}</span>${d.national?'<b class="caution">Enquiry only</b>':d.warning?'<b class="caution">Check listing notes</b>':''}</div><div><b>${price}</b><span>${time==='--'?'Airtime --':time+' estimated'}</span>${d.season?'<span>'+d.season+'</span>':''}</div><strong>↗</strong></a>`
 }).join('')||'<p>No matches. Try another spelling or clear the filters.</p>'
 }
 f.oninput=update;f.onreset=()=>requestAnimationFrame(update);f.onsubmit=e=>{e.preventDefault();update()};update()
}
// Areas indicate the region visitors should enquire about, never a launch coordinate.
const trainingPins=[
 [2,'Kamshet',73.55,18.76],[0,'Bir Billing',76.72,32.04],[11,'Manali',77.19,32.24],
 [37,'Dobhi'],[10,'Kotabagh'],[197,'Dharamshala',76.32,32.22],[3,'Vagamon',76.9,9.68,'Idukki'],
 [500,'Kankeshwar Hill, Alibaug',72.87,18.64,'Raigad'],[501,'Querim',73.69,15.72,'North Goa'],
 [502,'Bengaluru area',77.59,12.97,'Bengaluru Urban'],[503,'Seppa',93.02,27.32,'East Kameng']
]
const courseAreas=trainingPins.map(([i,name,x,y,district])=>{
 const rows=trainingPlaces.filter(r=>r[1]===name)
 return {i,name,x:x??byId[i]?.x,y:y??byId[i]?.y,district:district||byId[i]?.district,state:rows[0]?.[2],rows,kind:'Free flight'}
}).filter(d=>d.rows.length)
const unpinned=trainingPlaces.filter(r=>!courseAreas.some(a=>a.rows.includes(r)))
const courseStates=[...new Set(trainingPlaces.flatMap(r=>r[2].split(' / ')))].sort()
const byFee=(a,b)=>(a[6]||Infinity)-(b[6]||Infinity)
const courseCheck='Published course details'
const courseCaution='Confirm the site, dates and total cost. Permissions and availability are unverified. “--” means unknown.'
const courseMatches=(r,terms,state,extra='')=>(!state||r[2].split(' / ').includes(state))&&terms.every(w=>[...r.slice(1,5),extra,r[11]==='new273'?'alibag kanakeshwar hill':''].join(' ').toLowerCase().replace(/[-–·,]/g,' ').includes(w.replace(/[.!?。]+$/g,'')))
function suggestEdit(row){
 const school=Array.isArray(row)
 const title=school?row[3]+' · '+row[1]+' · '+row[4]:row.name+' · '+row.state+(row.provider?' · '+row.provider:'')
 const path=school?'training.html#school'+row[11]:'site.html?id='+row.i
 const repo='https://github.com/reebs-cyber/udh-chala'
 const issue=new URL(repo+'/issues/new')
 issue.searchParams.set('title','Correction: '+title)
 issue.searchParams.set('body',title+'\nhttps://reebs-cyber.github.io/udh-chala/'+path+'\n\nWhat should change?\n\nCorrect information:\n\nPublic source or date checked:\n\nPlease include only public business details.')
 // data.js keeps one entry per line. Derive offsets from the preceding arrays.
 const line=school?2+trainingPlaces.indexOf(row):records.includes(row)?5+trainingPlaces.length+records.indexOf(row):regionalPlaces.includes(row)?8+trainingPlaces.length+records.length+regionalPlaces.indexOf(row):14+trainingPlaces.length+records.length+regionalPlaces.length+powerExtras.indexOf(row)
 return `<details class="suggestEdit"><summary>Suggest an edit</summary><p>Suggestions are public and require a GitHub account. Share only public business information. Changes are reviewed before publication.</p><a target="_blank" rel="noopener" href="${issue.href.replaceAll('&','&amp;')}">Send a correction ↗</a><p>Familiar with GitHub? <a target="_blank" rel="noopener" href="${repo}/blob/main/data.js#L${line}">View the listing on GitHub ↗</a> and use the pencil to propose a change by pull request.</p></details>`
}
// Source-backed facts, not a safety endorsement. School and pilot approvals are separate.
const schoolReferences={
 'Paragliding Bawas':{aci:'paragliding-bawas'},
 'Temple Pilots':{aci:'temple-pilots'},
 'Nirvana Adventures':{aci:'nirvana-adventures'},
 'Indus Paragliding':{aci:'indus-paragliding',pai:'https://indusparagliding.in/about-indus-paragliding/'},
 'OrangeLife Paragliding':{aci:'orange-life'},
 'PG Gurukul':{aci:'pg-gurukul'},
 'Paragliding Mantra':{pai:'https://www.paraglidingmantra.com/our-team'}
}
function schoolReference(name){
 const ref=schoolReferences[name]
 if(name==='Paragliding Bawas')return '<p class="trustNote"><a href="https://aeroclubofindia.com/accredited-schools/paragliding-bawas" target="_blank" rel="noopener noreferrer">Aero Club of India affiliate school ↗</a></p>'
 if(!ref)return '<p class="trustNote">Credential information not independently checked. <a href="safety.html">How to verify ↗</a></p>'
 return '<p class="trustNote">'+(ref.aci?'<a href="https://aeroclubofindia.com/accredited-schools/'+ref.aci+'" target="_blank" rel="noopener noreferrer">ACI listed school ↗</a>':'')+(ref.pai?(ref.aci?' · ':'')+'<a href="'+ref.pai+'" target="_blank" rel="noopener noreferrer">PAI affiliation reported by school ↗</a>':'')+'<br>Source checked 29 Dec 2026. Confirm current status and course scope.</p>'
}
function courseCard(r){
 const [id,area,region,name,course,time,cost,phone,note,url,kind,key,priceLabel='']=r
 const whatsapp=kind==='wa'||['new317','new273'].includes(key)
 const pin=courseAreas.find(d=>d.rows.includes(r))
 const areaLink=pin?.i??'other'
 const amount=cost?(priceLabel==='From'?'From ':'')+'₹'+cost.toLocaleString('en-IN')+(priceLabel&&priceLabel!=='From'?' '+priceLabel:''):'--'
 const where=area+' · '+region
 const locationLink=page==='training'?'<a href="atlas.html?mode=learn&area='+areaLink+'&focus='+key+'">'+where+' ↗</a>':where
 return `<article class="schoolCard" id="school${key}">
  <div class="local">${locationLink}</div><h2>${name}</h2>
  <strong>${course}</strong>${schoolReference(name)}
  <dl><div><dt>Duration</dt><dd>${time}</dd></div>${key==='new273'?'':'<div><dt>Listed fee</dt><dd>'+amount+'</dd></div>'}</dl>
  <div class="actions"><a target="_blank" rel="noopener" aria-label="${name} course website" href="${url}">Course ↗</a><a href="${whatsapp?'https://wa.me/91':'tel:+91'}${phone}">${whatsapp?'WhatsApp ':'Call '}+91 ${phone.slice(0,5)} ${phone.slice(5)}</a>${socialLink(r[13])}</div>${suggestEdit(r)}</article>`
}
// Training area IDs have a separate namespace. Only link known shared areas.
const courses=Object.fromEntries(courseAreas.filter(a=>[0,2,10,11,37,197].includes(a.i)).map(a=>[a.i,a]))
const lessons=page!=='training'?'':`<section class="flightSchool"><div class="trainingCopy"><small>India · Paragliding schools</small><h1>Learn to <em>fly.</em></h1><p>Compare beginner courses, fees and training locations across India. <a class="inline" href="safety.html">Check credentials before booking ↗</a></p><a class="trainingMap" href="atlas.html?mode=learn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17"/></svg>View training map</a></div><div class="trainingFilm"><video muted loop playsinline preload="metadata" aria-label="A paraglider preparing and launching at sunset" src="training.mp4"></video><button type="button" aria-label="Play video">▶</button><button class="fullFilm" aria-label="View video full screen" title="Full screen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/></svg></button></div></section>
<section class="trainingFinder">
<div class="tools"><label class="queryBox"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><input id="look" type="search" placeholder="Search schools or places" aria-label="Search schools or places"></label><button id="moreTraining" aria-expanded="false" aria-controls="extraTraining"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2.4"/><circle cx="15" cy="17" r="2.4"/></svg><span>Filters</span></button><div id="extraTraining">
<select id="province" aria-label="Training area or state"><option value="">All locations</option><optgroup label="Training areas">${courseAreas.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(a=>'<option value="pin'+a.i+'">'+a.name+'</option>').join('')}<option value="pinother">No fixed pin</option></optgroup><optgroup label="States">${courseStates.map(s=>'<option>'+s+'</option>').join('')}</optgroup></select>
<select id="spanDays" aria-label="Duration"><option value="">Any duration</option><option value="hours">Hours listed</option><option value="4">Up to 4 days</option><option value="7">Up to a week</option><option value="more">Over a week</option></select>
<select id="rank" aria-label="Sort courses"><option value="">Sort courses</option><option value="fee">Lowest listed fee</option><option value="time">Shortest first</option><option value="name">School A–Z</option></select></div></div>
<div class="choose"><button data-mode="direct" aria-pressed="true">Schools &amp; clubs</button><button data-mode="offer" aria-pressed="false">Other offers</button><button id="clearAll">Reset</button></div>
<div class="summary"><b id="total" aria-live="polite"></b><span>${courseCheck}</span></div>
<div class="sourceLine"><p id="hint"></p></div><div id="catalog"></div>
<details class="explain"><summary>How to compare these courses</summary><p>Contacts come from public listings. We haven’t called or messaged the numbers. Check the recipient’s identity before sharing personal information or paying. P1 usually introduces basic skills. P2 builds on them. Schools use different rating systems, so check the syllabus and assessment before comparing certificates. Duration filters use the longest listed estimate. Hourly courses are sorted by instruction time.</p><p>Prices are published figures, sometimes starting rates. Ask for a written total including tax, travel, equipment, insurance, meals, accommodation and extra days. Confirm the teaching site and cancellation policy. Weather and instructor assessment affect flying. Solo flights are never guaranteed.</p><p>This is a selection of public listings. Only explicitly linked accreditation references have been checked against published sources. Permits, current pilot credentials, availability and open batches still need confirmation. Powered paragliding is excluded.</p></details></section>`
function startTraining(){
 const film=document.querySelector('.trainingFilm video'),playControl=film.nextElementSibling
 const expandFilm=document.querySelector('.fullFilm')
 if(!film.requestFullscreen&&!film.webkitEnterFullscreen)expandFilm.hidden=true
 expandFilm.onclick=async()=>{
  const controls=film.controls
  film.controls=true
  const restore=()=>{film.controls=controls;document.removeEventListener('fullscreenchange',onExit)}
  const onExit=()=>{if(!document.fullscreenElement)restore()}
  try{
   if(film.requestFullscreen){document.addEventListener('fullscreenchange',onExit);await film.requestFullscreen()}
   else{film.addEventListener('webkitendfullscreen',restore,{once:true});film.webkitEnterFullscreen()}
  }catch{restore();expandFilm.hidden=true}
 }
 film.muted=true
 function filmStatus(){
  playControl.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(film.paused?'<path fill="currentColor" d="M7 4l13 8-13 8Z"/>':'<path stroke-width="4" d="M8 5v14m8-14v14"/>')+'</svg>'
  playControl.setAttribute('aria-label',film.paused?'Play video':'Pause video')
  playControl.title=playControl.getAttribute('aria-label')
 }
 function playFilm(){film.play().catch(filmStatus)}
 film.onplay=film.onpause=filmStatus;filmStatus()
 playControl.onclick=()=>film.paused?playFilm():film.pause()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)playFilm()
 const get=id=>document.getElementById(id),q=get('look'),state=get('province'),days=get('spanDays'),order=get('rank'),buttons=[...document.querySelectorAll('[data-mode]')]
 const more=get('moreTraining')
 more.onclick=()=>more.setAttribute('aria-expanded',more.getAttribute('aria-expanded')!=='true')
 let mode=params.get('offers')==='1'?'offer':'direct'
 q.value=params.get('q')||''
 for(const item of [state,days,order])if(params.has(item.id))item.value=params.get(item.id)
 if(params.has('area'))state.value='pin'+params.get('area')
 const length=r=>r[5].includes('hours')?parseFloat(r[5])/24:+r[5].match(/(\d+) days/)?.[1]||Infinity
 const offer=r=>r[10]?'offer':'direct'
 function draw(){
  const activeCount=[state,days,order].filter(x=>x.value).length
  more.querySelector('span').textContent='Filters'+(activeCount?' · '+activeCount:'')
  get('clearAll').hidden=!(q.value||activeCount)
  buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode))
  const pin=state.value.startsWith('pin')
  const pool=!pin?trainingPlaces:state.value==='pinother'?unpinned:courseAreas.find(a=>'pin'+a.i===state.value).rows
  const matches=pool.filter(r=>courseMatches(r,q.value.trim().toLowerCase().replace(/[-–·,]/g,' ').split(/\s+/),pin?'':state.value)&&(!days.value||(days.value==='hours'?length(r)<1:days.value==='more'?length(r)>7&&isFinite(length(r)):length(r)>=1&&length(r)<=+days.value)))
  if(matches.length&&!matches.some(r=>offer(r)===mode)){mode=offer(matches[0]);buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode))}
  buttons.forEach(b=>b.disabled=!matches.some(r=>offer(r)===b.dataset.mode))
  const rows=matches.filter(r=>offer(r)===mode)
  const alt=matches.length-rows.length
  buttons[0].textContent='Schools & clubs ('+(mode==='direct'?rows.length:alt)+')'
  buttons[1].textContent='Other offers ('+(mode==='offer'?rows.length:alt)+')'
  if(order.value)rows.sort((a,b)=>order.value==='fee'?byFee(a,b):order.value==='time'?length(a)-length(b):a[3].localeCompare(b[3]))
  get('total').textContent=mode==='offer'?'Booking services':'Training providers'
  get('hint').textContent=(mode==='offer'?'Packages may overlap. Check who teaches the course. ':'One course per provider. ')+'Confirm dates and fees before paying. “--” means unknown.'
  get('catalog').innerHTML=rows.map(courseCard).join('')||`<div class="none">No matches in this section. <button id="swap">${alt?'Show '+alt+' in '+(mode==='offer'?'Schools & clubs':'Other offers'):'Clear filters'}</button></div>`
  if(get('swap'))get('swap').onclick=()=>alt?buttons[mode==='offer'?0:1].click():reset()
 }
 function changed(){const route=new URLSearchParams()
  if(state.value.startsWith('pin'))route.set('area',state.value.slice(3))
  for(const item of [state,days,order])if(item.value&&!item.value.startsWith('pin'))route.set(item.id,item.value)
  if(q.value)route.set('q',q.value)
  draw()
  if(mode==='offer')route.set('offers','1')
  try{history.replaceState(null,'','training.html'+(route.size?'?'+route:''))}catch{}}
 function reset(){mode='direct';q.value=state.value=days.value=order.value='';changed()}
 buttons.forEach(b=>b.onclick=()=>{mode=b.dataset.mode;changed()})
 get('clearAll').onclick=reset
 for(const x of [q,state,days,order])x.oninput=changed
 function locate(){
  const hit=trainingPlaces.find(r=>'#school'+r[11]===location.hash)
  if(hit){q.value=state.value=days.value=order.value='';mode=offer(hit)}
  draw()
  if(hit)get('school'+hit[11]).scrollIntoView({block:'center'})
 }
 addEventListener('hashchange',locate);locate()
}
const guide=`<small>Flying with a pilot</small><h1>First time flying?</h1><p>For a first ride, book a passenger flight. If you want to handle the wing yourself, start with a <a class="inline" href="training.html">beginner course</a>.</p><div class="paths"><a href="flights.html?type=Tandem+paragliding"><small>Unpowered</small><h3>Tandem flight ↗</h3>You fly with a pilot under one wing. Ask what the launch involves and how you’ll get back from the landing field.</a><a href="flights.html?type=Paramotoring"><small>Motor-assisted</small><h3>Paramotoring ↗</h3>A motor provides thrust. Ask whether the operator uses a wheeled trike or a foot launch.</a></div><h2>Before you book</h2><p>Use these questions when you call. If a booking desk answers, ask to speak with the team flying you.</p><ol class="checklist"><li>Who will fly with me? Can I see their qualifications, the site permission and passenger insurance?</li><li>Where do we meet, launch and land? Are there weight, age, health or mobility restrictions?</li><li>How much time is in the air? Does the price include transport, taxes and video?</li><li>What happens to my deposit if the pilot cancels because of weather?</li></ol>${button('operators.html','View operators')} <a class="source" href="safety.html">Pilot and school verification resources ↗</a>`
const about=`<article class="aboutStory"><h1>About UDH CHALA</h1><p>UDH CHALA is an interactive atlas and directory dedicated to paragliding and paramotoring in India, helping you discover flying destinations, connect with local operators and find the right place to learn the sport.</p><section class="reading"><h2>How to read the map</h2><div class="legendRow"><span>Paragliding</span><span>Paramotoring</span></div><p>Green dots show paragliding areas and orange dots show paramotoring areas. Select a dot to see nearby options. Choose <strong>Where I can learn</strong> to see training areas in green and compare schools. Research-only entries appear in the list without a dot.</p><a href="atlas.html">Explore Map ↗</a></section><section class="notice"><h2>Before you book</h2><p><a class="inline" href="safety.html">Explore official pilot and school verification resources ↗</a></p><p>UDH CHALA is an independent guide. We don’t take bookings or payments. Details may change or contain errors. Dots show approximate areas. Call the operator or school to confirm availability, permissions, the meeting point and total cost before travelling or paying.</p></section><section class="reading"><h2>Help keep UDH CHALA up to date</h2><p>Spotted an outdated price, a wrong number or a missing detail? Tell us which listing needs a change. We review suggestions before updating the guide.</p><a href="https://forms.gle/VqUtDd4N1sM6TbDz9" target="_blank" rel="noopener noreferrer">Suggest a correction on Google Forms ↗</a></section><p class="storySign"><strong><em>Party Hard, Happy Landings!</em></strong></p><div class="contactIcons" id="contact"><a href="https://github.com/reebs-cyber/udh-chala" target="_blank" rel="noopener noreferrer" aria-label="UDH CHALA on GitHub" title="GitHub"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.41-4.04-1.41-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.62-5.47 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"/></svg></a><a href="mailto:r37656621@gmail.com" aria-label="Email Reebha" title="Email Reebha"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M1 7a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3l-10 7a2 2 0 0 1-2 0ZM1 9l9 6.3a3.5 3.5 0 0 0 4 0L23 9v8a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3Z"/></svg></a><a href="https://www.linkedin.com/in/reebha-hiremath-b214a4456" target="_blank" rel="noopener noreferrer" aria-label="Reebha Hiremath on LinkedIn" title="LinkedIn"><svg aria-hidden="true" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M3 1H21Q23 1 23 3V21Q23 23 21 23H3Q1 23 1 21V3Q1 1 3 1ZM4 9H7.3V20H4ZM5.65 4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 1 0 0-3.8ZM9.5 9V20H12.8V14.5C12.8 11 16.8 11 16.8 14.5V20H20.1V13.6C20.1 8 15.2 7.7 12.7 10.5V9Z"/></svg></a></div></article>`
function powerSource(d){
 return d.powerUrl?`<a class="source" href="${d.powerUrl}" target="_blank" rel="noopener">Source · ${new URL(d.powerUrl).hostname.replace(/^www\./,'')} ↗</a>`:''
}
function detail(d){
 if(d?.archived&&d.powerStatus)return `<a id="back" href="atlas.html?mode=power">← Paramotoring</a>
 <section class="flightTitle"><small>${d.district} · ${d.state}</small><h1>${d.name}</h1></section>
 <article class="contact directContact"><small>Paramotoring · Research only</small><h2>${d.powerStatus}</h2><p>${d.powerText}</p>
 <p>Passenger flights unconfirmed. This entry provides background only.</p>${powerSource(d)}</article>
 <a class="source" href="atlas.html?mode=power&type=Passenger+listing">Browse passenger listings →</a>`

 if(d?.archived)return `<a id="back" href="atlas.html?mode=places">← Full atlas</a>
 <section class="flightTitle"><small>${d.district} · ${d.state}</small><h1>${d.name}</h1></section>
 <article class="contact directContact"><small>${d.type}</small>
 ${d.related?'<h2>Kamshet</h2><p>Sky King lists this hill as one of its possible sites. Ask which hill the team is using before setting out.</p><a class="source" href="site.html?id=2">Kamshet flight details ↗</a>':'<h2>Passenger flights unconfirmed</h2><p>This place appears in the regional atlas. The marker is approximate. Ask a local operator about current access before planning a trip.</p>'}
 ${[49,118].includes(d.i)?'<a class="source" href="https://mahaatithi.org/listing/gp-adventures-sports/" target="_blank" rel="noopener">Maharashtra Tourism · Harrison Folly ↗</a>':''}
 </article><a class="source" href="atlas.html?mode=fly&state=${encodeURIComponent(d.state)}">Check passenger listings in ${d.state} →</a>`

 if(!d)return '<h1>Flight listing unavailable</h1>'+button('flights.html','Explore flying areas')
 let [price,time]=fare(d)
 return `<a href="flights.html" id="back">← Where to Fly</a><section class="flightTitle"><small>${d.state} · ${d.type}</small><h1>${d.name}</h1></section>
 <div class="quick"><div><small>Example fare</small>${price}</div><div><small>Est. airtime</small>${time}</div></div>
 ${d.i===2?'<p>Possible flying areas include Shelar, Tower Hill and Pawna. Ask the operator which hill to meet at.</p>':''}<p class="fine">${d.package?d.package+' · ':''}Weather affects airtime. ${[time,price].includes('--')?'Ask the operator for details marked --.':''}</p>
 ${contact(d)}
 ${d.powerUrl?powerSource(d):''}
 <a class="source" href="guide.html">What to ask before booking →</a>
 ${courses[d.i]?`<a class="source" href="atlas.html?mode=learn&area=${d.i}">Compare local courses →</a>`:''}`
}
let hero='<section class="hero"><div id="art">'+panorama()+'</div>'+header+'<div class="intro"><small>India’s paragliding atlas</small><h1>Fly <em>India.</em></h1>'+button('atlas.html','Explore Map')+'<a class="learn" href="training.html">Learn to Fly ↗</a></div><div class="strip"><div><small>Featured flying area</small><a id="feature"></a></div><div class="controls"><span id="count"></span><button aria-label="Previous flying area">←</button><button aria-label="Next flying area">→</button></div></div></section>'
const content=page==='atlas'?radarMarkup:one?detail(dest)+(dest?suggestEdit(dest):""):page==='training'?lessons:page==='guide'?guide:page==='about'?about:browse
document.body.dataset.page=page
document.body.innerHTML=(home?hero+highlights:header+'<main>'+content+'</main>')+footer
document.title=(home?'Paragliding in India':page==='about'?'About Us':one?dest?.name||'Flight':pages[page]||({guide:'First Time Flying?',operators:'Operators',flights:'Where to Fly'})[page])+' · UDH CHALA'
const nightButton=el('nightMode')
const looks=[
 [['Sunrise','#ff693c','#ff5428',0],['Lagoon','#56e0d0','#04bdba',-34],['Honey','#ffcc54','#ffa600',21],['Rose','#ff96b2','#f23372',-62],['Lavender','#c4acff','#8958ef',60]],
 [['Neon night','#5fffea','#ff3099',0],['Rose','#ff98cc','#ff3791',48],['Emerald','#62ff9b','#25ff99',-86],['Violet','#cdacff','#af62ff',18],['Glacier','#7adcff','#279eff',-44]]
]
const chooser=home&&!auroraPreview?document.createElement('div'):null
if(chooser){
 chooser.className='skyPicker'
 chooser.setAttribute('role','group')
 document.querySelector('.intro').append(chooser)
}
function applyLook(index){
 const [name,accent,sail,shift]=looks[+dark][index]
 rootTheme.dataset.look=index
 rootTheme.style.setProperty('--look-accent',accent)
 rootTheme.style.setProperty('--look-sail',sail)
 rootTheme.style.setProperty('--look-shift',shift+'deg')
 if(chooser){
  chooser.querySelector('span').textContent=name
  chooser.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
 }
}
function setupLooks(){
 if(auroraPreview)return
 const key=dark?'udh-night-colour':'udh-day-colour',list=looks[+dark]
 let selected=0
 try{const i=Number(localStorage.getItem(key));if(list[i])selected=i}catch{}
 if(chooser){
  chooser.setAttribute('aria-label',dark?'Night colours':'Day colours')
  chooser.innerHTML='<span aria-live="polite"></span>'+list.map(([n,c])=>'<button type="button" aria-label="'+n+'" title="'+n+'" style="--chip:'+c+'"></button>').join('')
  chooser.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
   applyLook(i)
   try{localStorage.setItem(key,i)}catch{}
  })
 }
 applyLook(selected)
}
function displayTheme(){
 setupLooks()
 rootTheme.classList.toggle('neon',dark)
 nightButton.setAttribute('aria-pressed',dark)
 nightButton.title=dark?'Switch to daylight':'Switch to neon night'
 nightButton.querySelector('span').textContent=dark?'Day':'Night'
}
displayTheme()
nightButton.onclick=()=>{
 dark=!dark;displayTheme()
 try{if(!auroraPreview)localStorage.setItem('udh-night',dark?'on':'off')}catch{}
 if(params.has('theme')){params.delete('theme');const current=new URL(location.href);current.searchParams.delete('theme');try{history.replaceState(null,'',current.href)}catch{}}
}
addEventListener('pageshow',e=>{if(!auroraPreview&&e.persisted&&!params.has('theme')){try{dark=localStorage.getItem('udh-night')==='on';displayTheme()}catch{}}})
if(page==='atlas')startRadar()
if(who||page==='flights')browseNow()
if(page==='training')startTraining()
if(one&&dest){
 const back=el('back'),from=params.get('from')||''
 if(params.has('return')){back.href='atlas.html?'+params.get('return');back.textContent='← Explore Map'}
 else if(/^(operators|flights)\.html(\?|$)/.test(from)){back.href=from;if(from.startsWith('operators'))back.textContent='← Operators'}
}
if(home){
if(!auroraPreview)setupRides()
let n=0
function slide(step){n=(n+step+5)%5;let d=byId[[0,2,123,11,6][n]];el('feature').textContent=(d.name)+', '+d.state+' ↗';el('feature').href='site.html?id='+d.i;el('count').textContent='0'+(n+1)+'  /  05';if(step){el('art').innerHTML=panorama(n+1);roundSun();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)el('art').animate([{opacity:.65},{opacity:1}],{duration:550})}}
slide(0);document.querySelectorAll('.controls button').forEach((b,i)=>b.onclick=()=>slide(i?1:-1))
}
if(home){roundSun();new ResizeObserver(roundSun).observe(document.querySelector(".hero,.banner"))}

if(home&&!auroraPreview){
 const sky=el('art'),motion=matchMedia('(prefers-reduced-motion: reduce)')
 let flight
 function glideOnce(){
  const elapsed=flight?.currentTime||0
  flight?.cancel()
  const pilot=sky.querySelector('.wing'),frames=descentFrames(sky)
  const still={...frames[18],opacity:1}
  flight=pilot.animate(motion.matches?[still,{...still,offset:.94},{...still,opacity:0}]:frames,
   {duration:11500,fill:'both',easing:'linear'})
  flight.currentTime=elapsed
  flight.onfinish=()=>{
   sky.classList.add('departed')
   resize.disconnect()
   changes.disconnect()
   motion.removeEventListener('change',glideOnce)
  }
 }
 const resize=new ResizeObserver(glideOnce),changes=new MutationObserver(glideOnce)
 glideOnce()
 resize.observe(sky)
 changes.observe(sky,{childList:true})
 motion.addEventListener('change',glideOnce)
}

