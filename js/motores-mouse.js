/* MOTORES DO MOUSE: mover (sem clicar), clicar e levar (arrastar) */
const noLugar=(e,x,y)=>{e.style.left=x+'%';e.style.top=y+'%';return e};
const aperta=(b,f)=>{let foi=false;const g=()=>{if(!foi){foi=true;f(()=>foi=false)}};b.addEventListener('pointerdown',g);b.onclick=e=>{if(e.detail==0)g()}};
function estoura(J,b,cor='#fff'){const J0=J.getBoundingClientRect(),r=b.getBoundingClientRect(),t=r.width,e=$h(`<span class="estouro">${[...Array(10)].map((_,k)=>`<i style="--a:${k*36}deg;--d:${t*.75}px;background:${cor}"></i>`).join('')}<b style="width:${t}px;height:${t}px;border-color:${cor}"></b></span>`);
  e.style.left=r.left-J0.left+r.width/2+'px';e.style.top=r.top-J0.top+r.height/2+'px';J.append(e);setTimeout(()=>e.remove(),600)}
const CAPA={bolha:'<circle cx="50" cy="50" r="46" fill="#bfeeff" stroke="#fff" stroke-width="5"/><path d="M24 40q6-18 24-20" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="66" cy="70" r="7" fill="#e9faff"/>',
 nuvem:'<g fill="#fff" stroke="#cfe6f5" stroke-width="3"><circle cx="28" cy="58" r="25"/><circle cx="54" cy="42" r="31"/><circle cx="76" cy="60" r="22"/></g><rect x="22" y="52" width="60" height="29" rx="14" fill="#fff"/>',
 gota:'<path d="M50 4q38 50 38 64a38 30 0 0 1-76 0Q12 54 50 4z" fill="#3aa6ea" stroke="#fff" stroke-width="4"/><path d="M30 66q2 16 16 18" stroke="#c9ecff" stroke-width="7" fill="none" stroke-linecap="round"/>',
 estrela:'<path d="M50 3l14 31 34 4-25 23 7 34-30-17-30 17 7-34L2 38l34-4z" fill="#ffc61a" stroke="#ff9d1a" stroke-width="4"/>',
 folha:'<path d="M8 88Q-2 20 92 8q4 90-68 80z" fill="#4fae2c" stroke="#2f8f33" stroke-width="4"/><path d="M12 86Q40 50 82 20" stroke="#2f8f33" stroke-width="5" fill="none"/>'};
const FIGURA={estrela0:'<path d="M50 6l13 30 33 4-25 22 7 33-28-17-28 17 7-33L4 40l33-4z" fill="#3c4c94" stroke="#7f8fd0" stroke-width="4"/>',estrela1:CAPA.estrela,
 broto:'<path d="M50 100V54" stroke="#2f8f33" stroke-width="8"/><path d="M50 60q-28-20 0-50 28 30 0 50z" fill="#66c93a"/>',
 florzinha:`<path d="M50 100V50" stroke="#2f8f33" stroke-width="8"/>${[0,72,144,216,288].map(a=>`<ellipse cx="50" cy="20" rx="14" ry="20" fill="#ff5f9e" transform="rotate(${a} 50 42)"/>`).join('')}<circle cx="50" cy="42" r="13" fill="#ffc61a"/>`,
 janela0:'<rect x="8" y="8" width="84" height="84" rx="8" fill="#24304f" stroke="#7f8fd0" stroke-width="6"/><path d="M50 8v84M8 50h84" stroke="#7f8fd0" stroke-width="5"/>',
 janela1:'<rect x="8" y="8" width="84" height="84" rx="8" fill="#ffdf5e" stroke="#fff" stroke-width="6"/><path d="M50 8v84M8 50h84" stroke="#fff" stroke-width="5"/>'};
const pote=c=>`<path d="M20 30h60l-6 62H26z" fill="${COR[c]}"/><ellipse cx="50" cy="30" rx="34" ry="11" fill="#24304f"/><path d="M34 50l4 32" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>`;
const figura=t=>FIGURA[t]?svg('0 0 100 100',FIGURA[t],'fm'):t.startsWith('pote-')?svg('0 0 100 100',pote(t.slice(5)),'fm'):t[0]=='{'?fig(t).replace('class="fs"','class="fm"'):svg('0 0 100 100',`<text x="50" y="54" font-size="80" text-anchor="middle" dominant-baseline="central">${t}</text>`,'fm');
const palcoMouse=(el,fundo)=>{el.style.padding='12px';const J=$h(`<div class="jardim">${fundo=='liso'?'<div class="liso"></div>':cenaSvg(fundo)}</div>`);el.append(J);return J};

Motores.mover=(el,n,ctx)=>{const J=palcoMouse(el,n.cena),cena=J.querySelector('.cenario'),veu=$h('<div class="veu"></div>');J.append(veu);
  let ult=null,acabou=false;
  const fim=()=>{if(acabou)return;acabou=true;veu.remove();cena.classList.add('viva');ctx.fim()};
  /* percorre o caminho entre dois movimentos, para nenhum pedaço escapar quando o mouse vai rápido */
  const caminho=f=>J.addEventListener('pointermove',e=>{if(acabou)return;const r=J.getBoundingClientRect(),p=[e.clientX-r.left,e.clientY-r.top],a=ult||p,q=Math.max(1,Math.ceil(Math.hypot(p[0]-a[0],p[1]-a[1])/16));for(let i=1;i<=q;i++)f(a[0]+(p[0]-a[0])*i/q,a[1]+(p[1]-a[1])*i/q);ult=p});
  J.addEventListener('pointerleave',()=>ult=null);J.style.touchAction='none';
  const centro=e=>[e.offsetLeft+e.offsetWidth/2,e.offsetTop+e.offsetHeight/2];
  if(n.m=='raspa'){veu.remove();const c=$h('<canvas class="raspa"></canvas>');J.append(c);c.width=c.offsetWidth||900;c.height=c.offsetHeight||430;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle=n.cor;g.fillRect(0,0,c.width,c.height);g.fillStyle='#ffffff55';for(let i=0;i<40;i++){g.beginPath();g.arc((i*197)%c.width,(i*113)%c.height,8+i%4*5,0,7);g.fill()}
    g.globalCompositeOperation='destination-out';const Q=30,W=Math.ceil(c.width/Q),H=Math.ceil(c.height/Q),limpo=new Set;let som=0;
    caminho((x,y)=>{g.beginPath();g.arc(x,y,48,0,7);g.fill();for(let a=Math.max(0,(x-40)/Q|0);a<=Math.min(W-1,(x+40)/Q|0);a++)for(let b=Math.max(0,(y-40)/Q|0);b<=Math.min(H-1,(y+40)/Q|0);b++)limpo.add(b*W+a);if(limpo.size-som>14){som=limpo.size;Som.pop()}
      if(limpo.size>=W*H*.9){c.classList.add('some');fim()}});return}
  if(n.m=='trilha'){veu.remove();const ps=n.pts.map(([x,y])=>{const e=noLugar($h(`<span class="figm" style="width:84px;height:84px">${figura(n.pega)}</span>`),x-4,y-6);J.append(e);return e});let k=0;const marca=()=>ps[k]?.classList.add('chama');marca();
    caminho((x,y)=>{if(!ps[k])return;const[a,b]=centro(ps[k]);if(Math.hypot(a-x,b-y)<56){estoura(J,ps[k],'#ffc61a');ps[k].style.visibility='hidden';Som.nota(k);k++;marca();if(k==ps.length)fim()}});return}
  if(n.m=='foge'){veu.remove();const e=$h(`<span class="figm corre" style="width:110px;height:110px">${figura(n.pega)}</span>`);J.append(e);const L=[[70,60],[10,12],[78,8],[40,62],[6,62],[52,6],[80,58],[24,34],[60,40]];let k=0,pode=true;noLugar(e,...L[0]);
    caminho((x,y)=>{if(!pode)return;const[a,b]=centro(e);if(Math.hypot(a-x,b-y)<66){pode=false;Som.nota(k);k++;if(k>=n.vezes){estoura(J,e,'#ffc61a');e.remove();fim();return}noLugar(e,...L[k%L.length]);setTimeout(()=>pode=true,650)}});return}
  const C=n.mini?12:9,R=n.mini?6:5,tam=n.mini?112:142,cs=[];
  for(let y=0;y<R;y++)for(let x=0;x<C;x++){const e=$h(`<span class="tampa">${svg('0 0 100 100',CAPA[n.capa])}</span>`);e.style.width=e.style.height=tam+'px';e.style.marginLeft=e.style.marginTop=-tam/2+'px';noLugar(e,(x+.5+(y%2?.18:-.18))*100/C,(y+.5)*100/R);J.append(e);cs.push(e)}
  const T=cs.length;let vivos=new Set(cs);veu.style.opacity=1;
  caminho((x,y)=>{for(const e of vivos){const a=e.offsetLeft+tam/2,b=e.offsetTop+tam/2;if(Math.hypot(a-x,b-y)<tam*.4){vivos.delete(e);e.classList.add('foi');setTimeout(()=>e.remove(),350);Som.bolha();veu.style.opacity=vivos.size/T;if(!vivos.size)fim()}}})};

Motores.clicar=(el,n,ctx)=>{const J=palcoMouse(el,n.fundo);let falta=n.n||n.vezes;const cena=J.querySelector('.cenario');
  const fim=()=>{cena?.classList.add('viva');ctx.fim()},menos=()=>{if(--falta==0)fim()};
  const bt=(html,t,x,y,nome='figura')=>{const b=noLugar($h(`<button class="figm" aria-label="${nome}">${html}</button>`),x,y);b.style.width=b.style.height=t+'px';J.append(b);return b};
  const espalha=(i,q,g)=>{const c=g||Math.ceil(Math.sqrt(q*1.8)),l=Math.ceil(q/c);return[(i%c+.5)*96/c-4+(g?0:(i/c|0)%2*3),((i/c|0)+.5)*94/l-9]};
  if(n.m=='bolhas'||n.m=='pontos'||n.m=='balao'||n.m=='cor'){
    if(n.m=='cor')falta=Math.ceil(n.n/2);const cs=Object.keys(COR).filter(c=>c!=n.cor);
    for(let i=0;i<n.n;i++){const k=(i*5)%n.n,t=n.m=='pontos'?86-i*4.5:n.m=='balao'?104:n.m=='cor'?92:80+(i*17)%30,certa=n.m!='cor'||i%2==0,c=n.m=='cor'?(certa?n.cor:cs[i%cs.length]):Object.keys(COR)[i%6];
      const h=n.m=='bolhas'?svg('0 0 100 100',CAPA.bolha,'fm'):n.m=='balao'?svg('0 0 100 130',`<path d="M50 96v34" stroke="#24304f" stroke-width="3"/><ellipse cx="50" cy="48" rx="40" ry="47" fill="${COR[c]}"/><path d="M42 94h16l-8-8z" fill="${COR[c]}"/><path d="M28 40q4-18 16-22" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>`,'fm'):figura(`{c-${c}}`);
      const b=bt(h,t,...espalha(k,n.n),n.m=='cor'?'bola':'bolha');b.classList.add('flutua');b.style.animationDelay=-(i*.4)+'s';if(certa)b.dataset.ok=1;
      aperta(b,volta=>{if(!certa){treme(b);ctx.erro('Clique só nas azuis!');setTimeout(volta,400);return}estoura(J,b,n.m=='bolhas'?'#fff':COR[c]);b.remove();Som.bolha();menos()})}return}
  if(n.m=='troca'){if(n.grade)J.append($h('<div class="predio"></div>'));for(let i=0;i<n.n;i++){const b=bt(figura(n.de),n.grade?74:100,...espalha(i,n.n,n.grade));b.dataset.ok=1;let k=0;aperta(b,volta=>{k++;if(k<(n.cliques||1)){treme(b);Som.pop();setTimeout(volta,120);return}b.innerHTML=figura(n.para);b.classList.add('surge');delete b.dataset.ok;Som.nota(i);menos()})}return}
  if(n.m=='foge'||n.m=='toca'){const L=[[66,52],[10,14],[76,10],[38,58],[6,58],[46,8],[78,56],[24,36],[56,34]];let k=0;if(n.m=='toca')L.forEach(([x,y])=>J.append(noLugar($h('<span class="buraco"></span>'),x+.5,y+18)));
    const b=bt(figura(n.pega),112,...L[0]);b.classList.add(n.m=='toca'?'pulo':'corre');b.dataset.ok=1;aperta(b,volta=>{Som.nota(k);estoura(J,b,'#ffc61a');k++;menos();if(k>=n.vezes)return;if(n.m=='toca'){b.style.visibility='hidden';setTimeout(()=>{noLugar(b,...L[k%L.length]);b.style.visibility='';b.classList.remove('pulo');void b.offsetWidth;b.classList.add('pulo');volta()},500)}else{noLugar(b,...L[k%L.length]);setTimeout(volta,350)}});return}
  if(n.m=='alvo'){let k=0;falta=n.itens.length;const pede=()=>{const t=`Clique ${n.itens[k][1]}!`;ctx.pergunta(t);bs.forEach((b,i)=>i==k?b.dataset.ok=1:delete b.dataset.ok)};const pos=mistura([[12,6],[60,6],[12,52],[60,52]]);
    const bs=n.itens.map(([g,nm],i)=>{const b=bt(figura(g),170,...pos[i],nm.replace(/^n[oa] /,''));let erros=0;b.onclick=()=>{if(k>=n.itens.length||b.classList.contains('certo2'))return;if(i==k){b.classList.add('certo2');bs.forEach(x=>x.classList.remove('chama'));Som.ok();k++;menos();if(k<n.itens.length)pede()}else{treme(b);if(++erros>1)bs[k].classList.add('chama');ctx.erro(`Clique ${n.itens[k][1]}!`)}};return b});pede();return}
  if(n.m=='piano'){falta=n.seq.length;let k=0;const T=$h(`<div class="piano">${['vm','la','am','vd','az','rx'].map(c=>`<button style="background:${COR[c]}" aria-label="tecla"></button>`).join('')}</div>`);J.append(T);const ac=()=>[...T.children].forEach((b,i)=>{b.classList.toggle('acesa',i==n.seq[k]);if(i==n.seq[k])b.dataset.ok=1;else delete b.dataset.ok});
    [...T.children].forEach((b,i)=>b.onclick=()=>{if(k>=n.seq.length)return;Som.nota(i);if(i==n.seq[k]){k++;T.children[i].classList.remove('acesa');setTimeout(ac,k<n.seq.length?180:0);menos()}else treme(b)});ac();return}
  if(n.m=='pinta'){const P=[['<path d="M450 40q76 100 50 260H400q-26-160 50-260z"/>','#f2f6ff'],['<path d="M450 40q36 46 48 96h-96q12-50 48-96z"/>','#e8352e'],['<path d="M400 226l-90 100 96-16z"/>','#1473f0'],['<path d="M500 226l90 100-96-16z"/>','#1473f0'],['<circle cx="450" cy="190" r="36"/>','#66d0f5'],['<path d="M408 304h84q-10 96-42 110-32-14-42-110z"/>','#ffc61a'],['<circle cx="180" cy="110" r="56"/>','#8a45d8'],['<path d="M740 60l20 44 48 6-36 32 10 48-42-24-42 24 10-48-36-32 48-6z"/>','#ff7a14']];
    falta=P.length;const s=$h(`<svg class="cenario pintar" viewBox="0 0 900 430">${P.map(([p],i)=>`<g data-i="${i}" data-ok="1" role="button" tabindex="0" aria-label="parte ${i+1}">${p}</g>`).join('')}</svg>`);J.append(s);s.querySelectorAll('g').forEach((g,i)=>g.addEventListener('click',()=>{if(!g.dataset.ok)return;delete g.dataset.ok;g.style.fill=P[i][1];Som.nota(i);menos()}))}};

Motores.levar=(el,n,ctx)=>{const J=palcoMouse(el,n.fundo);let sel=null,erros=0,falta;
  const fim=()=>{J.querySelector('.cenario')?.classList.add('viva');ctx.fim()};
  const liga=(b,certo,alvos,encaixa)=>{const poe=t=>{if(certo(t)){encaixa(t);sel=null;Som.nota(3+falta);if(--falta==0)fim()}else{treme(b);if(++erros>1){const c=alvos().find(certo);c?.classList.add('chama');setTimeout(()=>c?.classList.remove('chama'),1500)}ctx.erro('Tente em outro lugar!')}};
    b.onclick=()=>{if(b.dataset.arr)return;J.querySelectorAll('.sel2').forEach(x=>x.classList.remove('sel2'));b.classList.add('sel2');sel=poe};arrasta(b,alvos,poe,70)};
  if(n.quebra){const[C,R]=n.quebra,H=360,W=352,w=W/C,h=H/R,q=C*R;falta=q;const base=$h(`<div class="quadro" style="width:${W}px;height:${H}px;grid-template-columns:repeat(${C},1fr)"></div>`),L=$h('<div class="solta"></div>');
    const pint=i=>`background-image:url(img/robo-ola-fala.png);background-size:${W}px ${H}px;background-position:${-(i%C)*w}px ${-(i/C|0)*h}px`;
    for(let i=0;i<q;i++)base.append($h(`<div class="vao" data-i="${i}" style="${pint(i)}"></div>`));
    let o=[...Array(q).keys()];do o=mistura(o);while(q>2&&o.every((v,i)=>v==i));
    o.forEach(i=>{const b=$h(`<button class="pedaco" data-i="${i}" aria-label="peça" style="width:${w}px;height:${h}px;${pint(i)}"></button>`);liga(b,t=>t.dataset.i==i,()=>[...base.querySelectorAll('.vao:not(.cheio)')],t=>{t.classList.add('cheio');b.remove()});L.append(b)});
    base.onclick=e=>{const t=e.target.closest('.vao:not(.cheio)');if(t&&sel)sel(t)};const M=$h('<div class="mesa"></div>');M.append(L,base);J.append(M);return}
  falta=n.itens.length;const A=n.alvos.length,esc=J.offsetWidth<560?.68:1,ta=(A==1?210:A==2?165:A==3?128:100)*esc;
  const al=n.alvos.map((g,i)=>{const t=(n.tam?n.tam[i]*esc:ta),e=noLugar($h(`<button class="figm casinha ${n.sombra?'sombra':''}" data-i="${i}" aria-label="lugar ${i+1}">${figura(g)}</button>`),76,n.ceu?28:(i+.5)*100/A);e.style.width=e.style.height=t+'px';e.style.marginTop=-t/2+'px';e.style.marginLeft=-t/2+'px';e.onclick=()=>sel&&sel(e);J.append(e);return e});
  const N=n.itens.length,c=N>3?2:1,l=Math.ceil(N/c);n.itens.forEach(([g,i],k)=>{const t=(n.tam?n.tam[i]:N>3?98:N==1?150:112)*esc,b=noLugar($h(`<button class="figm" data-i="${i}" aria-label="figura">${figura(g)}</button>`),c==1?(N==1?18:14+(k%2)*16):12+(k%2)*22,((k/c|0)+.5)*100/l);b.style.width=b.style.height=t+'px';b.style.marginTop=b.style.marginLeft=-t/2+'px';
    liga(b,x=>x.dataset.i==i,()=>al,x=>{if(n.sombra){x.classList.remove('sombra');x.classList.add('surge')}else{const m=x.querySelectorAll('.mini').length;x.append($h(`<span class="mini" style="left:${8+m%3*30}%;top:${30+(m/3|0)*28}%">${figura(g)}</span>`));x.classList.remove('surge');void x.offsetWidth;x.classList.add('surge')}b.remove()});J.append(b)})};
