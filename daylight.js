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


// Color adjustments on the original photo, with the previous speaker rig layered separately.
writeFileSync('dist/wordstage.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="549" viewBox="0 0 1280 549">
 <defs>
  <filter id="daylight" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
   <!-- Lift saturated stage blues to sky blue. -->
   <feColorMatrix in="SourceGraphic" result="sky" values="
    .22 .08 .12 0 .405
    .06 .23 .14 0 .635
    .03 .09 .24 0 .79
    -.45 -.55 4.4 0 -1.03"/>
   <feComposite in="sky" in2="SourceGraphic" operator="over" result="stage"/>
   <!-- Warm the bright lettering without changing the yellow spotlight. -->
   <feColorMatrix in="SourceGraphic" result="coral" values="
    .24 .08 .03 0 .665
    .08 .22 .04 0 .365
    .08 .09 .16 0 .3
    1.4 1.8 1.9 0 -3.22"/>
   <feComposite in="coral" result="lit" in2="stage" operator="over"/>
   <!-- Only warm yellow highlights receive the skin tone correction. -->
   <feColorMatrix in="SourceGraphic" result="skin" x="51%" y="42%" width="11%" height="41%" values="
    .94 .04 .02 0 0
    .16 .59 .25 0 0
    .30 .16 .54 0 0
    1.35 1.35 -2.7 0 -.22"/>
   <!-- Preserve the photographed neckline beneath the skin adjustment. -->
   <feOffset in="SourceGraphic" x="699" y="302" width="31" height="22" dx="0" dy="0" result="innerCollar"/>
   <feOffset in="SourceGraphic" x="729" y="303.5" width="6" height="18" dx="0" dy="0" result="edge"/>
   <feComposite in="edge" in2="innerCollar" operator="over" result="collar"/>
   <feComposite in="collar" in2="lit" operator="over" result="base"/>
   <feComposite in="skin" in2="base" operator="over" result="toned"/>
   <!-- Carry the adjacent LED texture and defocus up to the hairline. -->
   <feOffset in="toned" dx="23" dy="0" x="643" y="216" width="44" height="57" result="letter"/>
   <feGaussianBlur in="letter" stdDeviation="2.2" result="softLetter"/>
   <feFlood x="654" y="226" width="27" height="23" result="upper"/>
   <feFlood x="654" y="246" width="17.2" height="17" result="lower"/>
   <feComposite in="upper" in2="lower" operator="over" result="region"/>
   <feGaussianBlur in="region" stdDeviation="1.2" x="647" y="218" width="41" height="55" result="fade"/>
   <feColorMatrix in="toned" result="background" x="647" y="218" width="41" height="55" values="
    0 0 0 0 0
    0 0 0 0 0
    0 0 0 0 0
    0 2.8 0 0 -.85"/>
   <feComposite in="softLetter" in2="background" operator="in" result="texture"/>
   <feComposite in="texture" in2="fade" operator="in" result="stroke"/>
   <feComposite in="stroke" in2="toned" operator="over"/>
  </filter>
  <clipPath id="stands">
   <path d="M43 210H138L144 321H126V412H110V550H78V327H44Z
    M401 213H484V318H463V448H429V321H401Z
    M780 229H850V317H830V446H803V318H780Z
    M1103 214H1190V317H1165V550H1131V319H1103Z"/>
  </clipPath>
  <filter id="hardware" color-interpolation-filters="sRGB">
   <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 -4 0 2.2 0"/>
   <feGaussianBlur stdDeviation=".85"/>
  </filter>
  <image id="originalStage" width="1280" height="549" href="data:image/jpeg;base64,${asset('art/blue-stage.jpg')}"/>
  <!-- Retain the cable where blue stage light passes between the earcup and neck. -->
  <mask id="cable" maskUnits="userSpaceOnUse" x="714" y="269" width="13" height="41">
   <path d="M722 271 C722 283 719.8 294 718 306" fill="none" stroke="white" stroke-width="1.25" filter="url(#cableSoft)"/>
  </mask>
  <filter id="cableSoft" x="-100%" width="300%">
   <feGaussianBlur stdDeviation=".45"/>
  </filter>
  <!-- Keep the original fabric and white print clear of the stage color filters. -->
  <clipPath id="shirt">
   <path d="M630 391 Q633 366 643 332 Q648 315 674 309
    L685 316 Q720 328 736 305 Q768 315 774 339
    L778 357 780 387 Q793 413 783 429 L764 428 756 440
    L702 441 696 417 651 416 648 422 636 423 636 394Z"/>
  </clipPath>
  <!-- Soften the LED wall, keeping the performer and decks in focus. -->
  <use id="gradedStage" href="#originalStage" filter="url(#daylight)"/>
  <filter id="wallBlur" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
   <feGaussianBlur stdDeviation="2.2" edgeMode="duplicate"/>
  </filter>
  <filter id="feather"><feGaussianBlur stdDeviation="1.6"/></filter>
  <mask id="wall" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="549">
   <rect width="1280" height="549" fill="white"/>
   <path fill="black" filter="url(#feather)" d="M-10 472 L167 470 235 441 349 439 353 436 555 436 556 399 581 387 625 387
    Q632 327 648 314 L672 302 661 278 660 239 682 213
    Q717 201 733 237 Q743 253 730 284 L732 298
    Q781 310 782 350 L793 410 792 437 885 437 900 462 1290 465 V560 H-10Z"/>
  </mask>
 </defs>
 <use href="#gradedStage"/>
 <use href="#gradedStage" filter="url(#wallBlur)" mask="url(#wall)"/>
 <use href="#originalStage" clip-path="url(#shirt)"/>
 <use href="#originalStage" mask="url(#cable)" filter="grayscale(85%) brightness(75%)"/>
 <g clip-path="url(#stands)">
  <image width="1280" height="549" preserveAspectRatio="none" filter="url(#hardware)" href="data:image/webp;base64,${asset('art/sky-stage.webp')}"/>
 </g>
</svg>`)
