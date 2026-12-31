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
 const player=new Audio()
 let active
 const status=get('#preview-status')
 function stopSample(){
  player.pause()
  if(!active)return
  active.classList.remove('playing')
  active.setAttribute('aria-label',active.getAttribute('aria-label').replace('Pause','Play'))
  active.style.removeProperty('--time')
  active=null
 }
 player.onended=stopSample
 player.ontimeupdate=()=>{
  if(active&&player.duration)active.style.setProperty('--time',player.currentTime/player.duration*100+'%')
 }
 for(const button of document.querySelectorAll('.sample')){
  button.onclick=async()=>{
   const same=button===active
   stopSample()
   if(same)return
   status.textContent=''
   active=button
   button.classList.add('playing')
   button.setAttribute('aria-label',button.getAttribute('aria-label').replace('Play','Pause'))
   player.src=button.dataset.sound+'.wav'
   try{await player.play()}catch(error){
    if(active===button&&error.name!=='AbortError'){
     stopSample()
     status.textContent='Preview unavailable. Open Sounds to download the files.'
    }
   }
  }
 }
 window.addEventListener('pagehide',stopSample)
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
  if(!light()||!stackedHero.matches||reduced||video.error)return
  if(paused||video.readyState<2){
   const time=video.currentTime
   if(cutaways.some(({start,end})=>time>=start&&time<end))artist.dataset.shot='crowd'
   return
  }
  const timing={duration:16000,iterations:Infinity,fill:'both'}
  const portrait=[],crowd=[]
  const travel=15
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
 const mobileNight=()=>stackedHero.matches&&!light()
 const reelFile=()=>mobileNight()?'night-mobile.mp4':reelURL()+'.mp4'
 let photoTimer,waitingForPhoto=false,sequence=0
 function showPhoto(){
  clearTimeout(photoTimer)
  artist.classList.remove('film')
  photoTimer=setTimeout(()=>{
   photoTimer=null
   playback()
  },2500)
 }
 function resetSequence(){
  const current=++sequence
  clearTimeout(photoTimer)
  photoTimer=null
  waitingForPhoto=false
  video.classList.remove('started')
  artist.classList.remove('film')
  video.loop=!mobileNight()
  video.preload=stackedHero.matches&&!reduced?'auto':'none'
  if(!stackedHero.matches||reduced)return
  if(mobileNight())return showPhoto()
  // Let the daylight portrait paint before starting the reel's opening
  // photo interval. The muted clip buffers independently during this time.
  waitingForPhoto=true
  artist.querySelector('.day').decode().catch(()=>{}).then(()=>{
   if(current!==sequence)return
   waitingForPhoto=false
   showPhoto()
  })
 }
 video.addEventListener('ended',()=>{
  if(mobileNight()&&video.ended&&!reduced)showPhoto()
 })
 stackedHero.addEventListener('change',()=>setReel())
 function revealReel(){
  if(video.readyState>=2&&!video.seeking)video.classList.remove('loading')
 }
 video.addEventListener('seeked',revealReel)
 video.addEventListener('loadeddata',()=>{
  revealReel()

  mobileEdit()
 })
 video.addEventListener('error',()=>{delete artist.dataset.shot})
 video.addEventListener('playing',()=>{
  video.classList.add('started')
  if(mobileNight()&&!photoTimer&&!reduced)artist.classList.add('film')
  else syncPan()
 })
 video.addEventListener('seeked',syncPan)
 for(const event of ['pause','waiting'])video.addEventListener(event,()=>pans.forEach(p=>p.pause()))
 video.addEventListener('timeupdate',()=>{
  if(pans.length&&Math.abs(pans[0].currentTime%16000-video.currentTime*1000)>100)syncPan()
 })
 setReel=()=>{
  resetSequence()
  mobileEdit()
  video.classList.add('loading')
  video.poster=reelURL()+'.webp'
  if(reduced){
   video.removeAttribute('src')
   video.load()
  }else{
   video.src=reelFile()
   if(paused)video.load()
  }
  playback()
 }
 function playback(){
  if(visible&&!document.hidden&&!paused&&!reduced){
    const file=reelFile()
    if(video.getAttribute('src')!==file)video.src=file
    if(waitingForPhoto||photoTimer)return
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
 mode.addEventListener('change',event=>{reduced=event.matches;if(!reduced)setReel();configure()})
 resetSequence()
 configure()
}
