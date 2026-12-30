/* ROBÔ MATEMÁTICO: 10 rodadas sorteadas. A operação e o intervalo vêm SEMPRE da prancheta da professora:
   nada muda sozinho da rodada 1 até a 10. */
const Mat=(()=>{
const OP={'+':['Adição','+'],'-':['Subtração','−'],'x':['Multiplicação','×'],':':['Divisão','÷']},PADRAO={op:'+',min:1,max:20,neg:false},N=6,BOMBAS=8;
const cfg=()=>({...PADRAO,...(Dados.mat||{})});
const nome=c=>`${OP[c.op][0]} · de ${c.min} a ${c.max}${c.op=='-'&&c.neg?' · com negativos':''}`;
/* todas as contas permitidas, agrupadas pelo resultado: resultado dentro do intervalo e nenhum número maior que o máximo */
let memo={};
function contas(c){const ch=JSON.stringify(c);if(memo.ch==ch)return memo.m;const m=new Map(),poe=(a,b,r)=>{m.has(r)||m.set(r,[]);m.get(r).push([a,b])},M=c.max,ini=c.op=='-'&&c.neg?-M:c.min;
  if(c.op=='+')for(let a=1;a<M;a++)for(let b=1;a+b<=M;b++)if(a+b>=c.min)poe(a,b,a+b);
  if(c.op=='-')for(let a=1;a<=M;a++)for(let b=1;b<=M;b++)if(a-b>=ini)poe(a,b,a-b);
  if(c.op=='x')for(let a=1;a<=M;a++)for(let b=1;a*b<=M;b++)if(a*b>=c.min)poe(a,b,a*b);
  if(c.op==':')for(let b=2;b<=M;b++)for(let q=Math.max(1,c.min);q*b<=M;q++)poe(q*b,b,q);
  memo={ch,m};return m}
function erro(c){if(![c.min,c.max].every(Number.isInteger)||c.min<0)return'Use números inteiros, a partir de 0.';if(c.max>1000)return'O número máximo é 1000.';if(c.max-c.min<6)return'Deixe pelo menos 6 números de distância entre o menor e o maior.';
  const m=contas(c),q=[...m.values()].reduce((s,l)=>s+l.length,0);return m.size<2||q<10?'Com esse intervalo existem poucas contas para 10 rodadas. Aumente o número maior ou diminua o menor.':''}
/* sorteia a conta (sem repetir na mesma bateria enquanto houver outra) */
function conta(c,feitas,R=Math.random){const m=contas(c),l=[...m.keys()],um=a=>a[Math.floor(R()*a.length)];let e,t=0;do{const r=um(l),[a,b]=um(m.get(r));e={a,b,r,txt:`${a} ${OP[c.op][1]} ${b}`}}while((t<300?feitas.includes(e.txt):e.txt==feitas.at(-1))&&t++<600);return e}
function tabuleiro(c,certo,R=Math.random){const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  /* números errados: do mesmo intervalo, de preferência perto da resposta */
  const ini=c.op=='-'&&c.neg?-c.max:c.min,perto=mix([-10,-3,-2,-1,1,2,3,10].map(d=>certo+d).filter(x=>x>=ini&&x<=c.max)),outros=new Set(perto.slice(0,3));let v=0;while(outros.size<5&&v++<9999){const x=ini+Math.floor(R()*(c.max-ini+1));if(x!=certo)outros.add(x)}
  for(;;){const casas=mix([...Array(N*N).keys()]),[s,f]=casas,g=Array(N*N).fill('');if(Math.abs(s%N-f%N)+Math.abs((s/N|0)-(f/N|0))<4)continue;
    casas.slice(2,2+BOMBAS).forEach(k=>g[k]='b');g[f]=certo;[...outros].forEach((x,i)=>g[casas[2+BOMBAS+i]]=x);
    const cam=caminho(g,s,f);if(cam)return{g,s,f,cam}}}
const DD={R:[1,0,'→','direita'],L:[-1,0,'←','esquerda'],U:[0,-1,'↑','cima'],D:[0,1,'↓','baixo']};
const passo=(k,d)=>{const x=k%N+DD[d][0],y=(k/N|0)+DD[d][1];return x<0||y<0||x>=N||y>=N?-1:y*N+x};
/* procura um trajeto livre; se não existir, o tabuleiro é sorteado de novo */
function caminho(g,s,f){const v={[s]:''},q=[s];while(q.length){const k=q.shift();if(k==f)return v[k];for(const d in DD){const n=passo(k,d);if(n>=0&&g[n]!=='b'&&!(n in v)){v[n]=v[k]+d;q.push(n)}}}return null}

function tela0(i){const t=tela('Robô Matemático',`/${i}/pc`),sinal=cancela.signal,c=cfg();document.body.style.setProperty('--eixo','var(--pc)');document.body.classList.add('jogo');
  const pal=$h('<div class="palco mat"></div>');t.append(pal);let rod=0,pontos=0,prim=0,feitas=[];const viva=()=>!sinal.aborted&&pal.isConnected;
  const ajuda='Oi, turma! Resolva a conta e leve o robô até a resposta. Cuidado com as bombas!';repetir=()=>Voz.fala(ajuda);Robo.entra('frente');Voz.fala(ajuda);
  const placar=()=>`<div class="placar"><span>⭐ ${pontos} pontos</span><span>Rodada ${rod}/10</span><span class="cf">${nome(c)}</span></div>`;
  function rodada(){rod++;const e=conta(c,feitas);feitas.push(e.txt);const T=tabuleiro(c,e.r);let fila=[],anda=false,tent=0;
    const wd=innerWidth,t=Math.min(70,Math.floor((wd<860?wd-70:Math.min(470,wd*.36))/N)-4,Math.floor(Math.max(300,innerHeight-290)/N)-4);
    pal.innerHTML=placar();const box=$h(`<div class="robo2"><div class="grade" style="--t:${t}px;grid-template-columns:repeat(${N},${t}px)">${T.g.map(x=>x==='b'?'<div class="bomba">💣</div>':`<div class="${x===''?'':'num1'}">${String(x).replace('-','−')}</div>`).join('')}<img src="img/robo-frente.png" alt="robô"></div>
      <div class="ctrl"><p class="desafio">Programe o robô para se deslocar para<b>${e.txt}</b></p><div class="cmds"></div><div class="prog" aria-label="sequência de setas"></div><div class="linha"><button class="btn l" data-v>Verificar</button><button class="btn c" data-a>Apagar</button><button class="btn c" data-l>Limpar</button></div></div></div>`);pal.append(box);
    const img=box.querySelector('img'),P=box.querySelector('.prog'),ver=box.querySelector('[data-v]'),casas=box.querySelectorAll('.grade div'),poe=k=>{img.style.left=8+k%N*(t+4)+'px';img.style.top=8+(k/N|0)*(t+4)+'px'};poe(T.s);
    const mostra=()=>{P.innerHTML='';fila.forEach((d,i)=>{const b=$h(`<button aria-label="${DD[d][3]}, tirar" title="Clique para tirar">${DD[d][2]}</button>`);b.onclick=()=>{if(!anda){fila.splice(i,1);Som.pop();mostra()}};P.append(b)})};
    const add=d=>{if(anda||fila.length>=24)return;fila.push(d);Som.pop();mostra()};
    for(const d of'RLUD'){const b=$h(`<button class="cmd s${d}" aria-label="${DD[d][3]}">${DD[d][2]}</button>`);b.onclick=()=>add(d);box.querySelector('.cmds').append(b)}
    box.querySelector('[data-a]').onclick=()=>{if(!anda){fila.pop();mostra()}};box.querySelector('[data-l]').onclick=()=>{if(!anda){fila=[];mostra()}};
    pal.tecla=e=>{const d={ArrowRight:'R',ArrowLeft:'L',ArrowUp:'U',ArrowDown:'D'}[e.key];if(d){e.preventDefault();add(d)}else if(e.key=='Backspace'){if(!anda){fila.pop();mostra()}}};
    ver.onclick=async()=>{if(anda)return;if(!fila.length){Som.ops();Voz.fala('Primeiro escolha as setas!');return}anda=true;ver.disabled=true;let k=T.s,mal='';poe(k);await espera(250);
      for(let i=0;i<fila.length;i++){if(!viva())return;[...P.children].forEach((b,j)=>b.classList.toggle('x',j==i));const n=passo(k,fila[i]);if(n<0){treme(img);mal='Opa, saí da grade! Mude uma seta.';break}
        k=n;poe(k);Som.pop();await espera(360);if(!viva())return;if(T.g[k]==='b'){casas[k].textContent='💥';mal='Cuidado com a bomba! Procure outro caminho.';break}}
      if(!mal&&k==T.f){casas[k].classList.add('achou');const g=tent?5:10;pontos+=g;if(!tent)prim++;Som.ok();Robo.pula();pal.querySelector('.placar span').textContent=`⭐ ${pontos} pontos`;Voz.fala(['Muito bem!','Isso mesmo!','Você acertou!','Que legal!'][Math.random()*4|0]);await espera(1500);if(viva())rod<10?rodada():resumo();return}
      tent++;Som.ops();treme(P);Voz.fala(mal||(T.g[k]===''?'O robô precisa parar em cima da resposta!':'Essa não é a resposta. Faça a conta de novo!'));await espera(1500);if(!viva())return;casas.forEach((q,j)=>{if(T.g[j]==='b')q.textContent='💣'});[...P.children].forEach(b=>b.classList.remove('x'));poe(T.s);anda=false;ver.disabled=false};
    mostra()}
  function resumo(){pal.tecla=null;(Dados.matFeitos=Dados.matFeitos||{});const l=Dados.matFeitos[Dados.atual]=Dados.matFeitos[Dados.atual]||[];l.unshift({q:Date.now(),pontos,prim,cfg:nome(c)});l.length=Math.min(l.length,20);salva();Som.festa();Robo.pula();chuva();
    pal.innerHTML=`<div class="fimmat"><div class="big">🏆</div><h2>10 rodadas completas!</h2><p><b>${pontos}</b> pontos de 100</p><p><b>${prim}</b> de 10 acertos de primeira</p><p class="cf">${nome(c)}</p><button class="btn l">Jogar mais 10 rodadas</button></div>`;Voz.fala('Parabéns! Você completou as dez rodadas!');
    pal.querySelector('.btn').onclick=()=>{rod=pontos=prim=0;feitas=feitas.slice(-1);Som.pop();rodada()}}
  addEventListener('keydown',e=>{if(!$('#janela').open)pal.tecla?.(e)},{signal:sinal});rodada()}

/* configuração na prancheta */
function painelMat(){const c=cfg(),u=(Dados.matFeitos||{})[pAluno]||[];const d=$h(`<section class="cfgmat"><h2>🤖 Robô Matemático</h2><form class="linha"><label>Operação <select name="op">${Object.entries(OP).map(([k,[n,s]])=>`<option value="${k}" ${k==c.op?'selected':''}>${n} (${s})</option>`).join('')}</select></label><label>Do número <input name="min" type="number" min="0" max="1000" value="${c.min}" required></label><label>até <input name="max" type="number" min="1" max="1000" value="${c.max}" required></label><label class="neg"><input name="neg" type="checkbox" ${c.neg?'checked':''}> Permitir resultado negativo</label><button class="btn l">Salvar</button></form><p class="aviso" role="status"></p><p class="dicam">As 10 rodadas usam só esta operação e este intervalo. O resultado fica sempre dentro do intervalo e nenhum número da conta passa do maior.</p>${u.length?`<p class="dicam"><b>Últimas baterias:</b> ${u.slice(0,4).map(x=>`${new Date(x.q).toLocaleDateString('pt-BR')}: ${x.pontos} pontos, ${x.prim} de primeira (${x.cfg})`).join(' | ')}</p>`:''}</section>`);
  const f=d.querySelector('form'),av=d.querySelector('.aviso'),neg=()=>d.querySelector('.neg').hidden=f.op.value!='-';neg();f.op.onchange=neg;
  f.onsubmit=e=>{e.preventDefault();const n={op:f.op.value,min:+f.min.value,max:+f.max.value,neg:f.op.value=='-'&&f.neg.checked},er=erro(n);if(er){av.textContent='⚠️ '+er;return}Dados.mat=n;salva();av.textContent=`✅ Salvo: ${nome(n)}. Exemplo: ${conta(n,[]).txt}`};return d}
return{tela:tela0,painel:painelMat,cfg,nome,contas,conta,tabuleiro,caminho,passo,erro}})();
