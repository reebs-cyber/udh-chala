const powerMode=new URLSearchParams(location.search).get('mode')==='power'
const mapQuery=new URLSearchParams(location.search)
const regional=mapQuery.get('mode')==='places'||(!mapQuery.has('mode')&&mapQuery.get('set')!=='school')
const hasArea=d=>!d.archived&&!d.noPin&&Number.isFinite(+d.x)&&Number.isFinite(+d.y)&&+d.x>65&&+d.x<99&&+d.y>6&&+d.y<39
const mapRecords=powerMode?powerPlaces:regional?atlasPlaces:records
const safeText=v=>String(v).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const filterSelect=(field,label)=>'<select name="'+field+'" aria-label="'+label+'"><option value="">All '+label+'</option>'+[...new Set((!powerMode&&['state','district'].includes(field)?atlasPlaces:mapRecords).map(r=>r[field]))].sort().map(v=>'<option>'+safeText(v)+'</option>').join('')+'</select>'
const radarMarkup=`
<section class="radar">
  <div class="ribbon"><div><small>India · Flying areas</small><h1>Explore Map</h1></div>
  <div class="views"><a data-view="fly" href="atlas.html?mode=fly"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M2 14Q4 -2 30 7Q11 5 2 14ZM5 13l10 10L26 7M14 26l4 2 4-3"/><circle cx="16" cy="21" r="1.5"/></svg><div>Where I can fly<span>Passenger flights</span></div></a><a data-view="learn" href="atlas.html?mode=learn"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M2 12l14-7 14 7-14 7zM7 15v8q9 6 18 0v-8M29 13v10"/></svg><div>Where I can learn<span>Schools &amp; fees</span></div></a></div><div class="destinations">${collections.map((d,i)=>'<button data-trip="'+i+'"><b>'+d.title+'</b><span>'+d.caption+'</span></button>').join('')}</div></div>
  <dialog id="fees" aria-labelledby="areaName"></dialog><div class="flightNotice"><button id="unknownSite">Other training areas ↗</button><a class="atlasIndex powerLink" id="powerLink" href="atlas.html?mode=power">Paramotoring ↗</a><a class="atlasIndex" id="atlasIndex" href="atlas.html?mode=places">Full atlas ↗</a><span>Dots show areas only. Ask for the meeting point.</span><button type="button" id="offersOnly" aria-pressed="false">Flight providers only</button></div>
  <div class="explorer">
    <aside>
      <form id="filters">
        <input type="search" name="q" placeholder="Place, district or provider" aria-label="Search">
        ${filterSelect('state','states / UTs')}${filterSelect('district','districts')}
        ${filterSelect('type','types')}${filterSelect('visitor','contact types')}
        <details hidden><summary>More filters</summary><div>${filterSelect("kind","map categories")}${filterSelect('region','regions')}<select aria-label="Record set" name="set"><option value="">All locations</option><option value="restored">Recently added</option><option value="routes">Launch & landing described</option></select></div></details>
        <button type="reset">Clear all</button>
      </form>
      <div id="summary"><b id="total" aria-live="polite"></b><a href="operators.html">All operators ↗</a></div>
      <div id="list"></div>
    </aside>
    <section id="scope" aria-label="Map of documented areas">
      <div id="surface" tabindex="0" role="group" aria-label="Drag map or use arrow keys. Use plus and minus to zoom.">
        <div id="relief"></div><div id="grid"></div><div id="rings"></div>
        <div id="labels"></div><div id="markers"></div>
      </div>
      <div id="readout">INDIA</div>
      <button type="button" id="expand" aria-pressed="false">⛶ Expand</button><div class="mapTools"><button id="more" aria-label="Zoom in">+</button><button id="less" aria-label="Zoom out">−</button><button id="fit" aria-label="Fit results" title="Fit results">⊙</button></div>
      <div id="selection" hidden></div>
      <div class="key"><span class="free">Paragliding</span><span class="motor">Paramotoring</span></div>
    </section>
  </div>
  <div class="mapFoot">Approximate areas only · Select a marker for flights. Drag to move the map. <a href="about.html">About Us ↗</a></div>
</section>`
function startRadar(){
  document.body.classList.add('radarPage')
  document.title='Explore Map · UDH CHALA'
  const by=id=>document.getElementById(id), form=by('filters'),field=k=>form.elements.namedItem(k),surface=by('surface')
  const learning=params.get('mode')==='learn'||params.get('set')==='school'
  const areas=courseAreas
  let other={name:'Locations to confirm',rows:unpinned}
  const tally=d=>{
    const n=d.rows.filter(r=>!r[10]).length,m=d.rows.length-n
    return [n?n+' provider'+(n===1?'':'s'):'',m?m+' other offer'+(m===1?'':'s'):''].filter(Boolean).join(' · ')
  }
  const dlg=by('fees')
  function compare(d){
    const group=offer=>d.rows.filter(r=>!!r[10]===offer).sort(byFee).map(courseCard).join('')
    const offers=group(true),direct=group(false)
    dlg.innerHTML=`<div class="feesHead"><button aria-label="Close comparison">×</button><small>${d.state||'Multiple or unspecified areas'}</small><h2 id="areaName">${d.name}</h2><div>${tally(d)} · <a href="training.html?area=${d===other?'other':d.i}${direct?'':'&offers=1'}">Training directory ↗</a></div></div><p>${courseCheck}. ${courseCaution}</p>${direct}${offers?'<h3>Other course offers</h3><p>Packages may overlap. Confirm which school teaches the course.</p>'+offers:''}`
    dlg.querySelector('button').onclick=()=>dlg.close()
    dlg.showModal();dlg.scrollTop=0
  }
  dlg.addEventListener('click',e=>{
    if(e.target!==dlg)return
    const b=dlg.getBoundingClientRect()
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dlg.close()
  })
  document.querySelectorAll('[data-view]').forEach(b=>{
    const active=!powerMode&&!regional&&(b.dataset.view==='learn')===learning
    if(active)b.setAttribute('aria-current','page')
  })
  if(learning){
    document.querySelector('.radar').classList.add('learning')
    field('q').placeholder='Place, school or course'
    field('state').innerHTML='<option value="">All states</option>'+courseStates.map(v=>'<option>'+v+'</option>').join('')
    document.querySelector('.flightNotice span').textContent='Pins show areas only. Choose one to compare courses and fees.'
    by('unknownSite').onclick=()=>compare(other)
    document.querySelector('#summary a').outerHTML='<a href="training.html">All courses ↗</a>'
    document.querySelector('.key').innerHTML='<span class="free">Training areas</span>'
    document.querySelector('.mapFoot').firstChild.textContent='Approximate areas only. Confirm the teaching slope with the school. '
  }
  by('powerLink').hidden=learning||powerMode
  if(learning)by('atlasIndex').hidden=true
  if(powerMode){
    document.querySelector('.radar').classList.add('powerMap')
    document.title='Paramotoring · UDH CHALA'
    document.querySelector('.ribbon h1').textContent='Paramotoring'
    document.querySelector('.flightNotice span').textContent='Orange dots show passenger listings. Research entries appear only in the list.'
    document.querySelector('.key').innerHTML='<span class="motor">Passenger listing</span>'
    document.querySelector('#summary a').outerHTML='<a href="paramotoring.csv" download>Download CSV ↓</a>'
    document.querySelector('.mapFoot').firstChild.textContent='Approximate areas only. Confirm the meeting point and availability directly. '
    field('type').setAttribute('aria-label','Evidence status')
    field('type').innerHTML=['','Passenger listing','Research only','Unconfirmed','Past event or record','Trial or proposal','Closure or restriction'].map(x=>'<option value="'+x+'">'+(x||'All statuses')+'</option>').join('')
    field('q').placeholder='Place, district or operator'
  }
  if(regional){
    document.querySelector('.ribbon h1').textContent=mapQuery.has('mode')?'Full atlas':'Explore Map'
    const motorOption=Array.from(field('type').options).find(o=>o.value==='Paramotoring')
    if(motorOption){motorOption.value='Paramotoring';motorOption.textContent='Paramotoring + research'}
    by('atlasIndex').textContent='Passenger listings only ↗'
    by('atlasIndex').href='atlas.html?mode=fly'
    document.querySelector('.flightNotice span').textContent='28 States & 4 Union Territories · Dots show areas only. Research entries appear only in the list.'
    document.querySelector('.key').innerHTML='<span class="free">Paragliding</span><span class="motor">Paramotoring</span>'
    document.querySelector('.mapFoot').firstChild.textContent='Select a dot for nearby places. Confirm the meeting point with the operator. '
    document.querySelector('#summary a').outerHTML='<a href="areas.csv" download>All places ↓</a>'
  }
  const trips=Array.from(document.querySelectorAll('[data-trip]'))
  let trip=-1,chosen=null,cluster=null,all=[],filtered=[],center=[82,22],scale=1,base=1,W=0,H=0
  const expand=by('expand')
  function toggleMap(){
    const big=document.body.classList.toggle('wideMap')
    expand.setAttribute('aria-pressed',String(big))
    expand.textContent=big?'× Close':'⛶ Expand'
    if(big)expand.focus()
  }
  expand.onclick=toggleMap
  document.addEventListener('keydown',e=>{if(!dlg.open&&e.key==='Escape'&&document.body.classList.contains('wideMap'))toggleMap()})
  const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f’']/g,'').replace(/[-–·,]/g,' ').toLowerCase().trim()
  const tone=d=>d.kind==='Powered'?'motor':d.kind==='Free flight'?'free':'historic'
  const coord=(x,y)=>[(x-center[0])*scale*.92+W/2,(center[1]-y)*scale+H/2]
  const clamp=(n,min,max)=>Math.min(max,Math.max(min,n))
  function route(){
    let q=new URLSearchParams(new FormData(form))
    for(const k of [...q.keys()])if(!q.get(k))q.delete(k)
    if(powerMode)q.set('mode','power');if(regional&&mapQuery.has('mode'))q.set('mode','places');if(!regional&&!learning&&!powerMode)q.set('mode','fly');if(learning)q.set('mode','learn');if(trip>=0)q.set('trip',trip)
    return q.toString()
  }
  const href=d=>'site.html?id='+d.i+'&return='+encodeURIComponent(route())
  function noMatch(){return powerMode?'<p>No matching paramotoring records. Try another status or clear all filters.</p>':regional?'<p>No matching places. Try clearing the filters.</p>':'<p>No matching passenger listings. <a class="atlasIndex" href="'+safeText(by('atlasIndex').href)+'">Search the full atlas ↗</a></p>'}
  function list(){
    let arr=cluster||filtered
    by('readout').textContent=arr.length+(arr.length===1?' AREA':' AREAS')
    by('total').textContent=arr.length+' of '+mapRecords.length+' locations'
    document.querySelector('.radar').classList.toggle('withoutPins',!learning&&!filtered.some(hasArea))
    if(regional)by('total').textContent=arr.filter(hasArea).length+' mapped · '+arr.filter(d=>!hasArea(d)).length+' list only'
    if(powerMode){
      const offers=arr.filter(d=>!d.archived).length
      by('total').textContent=offers+' passenger · '+(arr.length-offers)+' research'
      by('list').innerHTML=(cluster?'<button id="ungroup">← All results</button>':'')+arr.map(d=>`<div class="result ${d===chosen?'selected':''}">${!hasArea(d)?'<span class="noMarker" aria-label="No map pin">—</span>':'<button class="locate '+tone(d)+'" data-id="'+d.i+'" aria-label="Show area for '+d.name+'">◎</button>'}<a href="${href(d)}"><strong>${d.name}</strong><span>${d.district} · ${d.state}</span><em>${d.archived?d.powerStatus:d.provider+' · Passenger listing'}${!hasArea(d)?' · List only':''}</em></a><a class="go" href="${href(d)}" aria-label="Read ${d.name}">↗</a></div>`).join('')+(arr.length?'':noMatch())
    }else if(learning){
      by('total').textContent=arr.length+' of '+areas.length+' areas'
      by('list').innerHTML=(cluster?'<button id="ungroup">← All areas</button>':'')+arr.map(d=>`<div class="result"><button class="locate free" data-id="${d.i}" aria-label="Locate ${d.name}">◎</button><button class="compare" data-area="${d.i}"><strong>${d.name} ↗</strong><span>${d.state}</span><em>${tally(d)}</em></button></div>`).join('')||'<p>No matching pins. Check listings without a fixed site or clear your search.</p>'
      if(other.rows.length){
        by('list').insertAdjacentHTML('beforeend','<button class="noPin">No fixed pin · '+tally(other)+' ↗</button>')
        by('list').querySelector('.noPin').onclick=()=>compare(other)
      }
      by('list').querySelectorAll('[data-area]').forEach(b=>b.onclick=()=>compare(areas.find(d=>d.i===+b.dataset.area)))
    }else by('list').innerHTML=(cluster?'<button id="ungroup">← All filtered results</button>':'')+arr.map(d=>'<div class="result '+(d===chosen?'selected':'')+'"><button class="locate '+tone(d)+'" data-id="'+d.i+'" aria-label="Locate '+d.name+'" title="Locate on map">◎</button><a href="'+href(d)+'"><strong>'+(regional&&d.i===2?'Kamshet · Shelar':d.name)+'</strong><span>'+d.district+' · '+d.state+'</span><em>'+(d.archived&&d.powerStatus?'Paramotoring · '+d.powerStatus:d.provider+' · '+(fare(d)[0]==='--'?d.type:fare(d)[0]))+'</em></a><a class="go" aria-label="Read '+d.name+'" href="'+href(d)+'">↗</a></div>').join('')+(arr.length?'':noMatch())
    if(regional)by('list').querySelectorAll('.locate').forEach(button=>{
      if(!hasArea(placeById[button.dataset.id]))button.outerHTML='<span class="noMarker" title="List only" aria-label="List only">—</span>'
    })
    by('list').scrollTop=0
    if(by('ungroup'))by('ungroup').onclick=()=>{cluster=null;chosen=null;list();fit()}
    document.querySelectorAll('.locate').forEach(b=>b.onclick=()=>select(learning?areas.find(d=>d.i===+b.dataset.id):placeById[+b.dataset.id],true))
  }
  function frame(arr){
    let xs=arr.map(d=>Number(d.x)),ys=arr.map(d=>Number(d.y))
    let lo=Math.min(...xs),hi=Math.max(...xs),bot=Math.min(...ys),top=Math.max(...ys)
    center=[(lo+hi)/2,(bot+top)/2]
    scale=clamp(Math.min((W-112)/Math.max(.08,(hi-lo)*.92),(H-150)/Math.max(.08,top-bot)),base,base*2.4)
  }
  function fit(){
    W=surface.clientWidth;H=surface.clientHeight
    base=Math.max(1,Math.min((W-78)/29,(H-96)/28))
    const mapped=filtered.filter(hasArea)
    if(mapped.length&&filtered.length<mapRecords.length)frame(mapped)
    else {scale=base;center=[82,22]}
    if(chosen&&W<=690)center=[+chosen.x,+chosen.y-48/scale]
    paint()
  }
  function select(d,move){
    chosen=d
    if(move){scale=Math.max(base*2.4,scale);center=[+d.x,+d.y-50/scale];by('scope').scrollIntoView({block:'nearest'})}
    else if(W<=690){center=[+d.x,+d.y-48/scale]}
    paint()
    document.querySelectorAll('.result').forEach(e=>e.classList.toggle('selected',e.querySelector('button')?.dataset.id===String(d.i)))
  }
  function pop(){
    let panel=by('selection')
    panel.hidden=!chosen&&!cluster
    if(panel.hidden){panel.innerHTML='';return}
    let d=chosen
    if(d&&W>690&&!learning&&!document.body.classList.contains('wideMap')){panel.hidden=true;panel.innerHTML='';return}
    if(learning){
      panel.innerHTML='<button aria-label="Close selection" id="closeMap">×</button><div class="nearby">'+(d?[d]:cluster).map(a=>`<button data-open="${a.i}">${a.name} · ${tally(a)} ↗</button>`).join('')+'</div>'
      panel.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>compare(areas.find(a=>a.i===+b.dataset.open)))
    }else panel.innerHTML='<button aria-label="Close selection" id="closeMap">×</button>'+(d?
      (pics[d.i]?'<img class="mapPhoto" src="images/p'+pics[d.i]+'.jpg" alt="">':'')+'<a href="'+href(d)+'"><b>'+d.name+' ↗</b><span>'+d.district+' · '+(d.powerStatus||d.type)+'</span><span>'+[d.provider,...fare(d).map((v,j)=>v==='--'?'':(j?'Est. ':'Listed ')+v).filter(Boolean),...((d.recheck||d.national)?['Enquiry only']:d.warning?['See notes']:[])].join(' · ')+'</span></a>':
      '<b>'+cluster.length+' nearby places</b><div class="nearby">'+cluster.map(r=>'<a href="'+href(r)+'">'+r.name+' · '+(r.archived?'Research':r.type)+' ↗</a>').join('')+'</div>')
    by('closeMap').onclick=()=>{chosen=null;cluster=null;list();paint()}
  }
  function paint(){
    if(!W||!H){by('markers').replaceChildren();by('labels').replaceChildren();by('selection').hidden=true;return}
    center=[clamp(center[0],61,102),clamp(center[1],5,39)]
    let [x,y]=coord(45,54)
    Object.assign(by('relief').style,{width:75*scale*.92+'px',height:63*scale+'px',left:x+'px',top:y+'px'})
    const step=scale>160?.25:scale>55?1:scale>24?2:5
    let origin=coord(0,0)
    Object.assign(by('grid').style,{backgroundSize:scale*.92*step+'px '+scale*step+'px',backgroundPosition:origin[0]+'px '+origin[1]+'px'})
    let labels=[['INDIA',79.5,22.4],['Arabian Sea',69.7,14.6],['Bay of Bengal',87,15.6],['NEPAL',84.6,28.6],['BHUTAN',90.6,27.8],['SRI LANKA',80.6,7.3],['New Delhi',77.21,28.61],['Mumbai',72.88,19.08],['Chennai',80.27,13.08],['Kolkata',88.36,22.57],['Hyderabad',78.49,17.38],['Bengaluru',77.59,12.97],['Guwahati',91.73,26.14],['Jaipur',75.79,26.91]]
    let groups=[]
    by('markers').classList.toggle('dense',filtered.filter(hasArea).length>60&&scale<base*3)
    by('markers').classList.toggle('sparse',filtered.filter(hasArea).length<=30||scale>=base*3)
    for(let d of filtered){
      if(!hasArea(d))continue
      let [x,y]=coord(+d.x,+d.y)
      if(x<-16||x>W+16||y<-16||y>H+16)continue
      groups.push({x,y,rows:[d]})
    }
    by('labels').innerHTML=labels.map(([n,a,b],i)=>{
      let [x,y]=coord(a,b)
      if(x<30||y<24||x>W-30||y>H-25||groups.some(g=>Math.abs(g.x-x)<46&&Math.abs(g.y-y)<19))return ''
      return '<span class="label l'+i+'" style="left:'+x+'px;top:'+y+'px">'+n+'</span>'
    }).join('')
    const places=[]
    for(let g of groups){
      if(g.rows.includes(chosen)&&W<=690)continue
      if(g.rows[0].archived&&groups.length>15)continue
      if(g.rows.length>1||places.length>=(W<520?3:7))continue
      let d=g.rows[0], title=d.name.split(' · ')[0]
      if(g.rows.length>1)title=g.rows.slice(0,2).map(r=>r.name).join(' · ')+(g.rows.length>2?' +'+(g.rows.length-2):'')
      let w=title.length*8+20
      for(let dir of [1,-1]){
        let left=dir===1?g.x+22:g.x-22-w
        if((g.y<52&&left<160)||(g.y<194&&left+w>W-65))continue; if(left<4||left+w>W-5||g.y<38||g.y>H-65)continue
        if(groups.some(b=>b!==g&&b.x>left-15&&b.x<left+w+15&&Math.abs(g.y-b.y)<22))continue
        if(places.some(p=>Math.abs(g.y-p.y)<24&&left<p.left+p.w&&left+w>p.left))continue
        places.push({left,w,title,y:g.y});break
      }
    }
    by('labels').insertAdjacentHTML('beforeend',places.map(p=>'<span class="placeTag" style="left:'+p.left+'px;top:'+p.y+'px">'+p.title+'</span>').join(''))
    by('markers').innerHTML=groups.map((g,i)=>{
      let d=g.rows[0],n=g.rows.length,t=g.rows.map(r=>r.name).join(', '),active=g.rows.includes(chosen)
      return '<button data-location="'+d.i+'" class="point '+(n>1?'many':tone(d))+(active?' activePoint':'')+'" style="left:'+g.x+'px;top:'+g.y+'px" title="'+safeText(t)+'" aria-label="'+safeText(t)+'" data-g="'+i+'">'+(n>1?n:'')+'</button>'
    }).join('')
    by('markers').querySelectorAll('button').forEach(b=>b.onclick=()=>{
      const hit=groups[+b.dataset.g]
      const distance=g=>Math.hypot(g.x-hit.x,g.y-hit.y)
      const a=groups.filter(g=>distance(g)<(W<620?19:17)).sort((u,v)=>distance(u)-distance(v)).map(g=>g.rows[0])
      if(a[0]!==hit.rows[0]){a.splice(a.indexOf(hit.rows[0]),1);a.unshift(hit.rows[0])}
      if(a.length===1){cluster=null;list();select(a[0],false);by("list").scrollTop+=by("list").querySelector(".selected")?.getBoundingClientRect().top-by("list").getBoundingClientRect().top||0;if(learning)compare(a[0])}
      else {cluster=a;chosen=null;list();paint()}
    })
    by('more').disabled=scale>=base*32;by('less').disabled=scale<=base
    pop()
  }
  function zoom(f,px=W/2,py=H/2){
    let now=clamp(scale*f,base,base*32)
    center[0]+=(px-W/2)/.92*(1/scale-1/now);center[1]-=(py-H/2)*(1/scale-1/now)
    scale=now;paint()
  }
  by('scope').addEventListener('click',e=>{if(e.target.closest('.mapTools'))by('surface').focus({preventScroll:true})})
  by('more').onclick=()=>zoom(1.7);by('less').onclick=()=>zoom(1/1.7)
  by('fit').onclick=()=>{chosen=cluster=null;list();fit()}
  surface.addEventListener('wheel',e=>{
    if(e.ctrlKey||e.metaKey)return
    e.preventDefault();let r=surface.getBoundingClientRect();zoom(Math.exp(clamp(-e.deltaY/380,-.5,.5)),e.clientX-r.left,e.clientY-r.top)
  },{passive:false})
  let pointers=new Map(),previous=0
  surface.onpointerdown=e=>{
    if(e.target.closest('button'))return
    surface.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);previous=0
  }
  surface.onpointermove=e=>{
    if(!pointers.has(e.pointerId))return
    const [x,y]=pointers.get(e.pointerId)
    pointers.set(e.pointerId,[e.clientX,e.clientY])
    if(pointers.size===2){
      let [a,b]=[...pointers.values()],dist=Math.hypot(a[0]-b[0],a[1]-b[1])
      if(previous&&dist)zoom(dist/previous)
      previous=dist
    }else{
      center[0]-=(e.clientX-x)/scale/.92;center[1]+=(e.clientY-y)/scale;paint()
    }
  }
  surface.onlostpointercapture=e=>pointers.delete(e.pointerId)
  surface.onkeydown=e=>{
    if(!['+','=','-','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
    e.preventDefault()
    if(e.key.startsWith('Arrow')){
      center[0]+=((e.key==='ArrowRight')-(e.key==='ArrowLeft'))*80/scale
      center[1]+=((e.key==='ArrowUp')-(e.key==='ArrowDown'))*80/scale;paint()
    }else zoom(e.key==='-'?.65:1.5)
  }
  function update(){
    const f=Object.fromEntries(new FormData(form))
    if(!learning){
      const q=new URLSearchParams()
      q.set('mode',regional?'fly':'places')
      for(const k of ['q','state','district'])if(f[k])q.set(k,f[k])
      by('atlasIndex').href='atlas.html?'+q
      const powerQ=new URLSearchParams({mode:'power'})
      if(f.q)powerQ.set('q',f.q)
      if(f.state&&powerPlaces.some(d=>d.state===f.state))powerQ.set('state',f.state)
      by('powerLink').href='atlas.html?'+powerQ
    }
    by('offersOnly').setAttribute('aria-pressed',f.visitor==='Flight provider')
    by('offersOnly').textContent=f.visitor==='Flight provider'?'Include booking desks':'Flight providers only'
    if(!field('district').options.length)field('district').add(new Option('All districts',''));let districts=[...new Set((learning?areas:powerMode?powerPlaces:atlasPlaces).filter(d=>!f.state||d.state===f.state).map(d=>d.district))].sort()
    if(!districts.includes(f.district))f.district=''
    field('district').innerHTML='<option value="">All districts</option>'+districts.map(v=>'<option>'+v+'</option>').join('')
    field('district').value=f.district
    if(!learning&&!f.district){const link=new URL(by('atlasIndex').href);link.searchParams.delete('district');by('atlasIndex').href=link.href}
    let terms=norm(f.q).split(/\s+/)
    if(learning){
      const match=(r,d)=>courseMatches(r,terms,f.state,d?.district||'')
      filtered=areas.filter(d=>(!f.district||d.district===f.district)&&d.rows.some(r=>match(r,d)))
      other.rows=f.district?[]:unpinned.filter(r=>match(r))
      by('unknownSite').hidden=!other.rows.length
      by('unknownSite').textContent='Without a fixed pin ('+other.rows.length+') ↗'
    }else filtered=(trip>=0?collections[trip].ids.map(i=>byId[i]):all).filter(d=>
      ['state','district','type','visitor','region','kind'].every(k=>!f[k]||(powerMode&&k==='type'?(f[k]==='Research only'?d.archived:d.powerStatus===f[k]):regional&&k==='type'&&f[k]==='Paramotoring'?!!d.powerStatus:d[k]===f[k]))&&
      (!f.set||(f.set==='restored'?d.national:f.set==='school'?courses[d.i]?.rows.some(r=>!r[10]):f.set==='routes'?d.start&&d.end:d.localities))&&matchesFlight(d,terms))
    trips.forEach((b,i)=>b.setAttribute('aria-pressed',i===trip))
    chosen=filtered.length===1&&hasArea(filtered[0])?filtered[0]:null;cluster=null
    list();fit()
    try {history.replaceState(null,'',location.pathname.split('/').pop()+(route()?'?'+route():''))} catch {}
  }
  function reset(){for(let c of form.elements)if(c.name)c.value='';trip=-1}
  trips.forEach((b,i)=>b.onclick=()=>{let prev=trip;reset();trip=prev===i?-1:i;update()})
  by('offersOnly').onclick=()=>{const active=field('visitor').value==='Flight provider';trip=-1;field('visitor').value=active?'':'Flight provider';update()}
  all=mapRecords.slice()
  if(learning)all=areas
  for(let c of form.elements)if(c.name&&(!learning||['q','state','district'].includes(c.name)))c.value=params.get(c.name)||''
  if(params.has('district')){const v=params.get('district');field('district').add(new Option(v,v));field('district').value=v}

  for(const k of ['set','kind','region'])field(k).value=''
  form.oninput=()=>{trip=-1;update()}
  form.onsubmit=e=>e.preventDefault()
  form.onreset=e=>{e.preventDefault();reset();update()}
  new ResizeObserver(()=>{if(surface.clientWidth!==W||surface.clientHeight!==H)fit()}).observe(surface)
  update()
  if(!powerMode&&!learning&&params.get('trip')==='0'&&filtered.includes(byId[0])){
    chosen=byId[0];list();paint()
  }
  if(learning&&params.has('area')){
    const demo=areas.find(a=>a.i===Number(params.get('area')))
    if(params.get('area')==='other'&&other.rows.length)compare(other)
    else if(demo){select(demo,false);compare(demo)}
    const target=by('school'+params.get('focus'))
    if(target&&dlg.contains(target)){target.classList.add('highlight');target.scrollIntoView({block:'center'})}
  }
}
