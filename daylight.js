// Local coordinates are relative to each original portrait at native resolution.
// The outfit masks stop at the jaw. The unfiltered original is always on top.
import {readFileSync,writeFileSync} from 'node:fs'
const shots={
 2:{
  origin:[725,350],offset:[19,-4],
  portrait:'M135 77L133 54L137 44L147 34L157 31L163 26L169 28L177 24L182 28L189 28L194 34L201 36L204 43L210 53L207 68L204 83L199 92L193 103L191 113L198 126Q191 151 170 148L158 145L138 137L135 116Z',
  outfit:'M113 128L115 121L123 118L163 120L180 132L202 145Q230 155 239 181L258 282L244 293L224 351L280 354L323 358L432 346L461 367L517 341L558 353L702 509L900 509V900H-800V436L-423 389L-408 360L-219 357L-158 344L-86 344L-44 322L-4 310L33 318Q21 297 30 271L22 264L42 196Q48 158 69 148Z',
  wall:[-24,0,1660,1066]
 },
 3:{
  origin:[390,195],offset:[1,0],
  portrait:'M303 116L298 94L295 73L300 54L309 44L317 42L323 34L335 32L340 27L350 29L362 27L369 30L378 32L384 39L393 40L397 49L404 55L405 66L408 71L401 76L401 82L392 90L395 110L387 118L383 121L385 134L381 141L376 153L369 158L362 173L356 181L338 186L327 178L311 176L302 167L306 147L307 127Z',
  outfit:'M282 164L293 152L303 150L321 160L346 170L365 173L374 191L389 196L410 197L436 206L467 228L479 235L524 248L579 236L636 215L659 198L688 190Q700 194 685 205L680 215L684 220L678 238L655 245L637 246L571 285L531 295L500 295L487 320L443 308Q445 361 455 426L457 498L1200 498V900H-410V500L184 497L159 466L154 451L143 449L130 450L101 430L133 406L164 368L185 315L186 299L186 284L135 279Q117 276 116 242L74 221Q52 208 46 140L40 106L26 87L23 54L32 48L46 44L54 36L62 36Q69 13 84 45L91 58L89 88L77 102Q85 143 113 185L157 189L198 182L263 178Z',
  wall:[-28,-115,1680,1100]
 },
 0:{
  origin:[625,400],offset:[-15,-17],
  portrait:'M80 68L81 60L89 54L92 45L100 37L108 34L118 35L127 40L135 53L132 62L132 78L125 95L119 102L108 101L94 91L96 81L87 75Z',
  outfit:'M108 108L113 100L134 108L141 128L173 143L208 161L243 111L260 93L255 104L269 95L260 108L269 103L247 128L231 166L221 182L202 185L195 195L174 188L176 244L1000 244V820H-700V240L66 240L69 184L45 185Q25 181 34 150L53 109L49 84L54 98L57 74L61 93L65 72L67 91L73 74L72 107L87 101L67 121L93 112Z',
  wall:[-50,-255,1700,1100]
 }
}
const asset=path=>readFileSync(path).toString('base64')
for(const [id,{origin:[x,y],offset:[dx,dy],portrait,outfit,wall:[left,up,width,height]}] of Object.entries(shots)){
 const h=id==='0'?1028:1066
 writeFileSync('dist/noon'+id+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1600" height="${h}" viewBox="0 0 1600 ${h}">
 <defs>
  <filter id="soft"><feGaussianBlur stdDeviation=".85"/><feComponentTransfer><feFuncA type="linear" slope="1.12"/></feComponentTransfer></filter>
  <mask id="head"><path fill="white" filter="url(#soft)" transform="translate(${x} ${y})" d="${portrait}"/></mask>
  <clipPath id="fabric"><path transform="translate(${x+dx} ${y+dy})" d="${outfit}"/></clipPath>
 </defs>
 <image x="${left}" y="${up}" width="${width}" height="${height}" preserveAspectRatio="none" xlink:href="data:image/webp;base64,${asset('art/rig.webp')}"/>
 <image style="filter:saturate(${id==="2" ? 0.12 : 1})" clip-path="url(#fabric)" x="${dx}" y="${dy}" width="1600" height="1066" preserveAspectRatio="none" xlink:href="data:image/webp;base64,${asset('art/day'+id+'.webp')}"/>
 <image mask="url(#head)" width="1600" height="${h}" xlink:href="data:image/jpeg;base64,${asset('public/show'+id+'.jpg')}"/>
</svg>`)
}

writeFileSync('dist/wordstage.svg',`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1584" height="1028" viewBox="0 0 1584 1028">
 <defs>
  <linearGradient id="edges"><stop offset="10%" stop-color="black"/><stop offset="17%" stop-color="white"/><stop offset="84%" stop-color="white"/><stop offset="91%" stop-color="black"/></linearGradient>
  <mask id="stage"><rect width="1584" height="1028" fill="url(#edges)"/></mask>
  <image id="wall" x="-15" y="-17" width="1600" height="1066" preserveAspectRatio="none" xlink:href="data:image/webp;base64,${asset('art/day0.webp')}"/>
  <filter id="soft"><feGaussianBlur stdDeviation="3"/></filter>
  <mask id="blend"><path fill="white" filter="url(#soft)" d="M651 410H891V606H797V618H670V585H631V495L651 480Z"/><path fill="white" d="M676 577H793V635H676Z"/></mask>
 </defs>
 <use xlink:href="#wall" mask="url(#stage)"/>
 <g mask="url(#blend)">
  <svg x="625" y="400" width="280" height="240" viewBox="0 0 1355 1160">
   <defs>
    <clipPath id="cup"><path d="M354 349L363 259L405 184Q467 128 558 158Q555 171 521 175Q448 210 431 290Q478 305 476 367L458 405Q402 414 354 349Z"/></clipPath>
   </defs>
   <image width="1355" height="1160" xlink:href="data:image/webp;base64,${asset('art/short.webp')}"/>
   <image x="330" y="120" width="260" height="305" clip-path="url(#cup)" xlink:href="data:image/webp;base64,${asset('art/headphones.webp')}"/>
  </svg>
 </g>
</svg>`)
