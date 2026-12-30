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

// Reuse the hero's vector paths at their original aspect ratio on the LED wall.
const wordmark = readFileSync('public/word.svg','utf8').replace('fill="white"', 'fill="#ffad9a"')
writeFileSync('dist/wordstage.svg',`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1584" height="1028" viewBox="0 0 1584 1028">
 <defs>
  <linearGradient id="edges"><stop offset="10%" stop-color="black"/><stop offset="17%" stop-color="white"/><stop offset="84%" stop-color="white"/><stop offset="91%" stop-color="black"/></linearGradient>
  <mask id="stage"><rect width="1584" height="1028" fill="url(#edges)"/></mask>
  <image id="wall" x="-15" y="-17" width="1600" height="1066" preserveAspectRatio="none" xlink:href="data:image/webp;base64,${asset('art/day0.webp')}"/>
  <filter id="soft"><feGaussianBlur stdDeviation="4"/></filter>
  <!-- The mesh front sits below the deck rail and behind the audience. -->
  <linearGradient id="fabricFront" x2="0" y2="1">
   <stop stop-color="#24252a"/><stop offset=".16" stop-color="#393940"/>
   <stop offset=".8" stop-color="#313237"/><stop offset="1" stop-color="#242529"/>
  </linearGradient>
  <pattern id="mesh" width="4" height="4" patternUnits="userSpaceOnUse">
   <circle cx="2" cy="2" r="1.2" fill="#08090d" opacity=".27"/>
  </pattern>
  <path id="front" d="M65 60L1020 74V504L60 514Z"/>
  <filter id="edge"><feGaussianBlur stdDeviation="2.6"/></filter>
  <mask id="crowdCut">
   <use xlink:href="#front" fill="white"/>
   <path filter="url(#edge)" d="M154 545L183 500L210 475L204 426Q208 364 244 308Q270 284 345 299Q405 310 423 420L455 494L480 505L554 505L554 490H750L754 441Q757 408 799 399L850 381L849 325L826 296L832 284Q812 225 867 207L902 201Q898 179 917 181Q939 183 918 211Q954 222 946 281L953 294L942 332L942 381L1036 408L1040 558Z"/>
  </mask>
  <!-- Feather the silhouette at the source resolution, leaving face pixels untouched. -->
  <filter id="feather" color-interpolation-filters="sRGB">
   <feGaussianBlur stdDeviation="2.6"/>
  </filter>
  <filter id="curls"><feGaussianBlur stdDeviation="1.45"/></filter>
  <mask id="performer" maskUnits="userSpaceOnUse" x="0" y="0" width="580" height="770">
   <!-- Keep the dark headphone housing and curls together at the original contour. -->
   <path fill="white" filter="url(#curls)" d="
    M66 155 L57 147 Q53 139 48 133 Q45 129 45 118
    L46 112 Q48 106 46 99 L45 90 Q43 83 44 76
    Q42 69 46 63 Q47 60 53 59 Q55 54 61 53
    Q66 48 72 49 Q77 48 81 43 L86 37 Q100 28 114 24 Q132 20 150 24
    Q166 27 179 37 L190 45 Q199 49 201 56
    Q207 57 207 64 Q220 65 224 77 L227 92
    L195 81 L160 54 L110 55 L69 90 L72 132 L70 151Z"/>
   <path filter="url(#feather)" fill="white" fill-rule="evenodd" d="
    M49 112 Q45 102 48 95 Q44 89 50 82 Q47 76 53 71 Q50 65 58 62 Q58 55 67 53 Q68 45 76 46 Q80 39 87 40 Q89 34 95 34
    Q98 28 105 30 Q110 24 116 26 Q122 21 127 25 Q135 22 141 27 Q149 24 154 31 Q163 29 168 38 Q177 37 182 47 Q187 46 192 57 L199 65 Q221 68 227 98
    Q236 116 230 138 L215 149 Q217 177 246 202 Q270 212 300 214
    L355 225 Q393 236 421 285 Q446 328 495 443 L476 452
    Q508 508 517 610 L526 631 L521 637 Q546 651 559 665
    Q573 703 554 760 Q545 756 544 745 L533 731 L526 682
    Q521 662 500 675 Q496 683 506 700 Q515 721 505 728
    Q497 733 491 709 Q468 688 478 641 L472 625 Q460 580 439 539
    L418 479 L409 482 L402 469 Q418 542 412 602 Q421 676 441 693 L448 729
    Q392 716 349 724 L286 732 L249 730 L211 721 L166 725 L132 720
    Q137 670 136 627 L130 672 L126 705 Q118 714 113 699 L112 721
    Q107 731 98 724 L95 738 Q84 744 82 736 L78 697 Q55 697 49 676
    Q40 665 60 629 L61 616 Q34 564 45 526 L22 517
    Q31 477 41 402 L51 347 Q59 307 99 286 L137 261
    Q123 243 111 216 Q88 218 77 205 L74 172 Q66 143 49 112 Z
    M100 533 Q112 528 124 502 L143 515 Q135 561 144 598
    Q136 629 133 661 Q116 637 104 602 Q101 561 100 533 Z"/>
  </mask>
  <!-- Restore the deck fronts from the stage photo below the hands. -->
  <filter id="rim"><feGaussianBlur stdDeviation=".72"/></filter>
  <mask id="deck" maskUnits="userSpaceOnUse" x="697" y="617" width="138" height="40">
   <path fill="white" filter="url(#rim)" d="M702 630Q706 628 710 629L711 626H718L719.6 623.4L774 624.3L775 631L787 632H829V649H702Z"/>
  </mask>
  <mask id="wrist">
   <path fill="white" filter="url(#edge)" d="M556 22L606 13L640 12L659 63L665 157L661 175L664 200L617 201L606 189L596 184L592 148Z"/>
  </mask>
  <mask id="booth" maskUnits="userSpaceOnUse" x="0" y="0" width="805" height="755">
   <path fill="white" filter="url(#curls)" d="M190 118L190 93H195L197 81L228 74L258 79L260 83V116L255 119L249 120L251 129L260 127L262 142L250 148L248 166L244 183H205L204 163L193 162L192 152L197 148L191 135L194 131L207 133L208 121L190 118Z"/>

   <path transform="translate(0 40)" fill="white" filter="url(#soft)" d="M8 207L155 199L181 176L203 153H244L268 194L301 201L766 203L789 209L785 554L728 529L518 585L504 623H407L408 709H360L350 648L211 650L150 502L12 421Z"/>
  </mask>
  <!-- One continuous camera and tripod, with focus matched to the nearby deck. -->
  <filter id="lens" color-interpolation-filters="sRGB">
   <feGaussianBlur stdDeviation=".96"/>
   <feComponentTransfer>
    <feFuncR type="linear" slope=".93" intercept=".043"/>
    <feFuncG type="linear" slope=".93" intercept=".045"/>
    <feFuncB type="linear" slope=".93" intercept=".05"/>
   </feComponentTransfer>
  </filter>
  <mask id="equipment" maskUnits="userSpaceOnUse" x="0" y="0" width="1584" height="1028">
   <rect width="1584" height="1028" fill="white"/>
   <!-- Clear loose leads inside the yokes and beside the four lamp stands. -->
   <g filter="url(#rim)">
    <path d="M933 395H1017V491H933Z M962 497H971V504H962Z M984 497H998V512H984Z
      M925 625H966V673H925Z M983.5 615L992 641L998 669L1002 718H989L987 670L988 645L984 639Z"/>
    <path d="M594 460H646V477H594Z M616 516H622V580H615Z M620 503H634V622H620L621 602L620 570Z"/>
    <path d="M1270 472H1329V487H1270Z M1277 496H1287L1294 572H1277Z M1323 647H1330V672H1323Z"/>
    <path d="M263 458H322V477H263Z M294 497H317L296 591H293Z M298 655H311L300 690H298Z M276 617H284L278 648H269Z"/>
   </g>
   <path filter="url(#rim)" d="M548 573H602V581H623V626L551 620Z M629 593H679V626H654L641 623H629Z"/>
  </mask>
  <!-- Blend an uninterrupted section of the deck rail beneath the mixer. -->
  <mask id="rail" maskUnits="userSpaceOnUse" x="610" y="610" width="80" height="45">
   <path fill="white" filter="url(#rim)" d="M609 622L672 624L677 632L609 632Z"/>
  </mask>
  <!-- Key out the bright screen while retaining the dark lighting rig and cables. -->
  <filter id="rig" color-interpolation-filters="sRGB">
   <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 -5 0 3 0"/>
  </filter>
  <filter id="diffuse"><feGaussianBlur stdDeviation="2.1"/></filter>
  <pattern id="led" patternUnits="userSpaceOnUse" width="6" height="6">
   <path d="M0 0H6M0 0V6" stroke="#164979" opacity=".065" stroke-width="2"/>
   <circle cx="3" cy="3" r="1.8" fill="white" opacity=".065"/>
  </pattern>
  <!-- Keep the photographed cabinet face and seat it in a continuous steel yoke. -->
  <linearGradient id="steel" x2="1" y2=".2">
   <stop stop-color="#252532"/><stop offset=".43" stop-color="#44444b"/><stop offset="1" stop-color="#263948"/>
  </linearGradient>
  <clipPath id="cabinet"><rect x="943.5" y="402" width="60" height="56" rx="1"/></clipPath>
  <g id="speaker">
   <path d="M939.5 429H1009" stroke="#222533" stroke-width="7"/>
   <path d="M939 425V493H1009V425" fill="none" stroke="url(#steel)" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.6"/>
   <rect x="942" y="400.6" width="63" height="60" rx="1.7" fill="url(#steel)"/>
   <use xlink:href="#wall" clip-path="url(#cabinet)"/>
   <path d="M944 401.8H1003M943 403V457" stroke="#b2b8c5" opacity=".27"/>
   <path d="M943.5 459H1003.5" stroke="#151822" opacity=".62"/>
   <g fill="#494d56" stroke="#1e2431" stroke-width="1.4">
    <circle cx="939" cy="429" r="2.3"/><circle cx="1009" cy="429" r="2.3"/>
   </g>
  </g>
  <clipPath id="lamps"><path d="M247 397H308L324 402V457H247Z M577 396H638L644 416V458H577Z M1266 399H1330V465H1266Z"/></clipPath>
  <clipPath id="display">
   <path d="M152 174H1460V713H1119L1060 655L994 717H918V664L877 647V621H680V629L612 628L593 620H438V644H403V651H336L290 696V716H152Z"/>
  </clipPath>
  <mask id="clean">
   <path fill="white" filter="url(#soft)" transform="translate(625 400)" d="M32 10H268V190H181V210H44V178H5V104L32 81Z"/>
   <path fill="white" transform="translate(625 400)" d="M50 172H169V231L148 230L124 221L100 225L87 221L54 230Z"/>
  </mask>
 <g id="backdrop">
  <use xlink:href="#wall"/>
  <image mask="url(#clean)" x="625" y="400" width="280" height="240" xlink:href="data:image/webp;base64,${asset('art/screen.webp')}"/>
 </g>
 </defs>
 <g mask="url(#stage)">
  <use xlink:href="#backdrop"/>
  <g clip-path="url(#display)">
   <rect x="152" y="174" width="1308" height="544" fill="#85d5ff"/>
   <g filter="url(#diffuse)">
    ${wordmark.replace('<svg ', '<svg x="174" y="171" width="1220" height="532" ')}
   </g>
   <rect x="152" y="174" width="1308" height="544" fill="url(#led)"/>
   <g mask="url(#equipment)"><use xlink:href="#backdrop" filter="url(#rig)"/></g>
   <use xlink:href="#wall" clip-path="url(#lamps)"/>
   <use xlink:href="#speaker" filter="url(#rim)"/>
  </g>
 </g>
 <g transform="translate(375 640) scale(.5)" mask="url(#crowdCut)">
  <use xlink:href="#front" fill="url(#fabricFront)"/>
  <use xlink:href="#front" fill="url(#mesh)"/>
 </g>
 <g fill="#161420" opacity=".42" filter="url(#soft)">
  <ellipse cx="691" cy="633" rx="10" ry="2.6"/>
  <ellipse cx="809" cy="633" rx="10" ry="3"/>
 </g>
 <g mask="url(#rail)"><use xlink:href="#wall" transform="translate(170 -4)"/></g>
 <g transform="translate(664 429.5) scale(.277)">
  <image mask="url(#performer)" width="580" height="770" xlink:href="data:image/webp;base64,${asset('art/artist-photo.webp')}"/>
 </g>
 <use xlink:href="#wall" mask="url(#deck)"/>
 <defs><image id="gearPhoto" width="805" height="755" xlink:href="data:image/webp;base64,${asset('art/booth.webp')}"/></defs>
 <g transform="translate(490 540) scale(.5)">
  <use xlink:href="#gearPhoto" filter="url(#lens)" mask="url(#booth)"/>
  <use xlink:href="#gearPhoto" mask="url(#wrist)"/>
 </g>
</svg>`)
