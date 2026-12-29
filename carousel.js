function flightCarousel(){
 const cards=flightPhotos.map(([id,src,caption],index)=>{
  const d=byId[id], powered=d.kind==='Powered',[cost,time]=fare(d)
  return `<a class="ride" href="site.html?id=${id}" data-location="${id}">
   <div class="ridePhoto"><img src="${src}" alt="${caption}" decoding="async">
   <span class="rideKind ${powered?'powered':''}">${powered?'Paramotoring':'Paragliding'}</span>
   <div class="rideCaption"><span>${d.state}</span><h3>${d.name}</h3></div></div>
   <div class="rideBody"><div class="rideNumbers"><div>Example fare<b>${cost}</b></div><div>Est. airtime<b>${time}</b></div><span aria-hidden="true">↗</span></div>
   <div class="rideMeta"><strong>${d.provider}</strong>Photo · ${caption}</div></div></a>`
 }).join('')
 return `<section id="where-to-fly" aria-labelledby="rideHeading" aria-roledescription="carousel">
 <div class="rideHeader"><div><small>Passenger flights</small><h2 id="rideHeading">Where to fly</h2></div>
 <div class="rideButtons"><button aria-label="Previous location" aria-controls="rideTrack" disabled><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M21 12H3m7-7-7 7 7 7"/></svg></button><button aria-label="Next location" aria-controls="rideTrack"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12h18m-7-7 7 7-7 7"/></svg></button></div></div>
 <div id="rideTrack" tabindex="0" role="group" aria-label="Flying locations. Use left and right arrow keys to browse.">${cards}</div>
 <div class="rideProgress"><output aria-live="polite"></output><span><i></i></span><a href="flights.html">All ${records.length} locations ↗</a></div>
 <div class="rideInfo"><span>Confirm fares and flight times with the operator. “--” means unknown.</span><a href="photo-credits.html">Photo credits ↗</a></div></section>`
}
function setupRides(){
 const track=document.getElementById('rideTrack')
 if(!track)return
 const root=track.parentElement,cards=[...track.children],[prev,next]=root.querySelectorAll('button'),bar=root.querySelector('i'),counter=root.querySelector('output')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const step=()=>cards[1].offsetLeft-cards[0].offsetLeft
 const pos=()=>Math.round(track.scrollLeft/step())
 function show(){
  const left=track.scrollLeft,max=track.scrollWidth-track.clientWidth
  prev.disabled=left<2;next.disabled=left>=max-2
  const start=pos()+1, end=next.disabled?cards.length:Math.min(cards.length,start+Math.floor((track.clientWidth+1)/step())-1)
  const label=(start===end?start:start+'–'+end)+' of '+cards.length
  if(counter.textContent!==label)counter.textContent=label
  bar.style.width=(100*end/cards.length)+'%'
 }
 function go(i){track.scrollTo({left:step()*Math.max(0,Math.min(cards.length-1,i)),behavior:motion.matches?'instant':'smooth'})}
 prev.onclick=()=>go(next.disabled?Math.ceil(track.scrollLeft/step())-1:pos()-1)
 next.onclick=()=>go(pos()+1)
 track.addEventListener('keydown',e=>{
  const i=cards.indexOf(e.target),base=i<0?pos():i
  const to={ArrowLeft:base-1,ArrowRight:base+1,Home:0,End:cards.length-1}[e.key]
  if(to===undefined||e.altKey||e.ctrlKey||e.metaKey)return
  e.preventDefault()
  if(i>=0)cards[Math.max(0,Math.min(cards.length-1,to))].focus({preventScroll:true})
  go(to)
 })
 track.addEventListener('scroll',show,{passive:true})
 new ResizeObserver(show).observe(track);show()
 if(location.hash==='#where-to-fly')requestAnimationFrame(()=>root.scrollIntoView({block:'start'}))
}
