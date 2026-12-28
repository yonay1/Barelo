import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
gsap.registerPlugin(ScrollTrigger)
const get = s => document.querySelector(s)
const menu=get('#menu'),links=get('nav')
function openNav(state){
 links.classList.toggle('open',state)
 menu.setAttribute('aria-expanded',state)
}
menu.onclick=()=>openNav(!links.classList.contains('open'))
links.onclick=()=>openNav(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){openNav(false);menu.focus()}})

const theme=get('#theme')
const light=()=>document.documentElement.dataset.theme==='light'
const photoURL=(id,day)=>day?(home?'wordstage.svg':'noon'+id+'.svg'):'show'+id+'.jpg'
const reelURL=()=>light()?'crowd':'night'
// Keep both themes in the same animation frame. Toggling the root
// attribute changes which layer paints without replacing any photo URLs.
const prepared=new Map()
function prepare(url,priority='auto'){
 if(prepared.has(url))return
 const image=new Image()
 image.fetchPriority=priority
 image.src=url
 image.decode().catch(()=>{})
 prepared.set(url,image)
}
function mountPhoto(img){
 const id=img.dataset.photo
 const frame=document.createElement('span')
 frame.className='portrait '+img.className
 frame.dataset.photo=id
 img.replaceWith(frame)
 for(const day of [light(),!light()]){
  const layer=new Image()
  layer.alt=img.alt
  layer.className=day?'day':'night'
  layer.fetchPriority=day===light()&&id==='2'?'high':'low'
  if(img.loading==='lazy')layer.loading='lazy'
  layer.src=photoURL(id,day)
  frame.append(layer)
 }
 return frame
}
const home=get('#home')
const ids=home?[2]:get('.lessons')?[3]:[2,0]
for(const day of [!light(),light()]){
 if(home)prepare('quick/'+(day?'crowd':'night')+'.webp','high')
 for(const id of ids)prepare(home&&day?'wordstage.svg':'quick/'+(day?'noon':'show')+id+'.webp',id===2?'high':'auto')
}
document.querySelectorAll('img[data-photo]').forEach(mountPhoto)
for(const id of ids){
 if(!home){
  prepare(photoURL(id,light()),'low')
  prepare(photoURL(id,!light()),'low')
 }
}
function labelTheme(){
 theme.ariaLabel=theme.title=light()?'Switch to dark mode':'Switch to light mode'
}
labelTheme()
theme.onclick=()=>{
 const value=light()?'dark':'light'
 const root=document.documentElement
 root.classList.add('switching')
 root.dataset.theme=value
 requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.remove('switching')))
 try{localStorage.setItem('barelo-theme',value)}catch{}
 labelTheme()
 setReel?.()
}

function catalog(){
 const items=[...document.querySelectorAll('[data-category]')]
 const buttons=get('.categories'),search=get('input[type=search]')
 const empty=get('#empty')
 let category='All'
 for(const name of new Set(items.map(item=>item.dataset.category))){
   const button=document.createElement('button')
   button.textContent=name
   button.setAttribute('aria-pressed','false')
   buttons.append(button)
 }
 function filter(){
   const query=search.value.trim().toLowerCase()
   for(const button of buttons.children)button.setAttribute('aria-pressed',button.textContent===category)
   for(const item of items){
     const text=item.dataset.category+' '+item.textContent
     item.hidden=(category!=='All'&&category!==item.dataset.category)||!text.toLowerCase().includes(query)
   }
   empty.hidden=items.some(item=>!item.hidden)
 }
 buttons.onclick=e=>{
   if(e.target.tagName!=='BUTTON')return
   category=e.target.textContent
   filter()
 }
 search.oninput=filter
 get('#empty button').onclick=()=>{search.value='';category='All';filter();search.focus()}
 get('.filters').hidden=false
 filter()
}
if(get('.collection'))catalog()
let setReel
if(get('#home')){
 const tracks=[{title:'Mars',id:'2218790642'},{title:'Fallout',id:'1981770059'}]
 const stream=get('#stream'), widget=get('#widget'),permission=get('#permission')
 let selected,back
 function loadTrack(){
  const frame=document.createElement('iframe')
  frame.title=selected.title+' by BARELO — SoundCloud player'
  frame.allow='autoplay; encrypted-media'
  // Allow the cross-origin player to run, but prohibit popups and top navigation.
  frame.sandbox='allow-scripts allow-same-origin'
  frame.referrerPolicy='no-referrer'
  const url=new URL('https://w.soundcloud.com/player/')
  url.search=new URLSearchParams({
    url:'https://api.soundcloud.com/tracks/'+selected.id,
    auto_play:'true',visual:'false',show_artwork:'false',show_user:'false',
    show_comments:'false',show_reposts:'false',show_teaser:'false',
    buying:'false',sharing:'false',download:'false',liking:'false',hide_related:'true'
  })
  frame.src=url
  widget.replaceChildren(frame)
  get('#tip').hidden=false
 }
 function listen(track){
  if(stream.hidden)back=document.activeElement
  const change=selected!==track
  selected=track
  get('#track').textContent='BARELO — '+track.title
  stream.hidden=false
  if(permission.hidden && (change||!widget.childElementCount))loadTrack()
  get(permission.hidden?'#close':'#allow').focus({preventScroll:true})
 }
 get('#allow').onclick=()=>{
  permission.hidden=true
  loadTrack()
  get('#close').focus({preventScroll:true})
 }
 document.querySelectorAll('.row').forEach((row,i)=>row.onclick=()=>listen(tracks[i]))
 get('#close').onclick=()=>{
  widget.replaceChildren()
  stream.hidden=true
  back?.focus({preventScroll:true})
 }
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!stream.hidden)get('#close').click()})
 const mode=matchMedia('(prefers-reduced-motion: reduce)')
 let reduced=mode.matches
 const motion=get('#motion'),video=get('video')
 let paused=false,visible=true,stop
 // The video clock keeps the camera turns in step with the 16-second reel.
 const stackedHero=matchMedia('(max-width:760px), (max-width:1024px) and (orientation:portrait)')
 const artist=get('.artist')
 // Open and close on the same portrait. Each crowd cutaway starts
 // and ends at rest, including when playback wraps at 16 seconds.
 const cutaways=[{start:3,end:7.3,side:1},{start:11,end:15.3,side:-1}]
 let pans=[]
 let resumeAt=null
 function syncPan(){
  for(const animation of pans){
    animation.currentTime=video.currentTime*1000
    if(video.paused||video.readyState<3)animation.pause()
    else animation.play()
  }
 }
 function mobileEdit(){
  for(const animation of pans)animation.cancel()
  pans=[]
  delete artist.dataset.shot
  if(!stackedHero.matches||reduced||video.error)return
  if(paused||video.readyState<2){
   const time=resumeAt??video.currentTime
   if(cutaways.some(({start,end})=>time>=start&&time<end))artist.dataset.shot='crowd'
   return
  }
  const timing={duration:16000,iterations:Infinity,fill:'both'}
  const portrait=[],crowd=[]
  const travel=light()?15:39
  function frame(time,side,showArtist){
   const key={offset:time/16,easing:'cubic-bezier(.45,0,.24,1)'}
   portrait.push({...key,translate:(showArtist?0:side*48)+'vw 0',opacity:showArtist?1:0})
   crowd.push({...key,transform:'translate3d('+(showArtist?-side*travel:0)+'vw,0,0)'})
  }
  frame(0,0,true)
  for(const {start,end,side} of cutaways){
   frame(start-.45,side,true)
   frame(start+.45,side,false)
   frame(end-.45,side,false)
   frame(end+.45,side,true)
  }
  frame(16,0,true)
  pans.push(artist.querySelector('.lights').animate(portrait,timing),video.animate(crowd,timing))
  syncPan()
 }
 stackedHero.addEventListener('change',mobileEdit)
 video.addEventListener('loadedmetadata',()=>{
  if(resumeAt!==null&&resumeAt>0)video.currentTime=resumeAt
 })
 function revealReel(){
  if(video.readyState>=2&&!video.seeking)video.classList.remove('loading')
 }
 video.addEventListener('seeked',revealReel)
 video.addEventListener('loadeddata',()=>{
  revealReel()
  resumeAt=null
  mobileEdit()
 })
 video.addEventListener('error',()=>{delete artist.dataset.shot})
 video.addEventListener('playing',syncPan)
 video.addEventListener('seeked',syncPan)
 for(const event of ['pause','waiting'])video.addEventListener(event,()=>pans.forEach(p=>p.pause()))
 video.addEventListener('timeupdate',()=>{
  if(pans.length&&Math.abs(pans[0].currentTime%16000-video.currentTime*1000)>100)syncPan()
 })
 setReel=()=>{
  // Hold the current portrait during buffering instead of jumping back
  // to the first crowd shot on every theme change.
  resumeAt=reduced?0:(resumeAt??video.currentTime)
  video.classList.add('loading')
  video.poster=reelURL()+'.webp'
  if(reduced){
   video.removeAttribute('src')
   video.load()
  }else{
   video.src=reelURL()+'.mp4'
   if(paused)video.load()
  }
  if(pans.length&&!reduced){
   for(const animation of pans)animation.pause()
  }else mobileEdit()
  playback()
 }
 function playback(){
  if(visible&&!document.hidden&&!paused&&!reduced){
    const file=reelURL()+'.mp4'
    if(video.getAttribute('src')!==file)video.src=file
    video.play().catch(()=>{})
  }else video.pause()
 }
 video.classList.add('loading')
 video.poster=reelURL()+'.webp'
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;playback()}).observe(get('#home'))
 document.addEventListener('visibilitychange',playback)
 function configure(){
  stop?.()
  if(reduced)setReel()
  else{mobileEdit();playback()}
  motion.hidden=reduced
  motion.textContent=paused?'▶':'||'
  motion.ariaLabel=motion.title=paused?'Resume motion':'Pause motion'
  if(paused||reduced)return
  const lenis=new Lenis({anchors:true,duration:1})
  const raf=t=>lenis.raf(t*1000)
  gsap.ticker.add(raf)
  lenis.on('scroll',ScrollTrigger.update)
  const ctx=gsap.context(()=>{
  document.querySelectorAll('h2').forEach(el=>gsap.from(el,{y:25,duration:.85,scrollTrigger:{trigger:el,start:'top 90%',once:true}}))
  })
  let done=false,cleanup
  import('./stage.js').then(module=>{if(!done)cleanup=module.stage()}).catch(()=>{})
  stop=()=>{done=true;cleanup?.();ctx.revert();gsap.ticker.remove(raf);lenis.destroy();stop=null}
 }
 motion.onclick=()=>{paused=!paused;configure()}
 mode.addEventListener('change',event=>{reduced=event.matches;configure()})
 configure()
}
