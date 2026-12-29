/* MOTORES: cada tipo de brincadeira. ctx = {idade, jogo, n, fala(t), erro(dica), certo(), fim()} */
const $h=(html)=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild};
const mistura=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const soTexto=t=>String(t).replace(/\{[^}]+\}/g,'').replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu,'').trim();
const treme=e=>{e.classList.remove('treme');void e.offsetWidth;e.classList.add('treme')};
const espera=ms=>new Promise(r=>setTimeout(r,ms));
/* arrastar com mouse ou dedo; clicar no item e depois no destino também vale */
function arrasta(el,alvos,solta,f=30){
  let x0,y0,dx=0,dy=0,on=false,arr=false;
  const longe=(a,e)=>{const r=a.getBoundingClientRect();return Math.hypot(r.left+r.width/2-e.clientX,r.top+r.height/2-e.clientY)};
  const sob=e=>alvos().filter(a=>{const r=a.getBoundingClientRect();return e.clientX>r.left-f&&e.clientX<r.right+f&&e.clientY>r.top-f&&e.clientY<r.bottom+f}).sort((a,b)=>longe(a,e)-longe(b,e))[0];
  el.classList.add('arr');
  el.addEventListener('pointerdown',e=>{on=true;arr=false;x0=e.clientX;y0=e.clientY;el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',e=>{if(!on)return;dx=e.clientX-x0;dy=e.clientY-y0;if(!arr&&Math.hypot(dx,dy)<8)return;arr=true;el.classList.add('voa');el.style.translate=dx+'px '+dy+'px';alvos().forEach(a=>a.classList.toggle('alvo',a==sob(e)))});
  const fim=e=>{if(!on)return;on=false;el.classList.remove('voa');el.style.translate='';alvos().forEach(a=>a.classList.remove('alvo'));if(arr){const t=e.type=='pointerup'&&sob(e);if(t)solta(t);el.dataset.arr=1;setTimeout(()=>delete el.dataset.arr,50)}};
  el.addEventListener('pointerup',fim);el.addEventListener('pointercancel',fim)}
const rotulo=t=>{const [g,x]=String(t).includes('|')?t.split('|'):[null,t];
  if(g)return `<span class="g">${fig(g)}</span>${x}`;
  return /^(\{[^}]+\}|[\p{Extended_Pictographic}\uFE0F\u200D]+)$/u.test(t)?`<span class="g">${fig(t)}</span>`:fig(t)};
const nomeOp=t=>{const s=String(t);const m=s.match(/^\{(\w)-(\w+)\}$/);if(!m)return soTexto(s.split('|').pop())||s;
  const c={az:'azul',vm:'vermelho',am:'amarelo',vd:'verde',la:'laranja',rx:'roxo'};
  return {c:'círculo ',q:'quadrado ',t:'triângulo ',e:'estrela '}[m[1]]?({c:'círculo ',q:'quadrado ',t:'triângulo ',e:'estrela '}[m[1]]+c[m[2]]):{p:m[2],l:m[2]=='1'?'luz ligada':'luz desligada',m:m[2]=='1'?'monitor ligado':'monitor desligado'}[m[1]]};

const Motores={
escolha(el,rs,ctx){let i=0;
  const roda=()=>{const r=rs[i];el.innerHTML='';let erros=0;
    if(r.v){const txt=soTexto(r.v).replace(/[?·\d\s]/g,'').length>6;
      el.append($h(`<div class="seq ${txt?'txt':''}">${txt?fig(r.v):r.v.split(' ').map(p=>p=='?'?'<span class="vaga">?</span>':`<span>${fig(p)}</span>`).join('')}</div>`))}
    if(r.p)el.append($h(`<p class="perg">${r.p}</p>`));
    const l=$h('<div class="linha"></div>');let ops=r.o.map((o,k)=>[o,k]);if(!ctx.jogo.fixo)ops=mistura(ops);
    ops.forEach(([o,k])=>{const b=$h(`<button class="op">${rotulo(o)}</button>`);b.setAttribute('aria-label',nomeOp(o));if(k==r.c)b.dataset.c=1;
      b.onclick=async()=>{if(l.dataset.f)return;
        if(k==r.c){l.dataset.f=1;b.classList.add('certo');const v=el.querySelector('.vaga');if(v){v.innerHTML=fig(String(o).split('|')[0]);v.style.border=0}ctx.certo();i++;await espera(1100);if(!el.isConnected)return;i<rs.length?roda():ctx.fim()}
        else{treme(b);if(++erros>1)l.querySelector('[data-c]').classList.add('dica');ctx.erro(erros>1?'Olhe a resposta que está brilhando!':null)}};l.append(b)});
    el.append(l);
    let t=r.p||'';if(ctx.idade<=6&&r.o.some(o=>o.includes('|'))&&!ctx.jogo.fixo)t+=' '+ops.map(([o])=>nomeOp(o)+'?').join(' ');
    if(r.v&&/SE |REPITA/.test(r.v))t=soTexto(r.v)+'. '+t;
    ctx.pergunta(t)};
  roda()},
separar(el,n,ctx){let falta=n.itens.length,sel=null,erros=0;
  const cs=$h('<div class="cestos"></div>'),l=$h('<div class="linha"></div>');
  const poe=(b,c)=>{if(b.dataset.g==c.dataset.k){c.querySelector('.dentro').insertAdjacentHTML('beforeend',/^(\{[^}]+\}|[\p{Extended_Pictographic}\uFE0F\u200D]+)$/u.test(b.dataset.t)?fig(b.dataset.t):`<em>${fig(b.dataset.t)}</em>`);b.remove();sel=null;ctx.certo(--falta>0);if(!falta)setTimeout(()=>el.isConnected&&ctx.fim(),700)}
    else{treme(b);erros++;if(erros>1){const d=cs.children[b.dataset.g];d.classList.add('alvo');setTimeout(()=>d.classList.remove('alvo'),1600)}ctx.erro(erros>1?'Veja o cesto que está brilhando!':null)}};
  n.cestos.forEach((c,k)=>{const d=$h(`<div class="cesto" role="button" tabindex="0" data-k="${k}"><span>${fig(c)}</span><div class="dentro"></div></div>`);
    d.onclick=()=>sel&&poe(sel,d);d.onkeydown=e=>{if((e.key=='Enter'||e.key==' ')&&sel){e.preventDefault();poe(sel,d)}};cs.append(d)});
  mistura(n.itens).forEach(([t,g])=>{const m=t.match(/^([\p{Extended_Pictographic}\uFE0F\u200D]+) (.+)$/u);
    const b=$h(`<button class="op">${rotulo(m?m[1]+'|'+m[2]:t)}</button>`);b.dataset.g=g;b.dataset.t=t;b.setAttribute('aria-label',nomeOp(t));
    b.onclick=()=>{if(b.dataset.arr)return;l.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));sel=b;b.classList.add('sel');Som.pop();if(ctx.idade<=6&&m)ctx.fala(m[2])};
    arrasta(b,()=>[...cs.children],c=>poe(b,c));l.append(b)});
  el.append(l,cs)},
ordem(el,n,ctx){let k=0,erros=0;const N=n.passos.length;
  const cs=$h(`<div class="casas">${n.passos.map((_,i)=>`<div class="casa"><b style="font-size:30px">${i+1}</b></div>`).join('')}</div>`),l=$h('<div class="linha"></div>');
  const poe=(b,i)=>{if(i==k){const c=cs.children[k];c.classList.add('f');c.innerHTML=`<span class="g">${n.passos[i][0]}</span>${n.passos[i][1]}`;b.remove();k++;ctx.certo(k<N);if(k==N)setTimeout(()=>el.isConnected&&ctx.fim(),900)}
    else{treme(b);if(++erros>1)[...l.children].find(x=>x.dataset.i==k)?.classList.add('dica');ctx.erro(erros>1?'O próximo é o que está brilhando!':'Pense: o que vem agora?')}};
  let sorte=n.passos.map((p,i)=>[p,i]);do sorte=mistura(sorte);while(sorte.every((x,i)=>x[1]==i));sorte.forEach(([p,i])=>{const b=$h(`<button class="op" data-i="${i}"><span class="g">${p[0]}</span>${p[1]}</button>`);b.onclick=()=>b.dataset.arr||poe(b,i);arrasta(b,()=>[cs.children[k]],()=>poe(b,i));l.append(b)});
  el.append(cs,l)},
robo(el,n,ctx){const J=ctx.jogo,g=n.g.map(l=>[...l]),H=g.length,W=Math.max(...g.map(l=>l.length));
  let ini;g.forEach((l,y)=>l.forEach((c,x)=>c=='R'&&(ini=[x,y])));
  const D={U:['↑',0,-1,'cima'],D:['↓',0,1,'baixo'],L:['←',-1,0,'esquerda'],R:['→',1,0,'direita']};
  let prog=[],rep=n.rep0||1,rodando=false,erros=0;
  if(n.ini)(n.ini.match(/[UDLR]\d?/g)||[]).forEach(s=>prog.push({d:s[0],n:+s[1]||1}));
  const wd=innerWidth,t=Math.min(74,Math.floor((wd<860?wd-72:Math.min(520,wd*.36))/W)-4,Math.floor(Math.max(300,innerHeight-330)/H));
  const box=$h(`<div class="robo2"><div class="grade" style="--t:${t}px;grid-template-columns:repeat(${W},${t}px)">${g.map(l=>l.map(c=>`<div class="${c=='#'?'m':''}">${c=='E'?'⭐':''}</div>`).join('')).join('')}<img src="img/robo-frente.png" alt="robô"></div>
   <div class="ctrl"><div class="cmds" data-c></div>${J.ate?'<div class="cmds" data-a></div>':''}<div class="prog" aria-label="programa"></div><div class="linha" data-b></div></div></div>`);
  const img=box.querySelector('img'),P=box.querySelector('.prog'),B=box.querySelector('[data-b]');
  const poe=(x,y)=>{img.style.left=8+x*(t+4)+'px';img.style.top=8+y*(t+4)+'px'};poe(...ini);
  const mostra=()=>{P.innerHTML='';prog.forEach((c,i)=>{const b=$h(`<button class="${c.ate?'ate':''}">${D[c.d][0]}${c.ate?'🧱':c.n>1?' ×'+c.n:''}</button>`);b.title=J.vezes&&!c.ate?'Clique para repetir':'Clique para tirar';
      b.onclick=()=>{if(rodando)return;if(J.vezes&&!c.ate)c.n=c.n%6+1;else prog.splice(i,1);Som.pop();mostra()};P.append(b)});
    if(lim)lim.textContent=`Blocos: ${prog.length} de ${n.lim}`};
  const add=(d,ate)=>{if(rodando)return;if(n.lim&&prog.length>=n.lim){ctx.erro(`Não cabem mais blocos! ${J.ate&&!J.vezes?'Use as setas roxas!':'Use a repetição!'}`,1);return}if(prog.length>23)return;prog.push({d,n:1,ate});Som.pop();mostra()};
  for(const d of 'LUDR'){const b=$h(`<button class="cmd" aria-label="${D[d][3]}">${D[d][0]}</button>`);b.onclick=()=>add(d);box.querySelector('[data-c]').append(b);
    if(J.ate){const a=$h(`<button class="cmd ate" aria-label="${D[d][3]} até o muro">${D[d][0]}<small>até o muro</small></button>`);a.onclick=()=>add(d,1);box.querySelector('[data-a]').append(a)}}
  const ir=$h('<button class="btn l">▶ Ir!</button>'),ap=$h('<button class="btn c">Apagar</button>'),li=$h('<button class="btn c">Limpar</button>');
  ap.onclick=()=>{if(!rodando){prog.pop();mostra()}};li.onclick=()=>{if(!rodando){prog=[];mostra();poe(...ini)}};
  B.append(ir,ap,li);
  if(J.rep){const r=$h(`<button class="btn">Repetir tudo ×${rep}</button>`);r.onclick=()=>{if(rodando)return;rep=rep%6+1;r.textContent='Repetir tudo ×'+rep;Som.pop()};B.append(r)}
  const lim=n.lim?$h('<b></b>'):null;if(lim)B.append(lim);
  ir.onclick=async()=>{if(rodando)return;if(!prog.length){ctx.erro('Primeiro escolha as setas!',1);return}
    rodando=true;ir.disabled=true;let [x,y]=ini;poe(x,y);await espera(250);let r='';const livre=(a,b)=>g[b]?.[a]&&g[b][a]!='#';
    const chegou=()=>g[y][x]=='E';
    fora:for(let k=0;k<rep;k++)for(const c of prog){const [,dx,dy]=D[c.d];let v=c.ate?99:c.n;
      while(v-->0){if(!livre(x+dx,y+dy)){if(c.ate)break;r='muro';break fora}x+=dx;y+=dy;poe(x,y);Som.pop();await espera(340);if(!el.isConnected)return;if(chegou()){r='ok';break fora}}}
    if(r=='ok'){ctx.certo();await espera(700);el.isConnected&&ctx.fim();return}
    treme(P);erros++;ctx.erro(r=='muro'?'Opa, bati no muro! Olhe o caminho e mude uma seta.':'Ainda não cheguei na estrela. O que falta no programa?');
    await espera(1300);poe(...ini);rodando=false;ir.disabled=false};
  mostra();el.append(box)},
pixel(el,n,ctx){const modo=ctx.jogo.modo||'copia',m=n.m.map(l=>[...l]),H=m.length,W=m[0].length,cores=[...new Set(m.flat())].filter(c=>c!='.').sort();
  const cab=modo=='lista'||modo=='binario',num=c=>cores.indexOf(c)+1,larg=innerWidth<860?innerWidth-60:innerWidth*.3;
  const t=Math.min(58,Math.floor(larg/(W+1)-3),Math.floor(Math.max(280,innerHeight-350)/(H+1)));let cor=cores[0],pint=false,erros=0;
  const est=m.map((l,y)=>l.map((c,x)=>modo=='espelho'&&x<W/2?c:'.'));
  const trava=(x)=>modo=='espelho'&&x<W/2;
  const pal=$h(`<div class="pal">${[...cores,'.'].map(c=>`<button data-c="${c}" style="background:${PIX[c]||'#fff'};color:${'mc.k'.includes(c)?'#111':'#fff'}" aria-label="${PIXNOME[c]||'borracha'}">${c=='.'?'🧽':modo=='numero'?num(c):''}</button>`).join('')}</div>`);
  const sel=()=>pal.querySelectorAll('button').forEach(b=>b.classList.toggle('sel',b.dataset.c==cor));pal.onclick=e=>{const b=e.target.closest('button');if(b){cor=b.dataset.c;sel();Som.pop()}};sel();
  const p=$h(`<div class="pix" style="--t:${t}px;grid-template-columns:repeat(${W+(cab?1:0)},${t}px)"></div>`);
  if(cab){p.append($h('<span class="cab"></span>'));for(let x=0;x<W;x++)p.append($h(`<span class="cab">${x+1}</span>`))}
  const cel=[];m.forEach((l,y)=>{if(cab)p.append($h(`<span class="cab">${y+1}</span>`));l.forEach((c,x)=>{const b=$h(`<button data-x="${x}" data-y="${y}" class="${trava(x)?'trava':''}" aria-label="linha ${y+1}, coluna ${x+1}"></button>`);cel.push(b);p.append(b)})});
  const des=(x,y)=>{const b=cel[y*W+x],c=est[y][x];b.style.background=PIX[c]||'#fff';b.textContent=modo=='numero'&&c=='.'&&m[y][x]!='.'?num(m[y][x]):''};
  const tudo=()=>m.every((l,y)=>l.every((c,x)=>c==est[y][x]));let fim=false;
  const pinta=(b,forca)=>{if(fim||!b||!b.dataset.x)return;const x=+b.dataset.x,y=+b.dataset.y;if(trava(x))return;const nova=forca||(est[y][x]==cor?'.':cor);if(est[y][x]==nova)return;est[y][x]=nova;des(x,y);Som.pop();if(tudo()){fim=true;ctx.certo();setTimeout(()=>el.isConnected&&ctx.fim(),1100)}return nova};
  let tinta;p.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;b.releasePointerCapture?.(e.pointerId);pint=true;tinta=pinta(b)||cor});
  p.addEventListener('pointermove',e=>{if(pint)pinta(document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.pix button'),tinta)});
  const solta=()=>pint=false;addEventListener('pointerup',solta,{signal:ctx.sinal});p.addEventListener('click',e=>{if(e.detail==0)pinta(e.target.closest('button'))});
  let lado='';const mt=Math.min(26,Math.floor(larg*.6/W));
  if(modo=='copia')lado=`<div><p class="perg" style="font-size:18px;margin-bottom:8px">Modelo</p><div class="pix" style="--t:${mt}px;grid-template-columns:repeat(${W},${mt}px)">${m.flat().map(c=>`<span style="background:${PIX[c]||'#fff'}"></span>`).join('')}</div></div>`;
  if(modo=='lista')lado=`<ul class="lista">${m.map((l,y)=>{const s=cores.map(c=>{const k=l.map((v,x)=>v==c?x+1:0).filter(Boolean);return k.length?`<b style="color:${c=='m'?'#8a6500':c=='c'?'#0a7096':PIX[c]}">${PIXNOME[c]}</b> ${k.join(', ')}`:''}).filter(Boolean).join(' · ');return s?`<li>Linha ${y+1}: ${s}</li>`:''}).join('')}</ul>`;
  if(modo=='binario')lado=`<ul class="lista" style="font-size:22px;letter-spacing:5px;font-weight:700">${m.map((l,y)=>`<li><small style="letter-spacing:0;font-weight:400">${y+1}: </small>${l.map(c=>c=='.'?0:1).join('')}</li>`).join('')}</ul>`;
  const li=$h('<div class="linha"></div>');if(lado)li.append($h(lado));li.append(p);li.style.gap='34px';
  const conf=$h('<button class="btn c">Conferir</button>');conf.onclick=()=>{let ruim=[];m.forEach((l,y)=>l.forEach((c,x)=>c!=est[y][x]&&ruim.push(cel[y*W+x])));if(!ruim.length)return;erros++;ruim.slice(0,3).forEach(b=>{b.classList.add('dica');b.style.outline='4px solid #a8ec00';setTimeout(()=>b.style.outline='',1800)});ctx.erro('Ainda faltam quadradinhos. Veja os que estão brilhando!')};
  el.append(li,pal,conf);m.forEach((l,y)=>l.forEach((_,x)=>des(x,y)))},
memoria(el,n,ctx){let a=null,ok=0,trava=false;const cs=mistura(n.pares.flatMap((p,i)=>p.map(t=>[t,i])));
  const d=$h('<div class="mem"></div>');if(n.pares.length==3)d.style.gridTemplateColumns='repeat(3,minmax(0,150px))';
  cs.forEach(([t,i],q)=>{const b=$h(`<button class="carta" aria-label="carta ${q+1}">?</button>`);
    const vira=v=>{b.classList.toggle('v',v);b.classList.toggle('t',v&&soTexto(t).length>3);b.innerHTML=v?fig(t):'?';const s=b.querySelector('svg');if(s)s.style.width='64px';b.setAttribute('aria-label',v?nomeOp(t):'carta '+(q+1))};
    b.onclick=async()=>{if(trava||b.classList.contains('v'))return;vira(true);Som.pop();if(!a){a={b,i,vira};return}
      const o=a;a=null;if(o.i==i){o.b.classList.add('ok');b.classList.add('ok');ctx.certo(++ok<n.pares.length);if(ok==n.pares.length)setTimeout(()=>el.isConnected&&ctx.fim(),900)}
      else{trava=true;ctx.tentou();await espera(1200);vira(false);o.vira(false);trava=false}};d.append(b)});
  el.append(d)},
cifra(el,n,ctx){let k=0,erros=0;const inv=Object.fromEntries(Object.entries(n.chave).map(([a,b])=>[b,a])),L=[...n.msg];
  el.append($h(`<div class="linha">${Object.entries(n.chave).map(([a,b])=>`<div class="op" style="min-width:70px"><span style="font-size:26px">${a}</span><b>${b}</b></div>`).join('')}</div>`));
  const m=$h(`<div class="casas">${L.map(c=>`<div class="casa" style="width:92px;min-height:104px"><span style="font-size:27px;font-weight:800">${inv[c]}</span><b style="font-size:34px;min-height:44px">?</b></div>`).join('')}</div>`),l=$h('<div class="linha"></div>');
  mistura(Object.values(n.chave)).forEach(c=>{const b=$h(`<button class="op" style="font-size:28px;font-weight:800;min-width:70px" data-l="${c}">${c}</button>`);
    b.onclick=()=>{if(k>=L.length)return;if(c==L[k]){const q=m.children[k++];q.classList.add('f');q.lastElementChild.textContent=c;erros=0;l.querySelectorAll('.dica').forEach(x=>x.classList.remove('dica'));ctx.certo(k<L.length);if(k==L.length){setTimeout(()=>el.isConnected&&ctx.fim(),1100)}}
      else{treme(b);if(++erros>1)l.querySelector(`[data-l="${L[k]}"]`).classList.add('dica');ctx.erro('Procure esse código na tabela lá em cima!')}};l.append(b)});
  el.append(m,l)},
selecionar(el,n,ctx){if(n.regra)el.append($h(`<p class="perg">${n.regra}</p>`));const l=$h('<div class="linha"></div>');
  n.itens.forEach(([g,t,c])=>{const b=$h(`<button class="op" aria-pressed="false" data-c="${c}">${rotulo(t?g+'|'+t:g)}</button>`);b.setAttribute('aria-label',t||nomeOp(g));b.onclick=()=>{const s=b.classList.toggle('sel');b.setAttribute('aria-pressed',s);b.classList.remove('dica');Som.pop();if(s&&t&&ctx.idade<=6)ctx.fala(t)};l.append(b)});
  let erros=0;const p=$h('<button class="btn l">Pronto</button>');p.onclick=()=>{const r=[...l.children].filter(b=>b.classList.contains('sel')!=(b.dataset.c=='1'));
    if(!r.length){l.querySelectorAll('.sel').forEach(b=>b.classList.add('certo'));p.disabled=true;ctx.certo();setTimeout(()=>el.isConnected&&ctx.fim(),1000)}
    else{r.forEach(treme);if(++erros>1)r[0].classList.add('dica');ctx.erro(erros>1?'Olhe de novo a figura que está brilhando!':'Quase! Confira cada figura outra vez.')}};
  el.append(l,p);if(n.regra)ctx.pergunta('A pista é: '+n.regra.replace(/[()]/g,''))},
binario(el,n,ctx){let i=0,erros=0;const v=[...Array(n.bits)].map((_,k)=>2**(n.bits-1-k));
  const roda=()=>{el.innerHTML='';const alvo=n.alvos[i];el.append($h(`<p class="perg">Forme o número ${alvo}</p>`));const d=$h('<div class="bits"></div>'),s=$h('<div class="soma">0</div>'),li=$h('<div class="linha"></div>');
    const soma=()=>[...d.children].reduce((a,b)=>a+(b.classList.contains('l')?+b.dataset.v:0),0);
    v.forEach(x=>{const b=$h(`<button class="bit" data-v="${x}" aria-label="cartão ${x}">0<small>vale ${x}</small></button>`);b.onclick=()=>{b.firstChild.textContent=b.classList.toggle('l')?1:0;Som.pop();s.textContent=([...d.children].filter(z=>z.classList.contains('l')).map(z=>z.dataset.v).join(' + ')||'0')+' = '+soma()};d.append(b)});
    const p=$h('<button class="btn l">Pronto</button>');p.onclick=async()=>{if(soma()==alvo){p.disabled=true;ctx.certo();i++;await espera(1100);if(!el.isConnected)return;i<n.alvos.length?roda():ctx.fim()}else{treme(d);erros++;ctx.erro(soma()>alvo?'Passou! Desligue algum cartão.':'Ainda falta. Comece pelo maior cartão que cabe!')}};
    li.append(p);el.append(d,s,li);ctx.pergunta('Forme o número '+alvo+'!')};roda()},
grafo(el,n,ctx){let cam=[n.de],erros=0;const peso=(a,b)=>n.ar.find(r=>r[0]==a&&r[1]==b||r[0]==b&&r[1]==a)?.[2];
  const dist=Array(n.nos.length).fill(1e9);dist[n.de]=0;n.nos.forEach(()=>n.ar.forEach(([a,b,p])=>{dist[b]=Math.min(dist[b],dist[a]+p);dist[a]=Math.min(dist[a],dist[b]+p)}));
  const box=$h('<div style="width:100%;text-align:center"></div>'),s=$h('<div class="soma"></div>'),r=$h('<button class="btn c">Recomeçar</button>');r.onclick=()=>{cam=[n.de];des()};
  const total=()=>cam.slice(1).reduce((t,b,i)=>t+peso(cam[i],b),0);
  const vai=async k=>{const u=cam.at(-1);if(u==n.ate||k==u)return;if(!peso(u,k)){ctx.erro('Esse ponto não está ligado ao lugar onde você está!',1);return}cam.push(k);Som.pop();des();
    if(k==n.ate){if(total()==dist[n.ate]){ctx.certo();await espera(1100);el.isConnected&&ctx.fim()}else{erros++;ctx.erro(erros>1?'Existe um caminho menor. Procure!':'Chegou, mas dá para gastar menos! Tente outro caminho!');await espera(1800);cam=[n.de];des()}}};
  const des=()=>{const usa=(a,b)=>cam.some((c,i)=>i&&(cam[i-1]==a&&c==b||cam[i-1]==b&&c==a));
    box.innerHTML=`<svg class="grafo" viewBox="0 0 620 360">${n.ar.map(([a,b,p])=>{const [x1,y1]=n.nos[a],[x2,y2]=n.nos[b],mx=(x1+x2)/2,my=(y1+y2)/2;return`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${usa(a,b)?'#ff7a14':'#8fa3cf'}" stroke-width="${usa(a,b)?14:8}"/><circle cx="${mx}" cy="${my}" r="19" fill="#fff" stroke="#24304f" stroke-width="3"/><text x="${mx}" y="${my+7}" text-anchor="middle" font-size="21" font-weight="800">${p}</text>`}).join('')}${n.nos.map(([x,y,e],k)=>`<g data-k="${k}" role="button" tabindex="0" aria-label="ponto ${k+1}"><circle cx="${x}" cy="${y}" r="38" fill="${cam.includes(k)?'#ffd9b8':'#e8f0ff'}" stroke="${k==n.ate?'#38a63a':'#1473f0'}" stroke-width="6"/><text x="${x}" y="${y+13}" text-anchor="middle" font-size="36">${e}</text></g>`).join('')}</svg>`;
    s.textContent='Soma: '+total();box.querySelectorAll('g').forEach(e=>{e.onclick=()=>vai(+e.dataset.k);e.onkeydown=v=>{if(v.key=='Enter')vai(+e.dataset.k)}})};
  des();el.append($h(`<p class="perg">Vá de ${n.nos[n.de][2]} até ${n.nos[n.ate][2]} pelo menor caminho</p>`),box,s,r)},
editor(el,n,ctx){const N=n.n,anim=ctx.jogo.anim,ch=Dados.atual+'|'+ctx.jogo.id+'|'+ctx.n;let q=0,cor='a',pint=false,tm=null;
  let qs=Dados.artes?.[ch]||[0,1].map(()=>Array(N*N).fill('.'));
  const t=Math.min(38,Math.floor((innerWidth<860?innerWidth-60:460)/N)-2,Math.floor(Math.max(300,innerHeight-400)/N)-2);
  const p=$h(`<div class="pix" style="--t:${t}px;grid-template-columns:repeat(${N},${t}px)">${qs[0].map((_,i)=>`<button data-i="${i}" aria-label="quadradinho ${i+1}"></button>`).join('')}</div>`);
  const des=()=>[...p.children].forEach((b,i)=>b.style.background=PIX[qs[q][i]]||'#fff');
  const pal=$h(`<div class="pal">${[...Object.keys(PIX),'.'].map(c=>`<button data-c="${c}" style="background:${PIX[c]||'#fff'}" aria-label="${PIXNOME[c]||'borracha'}">${c=='.'?'🧽':''}</button>`).join('')}</div>`);
  const sel=()=>pal.querySelectorAll('button').forEach(b=>b.classList.toggle('sel',b.dataset.c==cor));pal.onclick=e=>{const b=e.target.closest('button');if(b){cor=b.dataset.c;sel()}};sel();
  const pinta=b=>{if(!b?.dataset.i||tm)return;qs[q][b.dataset.i]=cor;b.style.background=PIX[cor]||'#fff'};
  p.addEventListener('pointerdown',e=>{const b=e.target.closest('button');b?.releasePointerCapture?.(e.pointerId);pint=true;pinta(b)});p.addEventListener('pointermove',e=>{if(pint)pinta(document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.pix button'))});
  p.addEventListener('click',e=>{if(e.detail==0)pinta(e.target.closest('button'))});addEventListener('pointerup',()=>pint=false,{signal:ctx.sinal});ctx.sinal.addEventListener('abort',()=>clearInterval(tm));
  const li=$h('<div class="linha"></div>');
  if(anim){const q1=$h('<button class="btn">Quadro 1</button>'),q2=$h('<button class="btn c">Quadro 2</button>'),cp=$h('<button class="btn c">Copiar 1 para 2</button>'),an=$h('<button class="btn">▶ Animar</button>');
    const vai=k=>{q=k;q1.classList.toggle('c',k==1);q2.classList.toggle('c',k==0);des()};const para=()=>{clearInterval(tm);tm=null;an.textContent='▶ Animar'};
    q1.onclick=()=>{para();vai(0)};q2.onclick=()=>{para();vai(1)};cp.onclick=()=>{para();qs[1]=[...qs[0]];vai(1)};an.onclick=()=>{if(tm){para();vai(0)}else{an.textContent='Parar';tm=setInterval(()=>vai(1-q),450)}};li.append(q1,q2,cp,an)}
  const pr=$h('<button class="btn l">Pronto</button>'),lp=$h('<button class="btn c">Limpar</button>');
  lp.onclick=()=>{qs[q].fill('.');des()};
  pr.onclick=()=>{const c=k=>qs[k].filter(v=>v!='.').length;if(c(0)<N){ctx.erro('Pinte mais alguns quadradinhos!',1);return}
    if(anim&&(!c(1)||qs[0].join()==qs[1].join())){ctx.erro('O quadro dois precisa ser um pouquinho diferente do quadro um!',1);return}
    (Dados.artes=Dados.artes||{})[ch]=qs;salva();ctx.certo();setTimeout(()=>el.isConnected&&ctx.fim(),900)};
  li.append(lp,pr);el.append($h(`<p class="perg">${n.pede}</p>`),p,pal,li);des();ctx.pergunta(n.pede)},
video(el,n,ctx){const C=window.CENAS;let i=0,toca=true,tk=0;
  const v=$h(`<div class="video" style="width:100%"><div class="cena"></div><div class="cenabar"><button class="ico" data-a="v" aria-label="Voltar cena">${ICO.volta}</button><button class="ico" data-a="p" aria-label="Pausar">${ICO.pausa}</button><button class="ico" data-a="f" aria-label="Avançar cena">${ICO.vai}</button><div class="leds">${C.map(()=>'<i></i>').join('')}</div></div></div>`);el.style.padding=0;el.append(v);
  const cena=v.querySelector('.cena'),bp=v.querySelector('[data-a=p]');
  const roda=async()=>{const eu=++tk,c=C[i];v.querySelectorAll('.leds i').forEach((l,k)=>l.classList.toggle('f',k<=i));bp.innerHTML=ICO.pausa;toca=true;
    cena.innerHTML=(c.nome?`<div class="nome">${c.nome}</div>`:'')+(c.pecas?`<div class="linha">${c.pecas.map(p=>svg('0 0 200 200',PECA[p],'peca').replace('class="peca"','class="peca" style="width:130px;background:#ffffff;border-radius:18px;padding:8px"')).join('')}</div>`:c.peca?`<div style="background:#fff;border-radius:24px;padding:14px" class="peca fx-${c.peca}">${svg('0 0 200 200',PECA[c.peca])}</div>`:'');
    const ok=await ctx.fala(c.fala);if(eu!=tk||!el.isConnected||!ok)return;
    if(c.conta)for(let s=c.conta;s>0;s--){cena.querySelector('.conta')?.remove();cena.append($h(`<div class="conta">${s}</div>`));Som.pop();await espera(1000);if(eu!=tk||!el.isConnected)return}
    await espera(500);if(eu!=tk||!el.isConnected)return;if(i<C.length-1){i++;roda()}else{ctx.certo(1);ctx.fim()}};
  ctx.sinal.addEventListener('abort',()=>tk++);
  v.querySelector('.cenabar').onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;if(a=='p'){if(toca){toca=false;tk++;Voz.cala();bp.innerHTML=ICO.play}else roda();return}i=Math.max(0,Math.min(C.length-1,i+(a=='f'?1:-1)));roda()};
  ctx.repetir=()=>roda();roda()}
};
window.CENAS=[
 {fala:'Oi, turma! Hoje nós vamos aprender as partes do computador!',pecas:['monitor','teclado','mouse','gabinete','fone']},
 {nome:'Mouse',peca:'mouse',fala:'Este é o mouse. Você sabe por que ele tem esse nome? Ele lembra o quê? Pense um pouquinho!',conta:5},
 {nome:'Mouse',peca:'rato',fala:'Muito bem para quem falou que ele parece um ratinho! Mouse é uma palavra do inglês que quer dizer rato. Com ele, a gente mexe a setinha e clica!'},
 {nome:'Teclado',peca:'teclado',fala:'Este é o teclado. Ele tem letras e números. É aqui que você vai digitar o seu nome!'},
 {nome:'Gabinete',peca:'gabinete',fala:'Esta caixa é o gabinete. É aqui que a gente liga e desliga o computador.'},
 {nome:'CPU',peca:'cpu',fala:'Dentro do gabinete mora a CPU, o cérebro do computador!'},
 {nome:'Monitor',peca:'monitor',fala:'Este é o monitor. É nele que aparecem os desenhos e os jogos!'},
 {nome:'Fone de ouvido',peca:'fone',fala:'E este é o fone de ouvido. Com ele, você escuta a minha voz!'},
 {fala:'Mouse, teclado, gabinete, monitor e fone. Parabéns, turma! Agora vamos jogar!',pecas:['mouse','teclado','gabinete','monitor','fone']}];
