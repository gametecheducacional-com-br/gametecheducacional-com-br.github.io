/* GERADORES DE FASES das aulas. O sorteio é sempre o mesmo para a mesma aula e fase,
   então a turma inteira vê o mesmo desafio e a professora pode preparar a aula antes. */
const Ger=(()=>{
const sorteio=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}
  const r=()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  r.i=(a,b)=>a+Math.floor(r()*(b-a+1));r.um=l=>l[Math.floor(r()*l.length)];
  r.mix=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l};
  r.tira=(l,n)=>r.mix(l).slice(0,n);return r};
const FASES=[0,1,2,3,4,5];
/* sorteia de novo quando duas perguntas da mesma fase saem iguais */
const cara=q=>JSON.stringify([q.v,q.p,q.o&&[...q.o].sort()]);
const seis=(ch,f)=>FASES.map(p=>{const r=sorteio(ch+'#'+p);let l;for(let t=0;t<40;t++){l=f(r,p);if(!Array.isArray(l)||new Set(l.map(cara)).size==l.length)return l}
  return l.filter((q,i)=>l.findIndex(z=>cara(z)==cara(q))==i)});
/* opções: a certa mais as erradas, sem repetir */
const ops=(r,certa,erradas,n)=>{const e=[...new Set(erradas.map(String))].filter(x=>x!=String(certa));const o=r.mix([String(certa),...r.tira(e,n-1)]);return{o,c:o.indexOf(String(certa))}};
const perto=(r,v,min=0)=>[v-2,v-1,v+1,v+2,v+3,v+10,v-10].filter(x=>x>=min);

/* grupos de figuras */
const GRUPOS={bichos:['🐶','🐱','🐰','🐸','🐵','🐷','🐮','🦁'],frutas:['🍎','🍌','🍇','🍓','🍊','🍉','🍍','🍐'],veiculos:['🚗','🚲','🚌','✈️','🚂','🚁','⛵','🚜'],roupas:['👕','👖','🧦','👟','🧢','👗','🧤','🧣'],
 musica:['🎸','🥁','🎺','🎻','🎹','🪘'],bolas:['⚽','🏀','🏈','🎾','🏐','⚾'],plantas:['🌻','🌷','🌹','🌵','🌳','🌴'],ceu:['🌞','🌙','⭐','🌈','☁️','⚡'],mar:['🐟','🐙','🦀','🐬','🐳','🦈'],escola:['✏️','📚','✂️','📏','🖍️','🎒'],tecno:['📱','💻','🎧','📷','🎮','📺'],
 cores:['{c-vm}','{c-az}','{c-am}','{c-vd}','{c-la}','{c-rx}'],formas:['{q-vd}','{t-la}','{e-am}','{c-az}','{q-rx}','{t-vm}'],luzes:['{l-1}','{l-0}'],telas:['{m-1}','{m-0}']};
const NOMEG={bichos:'🐶 Bichos',frutas:'🍎 Frutas',veiculos:'🚗 Transportes',roupas:'👕 Roupas',musica:'🎸 Instrumentos',bolas:'⚽ Bolas',plantas:'🌻 Plantas',ceu:'🌞 Céu',mar:'🐟 Do mar',escola:'✏️ Escola',tecno:'📱 Eletrônicos'};

function padrao(ch,id,tema){const L=GRUPOS[tema],duo=L.length<3;
  return seis(ch,(r,p)=>[...Array(p<2?2:3)].map(()=>{
    const dif=p+(id-4)*1.2,mod=duo?r.um([['a','b'],['a','a','b'],['a','b','b'],['a','a','b','b']].slice(0,2+Math.min(2,p>>1))):dif<1.5?['a','b']:dif<3?r.um([['a','a','b'],['a','b','b']]):dif<5?r.um([['a','b','c'],['a','a','b','b'],['a','b','b']]):r.um([['a','b','c','b'],['a','a','b','c'],['a','b','c','c'],['a','b','c']]);
    const f=r.tira(L,3),m={a:f[0],b:f[1],c:f[2]},tam=mod.length*2+(mod.length<3?r.i(0,1)+1:r.i(0,1)),s=[...Array(tam)].map((_,i)=>m[mod[i%mod.length]]);
    const vaga=p>=3&&tam>5?r.i(mod.length,tam-1):tam-1,certa=s[vaga],usa=[...new Set(s)];s[vaga]='?';
    return{v:s.join(' '),...ops(r,certa,[...usa,...(p>3&&f[2]?[f[2]]:[])],Math.min(3,usa.length+1))}}))}
function sequencia(ch,id){return seis(ch,(r,p)=>[0,1,2].map(()=>{const passo=r.um(id<7?[1,2]:id<9?[2,3,5,10]:[3,4,6,7,9]),desce=p>2&&r()<.5,n=5,a=desce?passo*n+r.i(1,9):r.i(1,9);
  const s=[...Array(n)].map((_,i)=>a+(desce?-1:1)*i*passo),v=p<2?n-1:r.i(2,n-1),c=s[v];s[v]='?';return{v:s.join(' '),...ops(r,c,perto(r,c),3)}}))}
function grupos(ch,id,pares){return seis(ch,(r,p)=>{const q=p<3||id<6?pares[p%pares.length]:[...pares[p%pares.length],r.um(['ceu','escola','bolas'].filter(x=>!pares[p%pares.length].includes(x)))],n=(q.length>2?2:id<5?2:3)+(p>3?1:0);
  return{cestos:q.map(g=>NOMEG[g]),itens:q.flatMap((g,k)=>r.tira(GRUPOS[g],n).map(t=>[t,k]))}})}
function intruso(ch,id,pares){return seis(ch,(r,p)=>[0,1,2].slice(0,p<2?2:3).map((_,i)=>{let[a,b]=pares[(p+i)%pares.length];if(r()<.5)[a,b]=[b,a];
  const x=r.um(GRUPOS[b]),o=r.mix([x,...r.tira(GRUPOS[a],p<2?2:p<4?3:4)]);return{p:'Qual não combina com os outros?',o,c:o.indexOf(x)}}))}
/* conta e diz se a frase é verdade */
function contar(ch,id){const N={'⭐':'estrelas','🍎':'maçãs','🐟':'peixes','🎈':'balões','🌷':'tulipas'};
  return seis(ch,(r,p)=>[0,1,2].map(()=>{const[a,b]=r.tira(Object.keys(N),2),max=(id<5?3:id<7?5:8)+(p>>1),n=r.i(1,max),m=p>1?r.i(1,Math.max(1,max-1)):0,v=r.mix([...Array(n).fill(a),...Array(m).fill(b)]).join(' '),sim=r()<.5;
    if(p>3&&n!=m){return{p:`Tem mais ${N[a]} do que ${N[b]}.`,v,o:['👍|Sim','👎|Não'],c:n>m?0:1}}
    const d=sim?n:n+(n>1&&r()<.5?-1:1);return{p:`Aqui tem ${d} ${d==1?N[a].replace('ões','ão').replace(/s$/,''):N[a]}.`,v,o:['👍|Sim','👎|Não'],c:sim?0:1}}))}
/* ordem dos números */
function ordena(ch,id){return seis(ch,(r,p)=>{const n=Math.min(6,(id<7?3:4)+(p>>1)),max=id<7?10+p*4:id<8?50+p*10:id<9?200:1000,s=new Set();while(s.size<n)s.add(r.i(1,max));
  return{passos:[...s].sort((a,b)=>a-b).map(x=>[`<b>${x}</b>`,''])}})}

/* ---------- robô na grade ---------- */
const DIR={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]};
const livre=(g,x,y)=>g[y]?.[x]&&g[y][x]!='#';
function menor(g,s){const v={[s]:null},f=[s];while(f.length){const[x,y]=f.shift();if(g[y][x]=='E'){let c='',k=[x,y];while(v[k]){c=v[k][1]+c;k=v[k][0]}return c}
  for(const d in DIR){const n=[x+DIR[d][0],y+DIR[d][1]];if(livre(g,...n)&&!(n in v)){v[n]=[[x,y],d];f.push(n)}}}return null}
const acha=(g,c)=>{for(let y=0;y<g.length;y++)for(let x=0;x<g[y].length;x++)if(g[y][x]==c)return[x,y]};
function grade(r,w,h,m){const g=[...Array(h)].map(()=>Array(w).fill('.')),c=r.mix([...Array(w*h)].map((_,i)=>[i%w,i/w|0]));c.slice(2,2+m).forEach(([x,y])=>g[y][x]='#');g[c[0][1]][c[0][0]]='R';g[c[1][1]][c[1][0]]='E';return g}
const tam=(id,p)=>({4:[[3,1],[3,2],[3,3],[3,3],[4,3],[4,3]],5:[[3,2],[3,3],[4,3],[4,3],[4,4],[5,4]],6:[[4,3],[4,3],[4,4],[5,4],[5,4],[5,5]],7:[[4,4],[5,4],[5,4],[5,5],[6,5],[6,5]]}[Math.min(7,id)][p]);
function robo(ch,id,k){return seis(ch,(r,p)=>{const[w,h]=tam(id,p),cheio=w*h*(id==4?.12:.18+.05*k),min=h==1?2:Math.min(w+h-3,2+p);
  for(let t=0;t<900;t++){const g=grade(r,w,h,h==1?0:Math.round(cheio)),c=menor(g,acha(g,'R'));if(c&&c.length>=min-(t>500))return{g:g.map(l=>l.join('')),sol:c}}throw ch})}
const anda=(g,c)=>{let[x,y]=acha(g,'R');for(const d of c){x+=DIR[d][0];y+=DIR[d][1];if(!livre(g,x,y))return'muro';if(g[y][x]=='E')return'ok'}return'longe'};
function defeito(ch,id,k){return robo(ch+'d',Math.max(5,Math.min(7,id)),k).map((n,p)=>{const r=sorteio(ch+'e'+p),c=[...n.sol];for(let t=0;t<200;t++){const e=[...c],i=r.i(0,c.length-1);e[i]=r.um([...'UDLR'].filter(x=>x!=c[i]));if(anda(n.g,e)!='ok')return{...n,ini:e.join('')}}throw ch})}
/* menor número de blocos: cada bloco é uma direção repetida até 6 vezes (v) ou até o muro (a) */
function blocosMin(g,modo){const s=acha(g,'R'),v={[s]:null},f=[s];while(f.length){const q=f.shift();
  for(const d in DIR){let[x,y]=q,n=0,ch=0;while(livre(g,x+DIR[d][0],y+DIR[d][1])&&(modo=='a'||n<6)){x+=DIR[d][0];y+=DIR[d][1];n++;if(g[y][x]=='E'){ch=1;break}if(modo=='v'&&!([x,y]in v)){v[[x,y]]=[q,d,n];f.push([x,y])}}
    if(ch||modo=='a'&&n&&!([x,y]in v)){v[[x,y]]=[q,d,n];f.push([x,y])}
    if(ch){const o=[];let k=[x,y];while(v[k]){o.unshift([v[k][1],v[k][2]]);k=v[k][0]}return o}}}return null}
function vezes(ch,id,k){return seis(ch,(r,p)=>{const w=Math.min(7,4+p+(k>1)),h=p<1?1:Math.min(6,2+p),q=p<1?1:p<3?2:p<5?3:4;
  for(let t=0;t<4000;t++){const g=grade(r,w,h,h==1?0:Math.round(w*h*.38)),o=blocosMin(g,'v');if(!o)continue;const passos=o.reduce((s,x)=>s+x[1],0);if((o.length==q||t>2500&&o.length>1)&&passos>=o.length+1+(p>2))return{g:g.map(l=>l.join('')),lim:o.length,sol:o.map(x=>x[0]+x[1]).join('')}}throw ch})}
function ate(ch,id,k){return seis(ch,(r,p)=>{const w=Math.min(8,5+(p>>1)),h=Math.min(6,3+(p>>1)),q=p<2?2:p<4?3:4;
  for(let t=0;t<6000;t++){const g=grade(r,w,h,Math.round(w*h*.27)),o=blocosMin(g,'a');if(o&&(o.length==q||t>4000&&o.length>1)&&o.reduce((s,x)=>s+x[1],0)>o.length+1)return{g:g.map(l=>l.join('')),lim:o.length+(p<1),sol:o.map(x=>x[0]+'*').join('')}}throw ch})}

/* ---------- abelhinha: repita e se... senão ---------- */
/* programa: 'F' 'E' 'D' (frente, virar à esquerda, virar à direita), {n,c} repita, {q,a,b} se... senão */
const GIRO=[[0,-1],[1,0],[0,1],[-1,0]];
function*roda(prog,m){let[x,y]=m.s,d=m.d,passos=0;const g=m.g,chao=()=>g[y][x],muro=()=>!livre(g,x+GIRO[d][0],y+GIRO[d][1]);
  function*faz(l){for(const b of l){if(++passos>400)return'cansou';
    if(b=='F'||b.t=='F'){if(muro()){yield{x,y,d,b,ev:'muro'};return'muro'}x+=GIRO[d][0];y+=GIRO[d][1];yield{x,y,d,b};if(chao()=='E')return'ok'}
    else if(b=='E'||b=='D'||b.t){const g0=b.t||b;d=(d+(g0=='D'?1:3))%4;yield{x,y,d,b}}
    else if(b.c){for(let i=0;i<(b.n||99);i++){yield{x,y,d,b,volta:i+1};const e=yield*faz(b.c);if(e)return e;if(!b.c.length)break}}
    else{const sim=b.q=='muro'?muro():b.q=='azul'?chao()=='A':chao()=='P';yield{x,y,d,b,sim};const e=yield*faz(sim?b.a:b.b);if(e)return e}}}
  return(yield*faz(prog))||'longe'}
const corre=(prog,m)=>{const it=roda(prog,m);let s;const cam=[[...m.s]];while(!(s=it.next()).done)if(s.value.b=='F'&&!s.value.ev)cam.push([s.value.x,s.value.y]);return{fim:s.value,cam}};
const conta=l=>l.reduce((s,b)=>s+1+(b.c?conta(b.c):0)+(b.a?conta(b.a)+conta(b.b):0),0);
/* desenha a grade em volta do caminho que o programa certo faz; cada casa só pode ser visitada uma vez */
function mundo(r,cam,d,cores,aberto,W=7,H=6){const xs=cam.map(c=>c[0]),ys=cam.map(c=>c[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0+1,h=Math.max(...ys)-y0+1;
  if(w>W||h>H||new Set(cam.map(String)).size!=cam.length)return null;const g=[...Array(h)].map(()=>[...Array(w)].map(()=>r()<aberto?'.':'#'));
  cam.forEach(([x,y],i)=>g[y-y0][x-x0]=i==cam.length-1?'E':cores?.[i]||'.');return{g:g.map(l=>l.join('')),s:[cam[0][0]-x0,cam[0][1]-y0],d}}
const livreTudo={get:(_,y)=>new Proxy({},{get:()=>'.'})};
const solto=(prog,d)=>corre(prog,{g:new Proxy({},livreTudo),s:[50,50],d});
function repita(ch,id,k){return seis(ch,(r,p)=>{const forte=id>=9&&p>=3||id==8&&p==5;
  for(let t=0;t<9000;t++){const d=r.i(0,3);let prog;
    if(p==0)prog=[{n:r.i(3,5),c:['F']}];
    else if(p==1)prog=[{n:r.i(2,4),c:['F']},r.um(['E','D']),{n:r.i(2,4),c:['F']}];
    else if(forte){const a=r.um(['E','D']),b=a=='E'?'D':'E';const c=r.mix([{n:r.i(2,3),c:['F']},a,'F',b]),j=c.map(x=>x.c?'F':x).join('');if(/ED|DE/.test(j+j[0]))continue;prog=[{n:r.i(2,3),c}]}
    else{const n=r.i(3,Math.min(5,3+p)),c=[...Array(n)].map(()=>r.um(['F','F','E','D']));if(!c.includes('F')||!c.some(x=>x!='F')||/ED|DE|EE|DD/.test(c.join('')+c[0]))continue;prog=[...(p>3&&r()<.6?['F']:[]),{n:r.i(2,p>3?4:3),c}]}
    const{cam}=solto(prog,d);if(cam.length<4+(p>1)+(p>3))continue;const m=mundo(r,cam,d,null,p<2?.15:.12);if(!m)continue;if(corre(prog,m).fim!='ok')continue;
    const b=conta(prog);if(p>1&&cam.length<=b-1)continue;return{...m,sol:prog,lim:b+(p<4&&id<10?1:0),tem:['n'],dica:forte?'Coloque um repita dentro do outro!':p<2?'Coloque o avançar dentro do repita!':'Descubra o pedacinho do caminho que se repete!'}}throw ch})}
function condicao(ch,id,k){return seis(ch,(r,p)=>{const tipo=k%3==0?(p<3?'muro':'azul'):k%3==1?(p<3?'azul':'dois'):(p<2?'muro':'dois');
  for(let t=0;t<20000;t++){const d=r.i(0,3),X=r.um(['E','D']),Y=X=='E'?'D':'E',seg=tipo=='dois'?r.i(3,4+(p>3)):r.i(2,Math.min(4,2+(p>>1))),cam=[[50,50]],cor={},quina=[];let a=d;
    for(let s=0;s<seg;s++){const n=r.i(tipo=='muro'||s?1:2,4);for(let i=0;i<n;i++){const[x,y]=cam.at(-1);cam.push([x+GIRO[a][0],y+GIRO[a][1]])}
      if(s<seg-1){const v=tipo=='dois'?r.um([X,Y]):X;quina.push([cam.length-1,a]);if(tipo!='muro')cor[cam.length-1]=v==X?'A':'P';a=(a+(v=='D'?1:3))%4}}
    if(cam.length<5+(p>>1))continue;if(tipo=='dois'&&!(Object.values(cor).includes('A')&&Object.values(cor).includes('P')))continue;
    const m=mundo(r,cam,d,cor,tipo=='muro'?0:.3);if(!m)continue;
    const prog=tipo=='muro'?[{n:0,c:[{q:'muro',a:[X],b:['F']}]}]:tipo=='azul'?[{n:0,c:[{q:'azul',a:[X],b:[]},'F']}]:[{n:0,c:[{q:'azul',a:[X],b:[]},{q:'rosa',a:[Y],b:[]},'F']}];
    if(corre(prog,m).fim!='ok')continue;
    return{...m,sol:prog,lim:conta(prog)+(p<3&&id<10?1:0),ate:1,tem:['n','s'],qs:tipo=='muro'?['muro']:tipo=='azul'?['azul']:['azul','rosa'],dica:tipo=='muro'?'Se tem muro na frente, vire. Senão, avance!':tipo=='azul'?'Se o chão é azul, vire. Depois avance!':'O azul manda virar para um lado e o rosa para o outro!'}}throw ch})}

/* ---------- lógica e números ---------- */
const CORN={az:['Azul','azul'],vm:['Vermelho','vermelho'],am:['Amarelo','amarelo'],vd:['Verde','verde']},FORN={c:'círculo',q:'quadrado',t:'triângulo',e:'estrela'};
function filtro(ch,id,k){return seis(ch,(r,p)=>{const[c1,c2]=r.tira(Object.keys(CORN),2),[f1,f2]=r.tira(Object.keys(FORN),2),N=x=>CORN[x][1],F=x=>FORN[x],up=s=>s[0].toUpperCase()+s.slice(1);
  const simples=[[up(N(c1)),(c,f)=>c==c1],[up(F(f1)),(c,f)=>f==f1]],medio=[[`${up(N(c1))} E ${F(f1)}`,(c,f)=>c==c1&&f==f1],[`${up(N(c1))} OU ${N(c2)}`,(c,f)=>c==c1||c==c2],[`NÃO ${N(c1)}`,(c,f)=>c!=c1],[`NÃO ${F(f1)}`,(c,f)=>f!=f1]],
   duro=[[`${up(N(c1))} OU ${F(f1)}`,(c,f)=>c==c1||f==f1],[`${up(N(c1))} E NÃO ${F(f1)}`,(c,f)=>c==c1&&f!=f1],[`(${up(N(c1))} OU ${N(c2)}) E NÃO ${F(f1)}`,(c,f)=>(c==c1||c==c2)&&f!=f1],[`${up(F(f1))} E NÃO ${N(c1)}`,(c,f)=>f==f1&&c!=c1],[`NÃO ${N(c1)} E NÃO ${F(f1)}`,(c,f)=>c!=c1&&f!=f1]];
  const nv=id<7?simples:id<9?(p<3?medio:p<5?[...medio,...duro.slice(0,2)]:duro):(p<2?medio:duro),[regra,ok]=nv[(p+k)%nv.length];
  const todos=r.mix(Object.keys(CORN).flatMap(c=>Object.keys(FORN).map(f=>[c,f]))),n=(id<5?4:5)+(p>2?1:0)+(p>4&&id>6?2:0),s=todos.filter(x=>ok(...x)).slice(0,Math.max(2,Math.round(n*.45))),q=todos.filter(x=>!ok(...x));
  /* os errados mais parecidos vêm primeiro */
  q.sort((a,b)=>((b[0]==c1)+(b[1]==f1))-((a[0]==c1)+(a[1]==f1)));
  return{regra,itens:r.mix([...s,...q.slice(0,n-s.length)]).map(([c,f])=>[`{${f}-${c}}`,'',ok(c,f)?1:0])}})}
function maquina(ch,id){return seis(ch,(r,p)=>[0,1,2].map(()=>{const a=r.i(1,id<7?6:12),b=r.i(1,id<7?4:9),t=id<7?(p<3?'+':'-'):id<9?r.um(['+','-','x']):r.um(['x','2']);
  if(id>=8&&p>3){const m=r.i(2,5),x=r.i(2,4),y=x+r.i(1,3),o=[`multiplica por ${m}`,`soma ${x*m-x}`,`soma ${m}`];return{v:`Entra ${x} e sai ${x*m}. Entra ${y} e sai ${y*m}.`,p:'O que a máquina faz?',...ops(r,o[0],o.slice(1),3)}}
  const e=t=='-'?a+b:a,m=r.i(2,5),v=t=='+'?e+b:t=='-'?e-b:t=='x'?e*m:e*m+b,txt=t=='+'?`soma ${b}`:t=='-'?`tira ${b}`:t=='x'?`multiplica por ${m}`:`multiplica por ${m} e depois soma ${b}`;
  return{v:`${e} ➜ ⚙️ ➜ ?`,p:`A máquina ${txt}. Entrou ${e}. O que sai?`,...ops(r,v,perto(r,v),3)}}))}
function seEntao(ch,id){return seis(ch,(r,p)=>[0,1,2].slice(0,p<1?2:3).map((_,i)=>{const t=(p+i)%6,L=r.i(5,20),N=r.um([L-3,L-1,L,L+1,L+4]);
  if(t==0)return{v:`SE pontos ≥ ${L} ENTÃO medalha de ouro SENÃO medalha de prata`,p:`A equipe fez ${N} pontos.`,o:['🥇|Ouro','🥈|Prata'],c:N>=L?0:1};
  if(t==1){const g=r.um([14,18,22,27,31]),l=r.um([20,25]);return{v:`SE a temperatura > ${l} ENTÃO ligue o ventilador SENÃO pegue o casaco`,p:`Agora faz ${g} graus.`,o:['🌀|Ventilador','🧥|Casaco'],c:g>l?0:1}}
  if(t==2){const n=r.i(4,19),k=r.i(1,4),v=n%2?n+k:n/2;return{v:`SE o número é par ENTÃO divida por 2 SENÃO some ${k}`,p:`O número é ${n}. Qual é o resultado?`,...ops(r,v,[n+k,Math.floor(n/2),n*2,n+k+1],3)}}
  if(t==3){const v=r()<.5;return{v:'SE a bateria está fraca ENTÃO vá para a tomada SENÃO continue o trabalho',p:v?'A bateria está em 5 por cento.':'A bateria está cheia.',o:['🔌|Tomada','🧹|Trabalho'],c:v?0:1}}
  if(t==4){const n=r.i(3,16);return{v:'SE idade < 5 ENTÃO grátis SENÃO SE idade < 12 ENTÃO meia SENÃO inteira',p:`A pessoa tem ${n} anos.`,o:['Grátis','Meia','Inteira'],c:n<5?0:n<12?1:2}}
  const a=r()<.5,b=r()<.5;return{v:'SE está chovendo E é dia de aula ENTÃO vá de ônibus SENÃO vá de bicicleta',p:`${a?'Está chovendo':'Não está chovendo'} e ${b?'é dia de aula':'é domingo'}.`,o:['🚌|Ônibus','🚲|Bicicleta'],c:a&&b?0:1}}))}
function laco(ch){return seis(ch,(r,p)=>[0,1,2].slice(0,p<2?2:3).map(()=>{const a=r.i(1,5),n=r.i(2,3+(p>2)),b=r.i(2,5);
  if(p<2||p==3){const v=a+n*b;return{v:`x começa em ${a}. REPITA ${n} vezes: x = x + ${b}`,p:'Quanto vale x no final?',...ops(r,v,[a+b,v-b,v+b,v+1,n*b],3)}}
  if(p==2){const v=a*2**n;return{v:`x começa em ${a}. REPITA ${n} vezes: x = x × 2`,p:'Quanto vale x no final?',...ops(r,v,[a*2*n,v/2,v*2,a+2*n],3)}}
  if(p==4){const c=b*10,t=c*r.i(2,6);return{v:`REPITA ATÉ a caixa encher: coloque ${c} blocos`,p:`Na caixa cabem ${t} blocos. Quantas vezes repete?`,...ops(r,t/c,[t/c-1,t/c+1,t/c+2,c],3)}}
  const m=r.i(2,4),v=n*m;return{v:`REPITA ${n} vezes: (REPITA ${m} vezes: bata uma palma)`,p:'Quantas palmas ao todo?',...ops(r,v,[n+m,v-1,v+n,m],3)}}))}
function filaPilha(ch){const G=['Ana','Beto','Caio','Duda','Eva','Gil'],C=['azul','verde','rosa','amarelo','roxo'];
  return seis(ch,(r,p)=>[0,1,2].map((_,i)=>{const n=3+(p>3),fila=(p+i)%2==0;if(p<3){const l=r.tira(fila?G:C,n);return{p:fila?`Na fila chegaram ${l.slice(0,-1).join(', ')} e ${l.at(-1)}, nesta ordem. Quem sai primeiro?`:`Empilhei os pratos ${l.slice(0,-1).join(', ')} e ${l.at(-1)}, nesta ordem. Qual eu tiro primeiro?`,o:l,c:fila?0:n-1}}
    const l=[],t=[];let q=1;for(let k=0;k<n+2;k++){if(l.length>1&&r()<.4){fila?l.shift():l.pop();t.push('sai um')}else{l.push(q);t.push('entra '+q);q++}}return{p:`${fila?'Fila':'Pilha'}: ${t.join(', ')}. Quem é o próximo a sair?`,...ops(r,fila?l[0]:l.at(-1),[...Array(q-1)].map((_,i)=>i+1),3)}}))}
const MAPAS=[{nos:[[80,180],[300,70],[300,290],[520,180]],ar:[[0,1],[1,3],[0,2],[2,3],[1,2]]},{nos:[[70,180],[230,60],[230,300],[400,180],[545,180]],ar:[[0,1],[0,2],[1,3],[2,3],[3,4],[1,4],[1,2]]},{nos:[[60,180],[200,60],[200,300],[340,180],[450,60],[450,300],[560,180]],ar:[[0,1],[0,2],[1,3],[2,3],[1,4],[3,4],[3,5],[2,5],[4,6],[5,6]]}];
function mapa(ch,id,figs){return seis(ch,(r,p)=>{const m=MAPAS[p>>1],n=m.nos.length,e=[figs[0],...r.tira(figs.slice(2),n-2),figs[1]];return{nos:m.nos.map((c,i)=>[...c,e[i]]),ar:m.ar.map(a=>[...a,r.i(1,3+p+(id>9?2:0))]),de:0,ate:n-1}})}
function tesouro(ch,id){return seis(ch,(r,p)=>{const w=Math.min(id<7?5:7,3+p),h=Math.min(id<7?4:6,3+(p>>1)),c=r.tira([...Array(w*h)].map((_,i)=>[i%w,i/w|0]),p<2?3:4);return{w,h,alvos:c.map(([x,y])=>[x,y,r.um(['💎','🗝️','👑','🪙','🏺','🧭'])])}})}
function eco(ch,id){return seis(ch,(r,p)=>({q:id<6&&p<3?3:4,seq:[...Array(2+(p>>(id<6?1:0))+(id>5?1:0))].map(()=>r.i(0,id<6&&p<3?2:3))}))}

/* ---------- mundo digital ---------- */
const PAL=[[],[],[],['🐂|BOI','🌞|SOL','🍇|UVA','🥚|OVO','👁️|OLHO'],['🐱|GATO','🦆|PATO','🎂|BOLO','🐸|SAPO','🏠|CASA','🎲|DADO','🌙|LUA','🍐|PERA','🐺|LOBO','🥁|SOM'],['🖱️|MOUSE','📺|TELA','🤖|ROBO','🔌|FIO','🌐|REDE','📷|FOTO','🎵|MUSICA','💾|SALVAR'],['⌨️|TECLADO','🖥️|MONITOR','📁|ARQUIVO','🔑|SENHA','📱|CELULAR','🧩|CODIGO','🔋|BATERIA','🎮|JOGO']];
const LETRAS='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
function digita(ch,id,k){return seis(ch,(r,p)=>{if(id==4||id==5&&p<2&&!k)return{palavras:[...Array(3+(p>2))].map(()=>['🔤',r.um([...LETRAS])])};const nv=id==5?(p<3?3:4):id==6?(p<3?4:5):id==7?(p<2?4:p<4?5:6):6;return{palavras:r.tira(PAL[nv],p<3?2:3).map(x=>x.split('|'))}})}
const FIGC=['🍎','⭐','🐟','🌙','🌞','🍀','🎈','🚗','🐱','🎵','🌷','⚽'],MSG={4:['BOLA','GATO','SAPO','LUA','CASA','DADO','PATO','LOBO','BOLO','TELA'],6:['MOUSE','ROBO','REDE','TECLA','SENHA','CODIGO','JOGO','DADOS'],8:['PIXEL','BINARIO','INTERNET','ARQUIVO','PROGRAMA','MEMORIA','NUVEM','TECLADO','MONITOR','ALGORITMO'].filter(x=>new Set(x).size<8)};
function codigo(ch,id,modo){return seis(ch,(r,p)=>{const L=MSG[id<7?(p<3?4:6):id<9?(p<2?4:6):(p<2?6:8)],msg=L[(p+r.i(0,1)*3+(modo.length))%L.length],let0=[...new Set(msg)],extra=r.tira([...LETRAS].filter(x=>!let0.includes(x)),Math.min(2,8-let0.length)),todas=[...let0,...extra].sort(),d=r.i(1,3);
  const f=r.tira(FIGC,todas.length),chave={};todas.forEach((l,i)=>{const n=LETRAS.indexOf(l);chave[modo=='figura'?f[i]:modo=='numero'?String(n+1).padStart(2,'0'):modo=='binario'?(n+1).toString(2).padStart(5,'0'):LETRAS[(n+d)%26]]=l});return{chave,msg}})}
function dados(ch,id,k){const T=[['fruta','🍎','🍌','🍇'],['bicho','🐶','🐱','🐰'],['esporte','⚽','🏀','🏐'],['transporte','🚌','🚲','🚗']];
  return seis(ch,(r,p)=>{const t=T[(p+k)%4],max=id<8?5:8,q=r.tira([...Array(max)].map((_,i)=>i+1),3),f=t.slice(1),v=f.map((e,i)=>e.repeat(q[i])).join(' · '),mx=q.indexOf(Math.max(...q)),mn=q.indexOf(Math.min(...q)),x=r.i(0,2),y=(x+1)%3,to=q[0]+q[1]+q[2];
    const Q=[{v,p:`Votação: ${t[0]} preferido da turma. Qual ganhou?`.replace('fruta preferido','fruta preferida'),o:f,c:mx},{v,p:'Qual teve menos votos?',o:f,c:mn},{v,p:`Quantos votos teve ${f[x]}?`,...ops(r,q[x],perto(r,q[x],1),3)}],
     D=[{v,p:'Quantos votos ao todo?',...ops(r,to,perto(r,to,1),3)},{v,p:`Quantos votos a mais ${f[q[x]>q[y]?x:y]} teve do que ${f[q[x]>q[y]?y:x]}?`,...ops(r,Math.abs(q[x]-q[y]),perto(r,Math.abs(q[x]-q[y]),0),3)}];
    return id<7||p<2?Q:id<9?[Q[p%3],D[0],...(p>3?[D[1]]:[])]:[Q[2],...D]})}
function telaPix(ch,id){return seis(ch,(r,p)=>[0,1].map(()=>{if(id<7){const n=r.i(2,4+p),m=r.i(1,4),c=r.tira(['az','vm','am','vd'],2),l=r.mix([...Array(n).fill(`{q-${c[0]}}`),...Array(m).fill(`{q-${c[1]}}`)]);return{v:l.join(' '),p:`Quantos pixels da cor ${CORN[c[0]][1].replace('vermelho','vermelha').replace('amarelo','amarela')} aparecem?`,...ops(r,n,perto(r,n,1),3)}}
  const a=r.i(2,id<9?5:10),b=r.i(3,id<9?6:12);return{v:'🖥️',p:`Uma telinha tem ${a} linhas com ${b} pixels em cada linha. Quantos pixels ela tem?`,...ops(r,a*b,[a+b,a*b+a,a*b-b,a*b+1],3)}}))}
function unidades(ch){const U=[['1 bit','1 byte','1 quilobyte'],['1 quilobyte','1 megabyte','1 gigabyte'],['1 megabyte','1 gigabyte','1 terabyte'],['1 byte','1 megabyte','1 terabyte']];
  return seis(ch,(r,p)=>{const u=U[p%4],o=r.mix(u),n=r.i(2,3+p*2),q=r.i(2,9);return[{p:'Qual guarda mais informação?',o,c:o.indexOf(u[2])},{p:`1 byte tem 8 bits. Quantos bits há em ${n} bytes?`,...ops(r,n*8,[n+8,n*8+8,n*8-8,n*10],3)},...(p>2?[{p:`Uma música tem ${q} megabytes. Quanto ocupam 10 músicas?`,...ops(r,`${q*10} megabytes`,[`${q+10} megabytes`,`${q} megabytes`,`${q*100} megabytes`],3)}]:[])]})}
function binario(ch,id,k){return seis(ch,(r,p)=>{const bits=(id<9?3:4)+(p>2?1:0)+(id>9&&p>4?1:0);return{bits,alvos:r.tira([...Array(2**bits-1)].map((_,i)=>i+1).filter(x=>x>2),p<2?2:3)}})}

/* desenhos de quadradinhos: feitos à mão, monstrinhos e mosaicos */
const ARTE={p:[['.v.v','vvvv','vvvv','.vv.'],['..g..','.ggg.','ggggg','..n..','..n..'],['.a.a.','aaaaa','apapa','aaaaa','.a.a.'],['mm.mm','mpmpm','mmmmm','.mvm.','.mmm.'],['..c..','.ccc.','ccccc','c.c.c','..l..'],['k...k','kk.kk','kkpkk','kk.kk','k...k']],
 m:[['.kk.kk.','kkkkkkk','kkkkkkk','.kkkkk.','..kkk..','...k...'],['..mm..','.mmmm.','mpmmpm','mmmmmm','.mvvm.','..mm..'],['l....l','llllll','lpllpl','llkkll','.llll.','..ll..'],['..nn..','.gggg.','gggggg','gggggg','.gggg.','..gg..'],['.aaaa.','accccc','aaaaaa','aaaaaa','.aaaa.','.a..a.'],['..vv..','.vmmv.','vmccmv','vmccmv','.vmmv.','..vv..']],
 g:[['..cccc..','.cccccc.','cpccccpc','cccccccc','cckkkkcc','.cccccc.','..c..c..'],['...ll...','..llll..','.llllll.','llpllpll','llllllll','.l.ll.l.','l.l..l.l'],['.rr..rr.','rrrrrrrr','rkkrrkkr','rrrpprrr','.rrpprr.','..rppr..'],['...mm...','..mmmm..','mmmmmmmm','.mpmmpm.','.mmmmmm.','.mm..mm.','.m....m.'],['..aaaa..','.accccA.'.toLowerCase(),'aaaaaaaa','avaaaava','aaaaaaaa','.pp..pp.'],['.gg..gg.','gpggggpg','gggggggg','gvvvvvvg','.gggggg.','.g.gg.g.','gg....gg']]};
function desenhos(ch,id,k){const T=id<6?'p':id<8?'m':'g';if(k==0)return ARTE[T].map(m=>({m}));
  return seis(ch,(r,p)=>{const W={p:4,m:6,g:8}[T]+(T=='p'&&p>3?1:0),H={p:3,m:5,g:6}[T]+(p>2?1:0),c=r.tira(['a','v','m','g','l','r','k','c'],3),m=[...Array(H)].map(()=>Array(W).fill('.'));
    if(k==1)for(let t=0;t<50;t++){for(let y=0;y<H;y++)for(let x=0;x<Math.ceil(W/2);x++)m[y][x]=m[y][W-1-x]=r()<.62?(p>2&&r()<.3?c[1]:c[0]):'.';if(T!='p'){m[1][1]=m[1][W-2]='p'}if(m.flat().filter(x=>x!='.').length>W*H*.45&&m.flat().some(x=>x=='.'))break}
    else{const t=p%6;m.forEach((l,y)=>l.forEach((_,x)=>{const o=x,q=y;l[x]=t==0?((o+q)%2?c[0]:'.'):t==1?[c[0],c[1]][q%2]:t==2?((o+q)%3==0?c[0]:(o+q)%3==1?c[1]:'.'):t==3?(Math.min(o,q,W-1-o,H-1-q)%2?c[0]:c[1]):t==4?((o+q*2)%3==0?c[0]:'.'):((o%2&&q%2)?c[1]:(o%2==q%2)?c[0]:'.')}))}
    return{m:m.map(l=>l.join(''))}})}
function pares(ch,banco,id){return seis(ch,(r,p)=>{const n=Math.min(banco.length,3+(p>1)+(p>3&&id>4)+(p>4&&id>6)),s=r.mix(banco),l=[];for(let i=0;l.length<n&&i<s.length;i++){if(!l.some(q=>q[1]==s[i][1]||q[0]==s[i][0]))l.push(s[i])}return{pares:l}})}

/* um tema com duas listas (A e B) vira 6 fases diferentes */
function tema(ch,id,[A,B,a,b]){const op=t=>t.replace(/^([\p{Extended_Pictographic}\uFE0F\u200D]+) /u,'$1|'),sem=t=>t.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D]+ /u,''),so=t=>/^[\p{Extended_Pictographic}\uFE0F\u200D]+$/u.test(t),n0=sem(A);
  const sep=(r,n)=>({j:{tipo:'separar'},d:{cestos:[A,B],itens:[...r.tira(a,n).map(x=>[x,0]),...r.tira(b,n).map(x=>[x,1])]}});
  const esc=(r,n,e)=>{const s=r.mix(a),q=r.mix(b);return{j:{tipo:'escolha'},d:[...Array(n)].map((_,i)=>{const inv=e>1&&i==1,[C,E,nome]=inv?[q,s,sem(B)]:[s,q,n0],o=r.mix([C[i],...[0,1].slice(0,e).map(z=>E[(i*e+z)%E.length])]);return{p:`Qual combina com “${nome}”?`,o:o.map(op),c:o.indexOf(C[i])}})}};
  const juiz=(r,n)=>{const l=r.mix([...r.tira(a,2).map(x=>[x,0]),...r.tira(b,2).map(x=>[x,1])]).slice(0,n);return{j:{tipo:'escolha',fixo:1},d:l.map(([t,c])=>so(t)?{p:'E este aqui?',v:t,o:[A,B].map(op),c}:{p:sem(t),...(t!=sem(t)?{v:t.split(' ')[0]}:{}),o:[A,B].map(op),c})}};
  const sel=(r,x,y)=>({j:{tipo:'selecionar'},d:{regra:n0,itens:r.mix([...r.tira(a,x).map(t=>[t,1]),...r.tira(b,y).map(t=>[t,0])]).map(([t,c])=>{const m=op(t).split('|');return m[1]?[m[0],m[1],c]:[t,'',c]})}});
  return seis(ch,(r,p)=>p==0?esc(r,2,1):p==1?sep(r,2):p==2?juiz(r,3):p==3?sel(r,id<5?2:3,2):p==4?esc(r,3,2):sep(r,3))}
return{sorteio,padrao,sequencia,grupos,intruso,contar,ordena,robo,defeito,vezes,ate,repita,condicao,filtro,maquina,seEntao,laco,filaPilha,mapa,tesouro,eco,digita,codigo,dados,telaPix,unidades,binario,desenhos,pares,tema,roda,corre,conta,anda,menor,seis,GIRO}})();
