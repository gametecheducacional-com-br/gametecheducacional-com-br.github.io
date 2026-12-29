/* CENÁRIOS com vida: cachoeira, luzes nos circuitos, brilhos e nuvens.
   As posições usam o tamanho original de cada imagem. */
const CENA=(()=>{
  const luz=(d,s=5,a=0)=>`<path class="lz g" pathLength="100" d="${d}" style="animation-duration:${s}s;animation-delay:${-a}s"/><path class="lz" pathLength="100" d="${d}" style="animation-duration:${s}s;animation-delay:${-a}s"/>`;
  const agua=(x0,x1,y0,y1,n,id)=>`<linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${y0}" y2="${y1}"><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><g clip-path="url(#${id})">${[...Array(n)].map((_,i)=>`<path class="ag" pathLength="100" d="M${x0+(x1-x0)*(i+.5)/n} ${y0}V${y1}" style="stroke:url(#${id}g);stroke-width:${2+i%3*1.3};animation-duration:${2.6+i%4*.45}s;animation-delay:${-i*.7}s"/>`).join('')}</g>`;
  const dados=(a,b,n)=>[...Array(n)].map((_,i)=>{const k=(i+.5)/n,p=(u,v)=>Math.round(u+(v-u)*k);return`<path class="dd" pathLength="100" d="M${p(a[0],b[0])} ${p(a[1],b[1])}L${p(a[2],b[2])} ${p(a[3],b[3])}" style="animation-duration:${4+i%3}s;animation-delay:${-i*1.3}s"/>`}).join('');
  const est=l=>l.map(([x,y],i)=>`<circle class="es" cx="${x}" cy="${y}" r="3.2" style="animation-delay:${-i*.9}s"/>`).join('');
  return{
  inicio:`<svg class="vida" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true"><defs><clipPath id="cq1"><path d="M78 330Q84 317 100 317H124Q113 322 112 334V480H76Z"/></clipPath><radialGradient id="rg1"><stop offset="0" stop-color="#fff6c0"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient></defs>
   ${agua(76,113,316,482,8,'cq1')}
   ${luz('M655 792L620 852L702 878L697 900',5)}${luz('M985 792L1015 848L930 878L940 900',5)}${luz('M922 808H932L940 846L872 876L880 900',5,1)}
   ${luz('M105 722Q150 775 258 794',6)}${luz('M1493 735Q1440 785 1338 798',6)}${luz('M525 875L575 895',6,2)}${luz('M1122 873L1075 895',6,2)}
   ${dados([355,795,185,890],[452,806,325,898],5)}${dados([1240,795,1420,890],[1152,806,1285,898],5)}
   <ellipse class="ro" cx="816" cy="527" rx="170" ry="26" fill="url(#rg1)"/>${est([[162,57],[139,109],[298,217],[1289,180],[1461,69],[1018,286],[582,288]])}</svg>`,
  eixos:`<svg class="vida" viewBox="0 0 1344 756" aria-hidden="true"><defs><clipPath id="cq2"><path d="M79 296Q82 282 96 281H116Q104 286 104 298V398H77Z"/></clipPath><radialGradient id="rg2"><stop offset="0" stop-color="#e8fbff"/><stop offset="1" stop-color="#6fdcff" stop-opacity="0"/></radialGradient></defs>
   ${agua(77,104,281,398,7,'cq2')}${[0,9,18].map((k,i)=>`<path class="ag" pathLength="100" d="M${128+k} ${311+k/6}Q165 ${309+k/2} ${186-k/2} ${325+k/2}Q213 ${356+k/2} 246 ${354+k}" style="stroke-width:2;animation-duration:${4+i}s"/>`).join('')}
   ${luz('M551 655L528 700L590 722L585 756',5)}${luz('M793 655L815 700L752 722L757 756',5)}${luz('M757 662L764 690L708 706L713 756',5,1)}
   ${luz('M118 612Q150 655 265 667',6)}${luz('M1225 615Q1190 655 1080 668',6)}${luz('M454 728L490 745',6,2)}${luz('M890 728L855 745',6,2)}
   ${dados([330,668,205,752],[412,676,338,754],5)}${dados([1012,668,1138,752],[932,676,1008,754],5)}
   <ellipse class="ro" cx="1160" cy="425" rx="24" ry="62" fill="url(#rg2)"/>${est([[132,98],[166,68],[333,103],[511,267],[808,293],[1018,199],[915,71]])}</svg>`,
  nuvens:`<div class="nvs" aria-hidden="true">${[[8,15,120,.3,.9],[27,10,170,.72,.75],[60,13,150,.08,.8],[1,9,190,.55,.7]].map(([t,l,s,a,o],i)=>`<img src="img/nuvem.png" alt="" style="top:${t}%;width:${l}%;opacity:${o};animation-duration:${s}s;animation-delay:${-s*a}s;--p:${a*100}cqw">`).join('')}</div>`,
  pos:([x0,y0,x1,y1],W,H)=>`left:${x0/W*100}%;top:${y0/H*100}%;width:${(x1-x0)/W*100}%;height:${(y1-y0)/H*100}%`}})();
