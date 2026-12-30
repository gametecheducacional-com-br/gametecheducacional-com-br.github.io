/* JOGOS NOVOS: abelhinha com blocos (repita e se... senão), luzes que cantam, caça ao tesouro e teclado */
const ABELHA=`<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="24" cy="54" rx="21" ry="13" fill="#d5f4ff" stroke="#24304f" stroke-width="3" transform="rotate(24 24 54)"/><ellipse cx="76" cy="54" rx="21" ry="13" fill="#d5f4ff" stroke="#24304f" stroke-width="3" transform="rotate(-24 76 54)"/><path d="M42 20Q38 6 28 7M58 20Q62 6 72 7" fill="none" stroke="#24304f" stroke-width="4" stroke-linecap="round"/><circle cx="28" cy="7" r="4" fill="#ff7a14"/><circle cx="72" cy="7" r="4" fill="#ff7a14"/><path d="M50 97l-6-10h12z" fill="#24304f"/><ellipse cx="50" cy="56" rx="25" ry="35" fill="#ffc61a" stroke="#24304f" stroke-width="4"/><path d="M27 52h46M26 65h48M32 78h36" stroke="#24304f" stroke-width="8"/><circle cx="50" cy="28" r="17" fill="#ffd84f" stroke="#24304f" stroke-width="4"/><circle cx="43" cy="24" r="4.5" fill="#24304f"/><circle cx="57" cy="24" r="4.5" fill="#24304f"/><path d="M43 33q7 6 14 0" fill="none" stroke="#24304f" stroke-width="3" stroke-linecap="round"/></svg>`;
Object.assign(Motores,{
blocos(el,n,ctx){const W=n.g[0].length,H=n.g.length,wd=innerWidth,t=Math.min(72,Math.floor((wd<860?wd-72:Math.min(500,wd*.34))/W)-4,Math.floor(Math.max(290,innerHeight-330)/H)-4);
  const COND={muro:['🧱','muro na frente'],azul:['🟦','chão azul'],rosa:['🟪','chão rosa']},NOME={F:['⬆','Avançar'],E:['↰','Virar à esquerda'],D:['↱','Virar à direita']};
  let prog=[],alvo=prog,rodando=false,erros=0;const inicio={s:n.s,d:n.d};
  const box=$h(`<div class="robo2"><div class="grade abelhal" style="--t:${t}px;grid-template-columns:repeat(${W},${t}px)">${n.g.map(l=>[...l].map(c=>`<div class="${c=='#'?'m':c=='A'?'azul':c=='P'?'rosa':''}">${c=='E'?'🌼':''}</div>`).join('')).join('')}<span class="abelha" role="img" aria-label="abelhinha">${ABELHA}</span></div>
   <div class="ctrl"><div class="cmds" data-c></div><div class="prog blocos" aria-label="programa"></div><div class="linha" data-b></div></div></div>`);
  const ab=box.querySelector('.abelha'),P=box.querySelector('.prog'),C=box.querySelector('[data-c]'),B=box.querySelector('[data-b]');let giro=n.d*90;
  const poe=(x,y,d)=>{const quer=((d*90-giro)%360+540)%360-180;giro+=quer;ab.style.left=8+x*(t+4)+'px';ab.style.top=8+y*(t+4)+'px';ab.style.transform=`rotate(${giro}deg)`};poe(...n.s,n.d);
  const cx=new Map();
  const lista=(l,cl,rot)=>{const d=$h(`<div class="vaos ${cl}${l==alvo?' aqui':''}" role="button" tabindex="0" aria-label="${rot}"></div>`);
    d.onclick=e=>{e.stopPropagation();if(rodando)return;alvo=l;Som.pop();mostra()};d.onkeydown=e=>{if((e.key=='Enter'||e.key==' ')&&e.target==d){e.preventDefault();d.onclick(e)}};
    l.forEach((b,i)=>{const tira=e=>{e.stopPropagation();if(rodando)return;l.splice(i,1);alvo=prog;Som.pop();mostra()};let q;
      if(b.t){q=$h(`<button class="bl ${b.t}" title="Clique para tirar" aria-label="${NOME[b.t][1]}, tirar">${NOME[b.t][0]}</button>`);q.onclick=tira}
      else if(b.c){q=$h(`<div class="bl rep"><div class="cab0">🔁 repita <button class="num" aria-label="mudar o número de vezes">${b.n||'até a 🌼'}</button>${b.n?' vezes':''}<button class="x0" aria-label="tirar o bloco repita">✕</button></div></div>`);
        q.querySelector('.num').onclick=e=>{e.stopPropagation();if(rodando)return;b.n=b.n==9?(n.ate?0:2):b.n==0?2:b.n+1;Som.pop();mostra()};q.querySelector('.x0').onclick=tira;q.append(lista(b.c,'','dentro do repita'))}
      else{q=$h(`<div class="bl se"><div class="cab0">❓ se tem <button class="num" aria-label="mudar a pergunta">${COND[b.q][0]} ${COND[b.q][1]}</button><button class="x0" aria-label="tirar o bloco se">✕</button></div></div>`);
        q.querySelector('.num').onclick=e=>{e.stopPropagation();if(rodando)return;b.q=n.qs[(n.qs.indexOf(b.q)+1)%n.qs.length];Som.pop();mostra()};q.querySelector('.x0').onclick=tira;q.append(lista(b.a,'','dentro do se'),$h('<div class="cab0">senão</div>'),lista(b.b,'','dentro do senão'))}
      cx.set(b,q);d.append(q)});
    if(!l.length&&cl!='raiz')d.append($h('<i>toque aqui</i>'));return d};
  const lim=$h('<b></b>'),mostra=()=>{cx.clear();P.innerHTML='';P.append(lista(prog,'raiz','programa'));lim.textContent=`Blocos: ${Ger.conta(prog)} de ${n.lim}`};
  const add=(b,dentro)=>{if(rodando)return;if(Ger.conta(prog)>=n.lim){ctx.erro('Não cabem mais blocos! Use a repetição!',1);return}alvo.push(b);if(dentro)alvo=dentro;Som.pop();mostra()};
  for(const k of'EFD'){const b=$h(`<button class="cmd" aria-label="${NOME[k][1]}" title="${NOME[k][1]}">${NOME[k][0]}</button>`);b.onclick=()=>add({t:k});C.append(b)}
  const r=$h('<button class="cmd largo repb">🔁<small>repita</small></button>');r.onclick=()=>{const b={n:n.ate?0:2,c:[]};add(b,b.c)};C.append(r);
  if(n.tem.includes('s')){const s=$h('<button class="cmd largo seb">❓<small>se… senão</small></button>');s.onclick=()=>{const b={q:n.qs[0],a:[],b:[]};add(b,b.a)};C.append(s)}
  const ir=$h('<button class="btn l">▶ Ir!</button>'),li=$h('<button class="btn c">Limpar</button>'),aj=$h('<button class="btn c" hidden>💡 Ver uma ideia</button>');
  li.onclick=()=>{if(!rodando){prog=[];alvo=prog;mostra();poe(...inicio.s,inicio.d)}};
  const copia=l=>l.map(b=>typeof b=='string'?{t:b}:b.c?{n:b.n,c:copia(b.c)}:{q:b.q,a:copia(b.a),b:copia(b.b)});
  aj.onclick=()=>{if(!rodando){prog=copia(n.sol);alvo=prog;Som.pop();mostra()}};B.append(ir,li,aj,lim);
  ir.onclick=async()=>{if(rodando)return;if(!Ger.conta(prog)){ctx.erro('Primeiro escolha os blocos!',1);return}rodando=true;ir.disabled=true;poe(...n.s,n.d);await espera(280);
    const it=Ger.roda(prog,{...n});let s,fim;
    /* o bloco que está sendo feito fica aceso */
    const plano=[];(function anda(l){l.forEach(b=>{plano.push(b);b.c&&anda(b.c);b.a&&(anda(b.a),anda(b.b))})})(prog);
    while(!(s=it.next()).done){const v=s.value;P.querySelectorAll('.x').forEach(q=>q.classList.remove('x'));const q=cx.get(typeof v.b=='object'?v.b:plano.find(z=>z.t==v.b));q?.classList.add('x');
      if(v.volta){const m=q?.querySelector('.num');if(m&&v.b.n)m.textContent=v.volta+' de '+v.b.n;await espera(120)}
      else if(v.sim!=null){q?.classList.toggle('sim',v.sim);await espera(170)}else{if(v.ev!='muro'){poe(v.x,v.y,v.d);Som.pop()}else treme(ab);await espera(300)}
      if(!el.isConnected)return}
    fim=s.value;P.querySelectorAll('.x').forEach(q=>q.classList.remove('x'));
    if(fim=='ok'){ab.classList.add('feliz1');ctx.certo();await espera(800);el.isConnected&&ctx.fim();return}
    erros++;treme(P);ctx.erro(erros>1?n.dica:fim=='muro'?'Opa, bati no muro! Mude um bloco.':fim=='cansou'?'Fiquei dando voltas! Mude um bloco.':'Ainda não cheguei na flor. O que falta no programa?');if(erros>2)aj.hidden=false;
    await espera(1300);if(!el.isConnected)return;poe(...n.s,n.d);rodando=false;ir.disabled=false;mostra()};
  mostra();el.append(box)},

eco(el,n,ctx){const F=[['🔴','#ff6b6b','#c9252f'],['🔵','#59a9ff','#0b63c9'],['🟡','#ffdf4d','#d99a00'],['🟢','#6fdc6a','#177a2f']],nm=['vermelha','azul','amarela','verde'];let k=0,vendo=true,erros=0;
  const d=$h(`<div class="eco">${F.slice(0,n.q).map((c,i)=>`<button style="--a:${c[1]};--b:${c[2]}" aria-label="luz ${nm[i]}">${['★','●','▲','■'][i]}</button>`).join('')}</div>`),p=$h(`<div class="leds">${n.seq.map(()=>'<i></i>').join('')}</div>`),ve=$h('<button class="btn">👀 Ver de novo</button>');
  const acende=async(i,ms)=>{const b=d.children[i];b.classList.add('on');Som.nota(i*2);await espera(ms);b.classList.remove('on')};
  const marca=()=>[...p.children].forEach((x,i)=>x.classList.toggle('f',i<k));
  const show=async()=>{vendo=true;k=0;marca();d.classList.add('vendo');await espera(500);for(const i of n.seq){if(!el.isConnected)return;await acende(i,520);await espera(190)}vendo=false;d.classList.remove('vendo')};
  [...d.children].forEach((b,i)=>b.onclick=async()=>{if(vendo)return;acende(i,230);if(i==n.seq[k]){k++;marca();if(k==n.seq.length){vendo=true;await espera(450);if(!el.isConnected)return;ctx.certo();setTimeout(()=>el.isConnected&&ctx.fim(),1000)}}
    else{vendo=true;treme(d);erros++;ctx.erro('Olhe a sequência outra vez!');await espera(1500);el.isConnected&&show()}});
  ve.onclick=()=>{if(!vendo)show()};el.append(p,d,ve);setTimeout(()=>el.isConnected&&show(),1800)},

coord(el,n,ctx){let k=0,erros=0;const L='ABCDEFGHIJ',t=Math.min(68,Math.floor((innerWidth<860?innerWidth-70:520)/(n.w+1))-4,Math.floor(Math.max(270,innerHeight-370)/(n.h+1))-4),q=$h('<p class="perg"></p>'),bau=$h('<div class="leds bau"></div>');
  const g=$h(`<div class="grade coord" style="--t:${t}px;grid-template-columns:repeat(${n.w+1},${t}px)"><b></b>${[...Array(n.w)].map((_,x)=>`<b>${L[x]}</b>`).join('')}${[...Array(n.h)].map((_,y)=>`<b>${y+1}</b>`+[...Array(n.w)].map((_,x)=>`<button data-x="${x}" data-y="${y}" aria-label="coluna ${L[x]}, linha ${y+1}"></button>`).join('')).join('')}</div>`);
  const pede=()=>{const[x,y]=n.alvos[k];q.textContent=`Coluna ${L[x]}, linha ${y+1}`;ctx.pergunta(`Coluna ${L[x]}, linha ${y+1}!`)};
  g.onclick=async e=>{const b=e.target.closest('button');if(!b||k>=n.alvos.length||b.dataset.f||g.dataset.p)return;const[x,y,f]=n.alvos[k];
    if(b.dataset.x==x&&b.dataset.y==y){b.textContent=f;b.dataset.f=1;b.classList.remove('dica');b.classList.add('achou');bau.append($h(`<span>${f}</span>`));erros=0;k++;ctx.certo(k<n.alvos.length);if(k==n.alvos.length)setTimeout(()=>el.isConnected&&ctx.fim(),1100);else{g.dataset.p=1;await espera(500);delete g.dataset.p;pede()}}
    else{treme(b);if(++erros>1)g.querySelector(`[data-x="${x}"][data-y="${y}"]`).classList.add('dica');ctx.erro(erros>1?'Veja o quadradinho que está brilhando!':'Ache a letra em cima e o número do lado!')}};
  el.append(q,g,bau);pede()},

digitar(el,n,ctx){let i=0,k=0,erros=0;const q=$h('<div class="escreve"></div>'),T=$h(`<div class="tecl">${['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'].map(l=>`<div>${[...l].map(c=>`<button data-l="${c}">${c}</button>`).join('')}</div>`).join('')}</div>`);
  const des=()=>{const[f,w]=n.palavras[i];q.innerHTML=`<span class="fg">${fig(f)}</span><div>${[...w].map((c,j)=>`<b class="${j<k?'f':j==k?'a':''}">${c}</b>`).join('')}</div>`};
  const nova=()=>{k=0;des();const w=n.palavras[i][1];ctx.pergunta(w.length>1?`Escreva ${w.toLowerCase()}!`:`Ache a letra ${w}!`)};
  const tecla=async c=>{if(i>=n.palavras.length||T.dataset.p)return;const w=n.palavras[i][1],b=T.querySelector(`[data-l="${c}"]`);if(!b)return;b.classList.add('ap');setTimeout(()=>b.classList.remove('ap'),130);
    if(c==w[k]){T.querySelectorAll('.dica').forEach(x=>x.classList.remove('dica'));erros=0;k++;des();Som.nota(k);if(k==w.length){i++;ctx.certo(i<n.palavras.length);T.dataset.p=1;await espera(i<n.palavras.length?750:1100);delete T.dataset.p;if(!el.isConnected)return;i<n.palavras.length?nova():ctx.fim()}}
    else{treme(b);if(++erros>1)T.querySelector(`[data-l="${w[k]}"]`).classList.add('dica');ctx.erro(erros>1?'Veja a tecla que está brilhando!':'Procure a letra igual!')}};
  T.onclick=e=>{const b=e.target.closest('[data-l]');if(b)tecla(b.dataset.l)};addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||$('#janela').open)return;const c=e.key.toUpperCase();if(/^[A-Z]$/.test(c)){e.preventDefault();tecla(c)}},{signal:ctx.sinal});
  el.append(q,T);nova()}
});
