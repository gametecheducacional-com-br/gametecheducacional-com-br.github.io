/* TELAS, NAVEGAÇÃO, ROBÔ, PORTA E PRANCHETA */
let Dados={alunos:[],atual:'turma',prog:{},voz:true};
try{Object.assign(Dados,JSON.parse(localStorage.jogosComputacao||'{}'))}catch(e){}
const salva=()=>{try{localStorage.jogosComputacao=JSON.stringify(Dados)}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const $=s=>document.querySelector(s);
const IDADES=[[4,'Infantil'],[5,'Infantil'],[6,'1º ano'],[7,'2º ano'],[8,'3º ano'],[9,'4º ano'],[10,'5º ano']];
const nomeIdade=i=>i==10?'10 e 11 anos':i+' anos';
JOGOS[11]=JOGOS[10]; /* por enquanto, 11 anos usa os jogos do 5º ano */
const nomeAluno=()=>Dados.alunos.find(a=>a.id==Dados.atual)?.nome||'Turma toda';
const reg=(jid,aluno=Dados.atual)=>((Dados.prog[aluno]=Dados.prog[aluno]||{})[jid]=Dados.prog[aluno][jid]||{});
const ver=(jid,aluno=Dados.atual)=>Dados.prog[aluno]?.[jid]||{};
/* ventinho brilhante que o robô solta para flutuar, e luzes que sobem e descem nas bordas dos cartões */
const JATO=`<div class="jato" aria-hidden="true"><i></i><i></i><i></i>${[...Array(12)].map((_,k)=>`<b style="left:${28+(k*37)%44}%;--x:${((k*53)%70)-35}%;animation-delay:${-k*.17}s;animation-duration:${1.5+k%4*.25}s"></b>`).join('')}</div>`;
const LEDS0=`<svg class="led0" viewBox="0 0 200 306" preserveAspectRatio="none" aria-hidden="true">${['g','g v',"",'v'].map(c=>`<path class="${c}" pathLength="100" d="${c.includes('v')?'M100 7H168Q193 7 193 34V272Q193 299 168 299H100':'M100 7H32Q7 7 7 34V272Q7 299 32 299H100'}"/>`).join('')}</svg>`;
const Robo=(()=>{let pose='frente',ab=0,ult='',chegada=Promise.resolve();const nomes={frente:['frente','meia','fala'],ola:['corpo','corpo-meia','corpo-fala'],lado:['lado','lado','lado'],'45':['frente','frente','frente']};
  const imagens=l=>l.map(n=>`<img data-n="robo-${n}" src="img/robo-${n}.png" alt="">`).join('');
  const des=()=>{const n='robo-'+nomes[pose][ab];$('#robo .braco0')?.classList.toggle('on',pose=='ola');document.querySelectorAll('#robo img[data-n]').forEach(i=>i.classList.toggle('on',i.dataset.n==n));
    /* o robô das janelinhas fala junto */
    document.querySelectorAll('#janela .boneco').forEach(b=>{const m='robo-'+nomes[b.dataset.p][ab].replace('corpo','ola');b.querySelectorAll('img').forEach(i=>i.classList.toggle('on',i.dataset.n==m))})};
  return{monta(){$('#robo').innerHTML='<div class="boia">'+JATO+'<img class="braco0" src="img/robo-braco.png" alt="">'+imagens(['frente','meia','fala','corpo','corpo-meia','corpo-fala','lado'])+'<img class="pisca0" data-p="frente" src="img/robo-pisca.png" alt=""><img class="pisca0" data-p="ola" src="img/robo-ola-pisca.png" alt=""></div>';des();const pisca=()=>{const v=(q)=>{const p=$(`#robo .pisca0[data-p="${pose}"]`);p&&p.classList.add('on');setTimeout(()=>{p&&p.classList.remove('on');if(q)setTimeout(()=>v(0),130)},140)};v(Math.random()<.25);setTimeout(pisca,2200+Math.random()*3000)};setTimeout(pisca,1500)},
   livre(){this.k=(this.k||0)+1;$('#robo').classList.remove('desliza','pula');chegada=Promise.resolve()},
   boneco(p){return `<span class="boneco" data-p="${p}">${imagens(p=='ola'?['ola','ola-meia','ola-fala']:nomes[p])}</span>`},atualizaBoca:des,pronto(){return chegada},
   pose(p){pose=p;document.querySelectorAll('#robo .pisca0').forEach(i=>i.classList.remove('on'));des()},boca(b){if(ab!=b){ab=b;des()}},
   legenda(t,forca){ult=t;$('#balao').textContent=(Dados.voz===false||forca)?t:''},atualiza(){this.legenda(ult)},
   entra(p='ola'){return chegada=this.chega(p)},
   async chega(p){const r=$('#robo');r.classList.remove('desliza');void r.offsetWidth;this.pose('lado');r.classList.add('desliza');const k=this.k=(this.k||0)+1;await espera(900);if(k!=this.k)return;this.pose('45');await espera(260);if(k!=this.k)return;this.pose(p)},
   pula(){const r=$('#robo');r.classList.remove('desliza','pula');void r.offsetWidth;r.classList.add('pula');this.pose('ola');setTimeout(()=>this.pose('frente'),2200)}}})();
let cancela=new AbortController(),repetir=()=>{};
const vai=h=>{location.hash=h};
function tela(titulo,volta){cancela.abort();cancela=new AbortController();Voz.cala();document.body.classList.remove('semrobo','inicio','jogo','escolha');if($('#lado').parentNode!=$('#corpo'))$('#corpo').append($('#lado'));
  $('#barra h1').textContent=titulo;$('#bvolta').hidden=volta==null;$('#bvolta').onclick=()=>vai(volta);const t=$('#tela');t.onclick=null;t.className='';t.innerHTML='';$('#quem').textContent=nomeAluno();scrollTo(0,0);return t}
/* telas de escolha: o robô entra quieto e só fala se clicarem nele; dentro dos jogos ele fala sozinho */
const diz=(t)=>{repetir=()=>Voz.fala(t);Robo.entra();Robo.legenda(t)};
function rota(){fechaJanela();const p=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean),i=+p[0];
  if(p[0]!='painel')sessionStorage.removeItem('prof'); /* saiu da prancheta: tranca de novo */
  if(p[0]=='painel')return painel();
  if(JOGOS[i]&&i>4&&p[1]=='pc'&&p[2]=='mat')return Mat.tela(i);
  if(JOGOS[i]&&EIXOS[p[1]]){const j=JOGOS[i].find(x=>x.id==p[2]);if(j)return joga(i,j,Math.min(Math.max(1,+p[3]||1),j.niveis.length));return lista(i,p[1])}
  if(JOGOS[i])return eixos(i);capa()}
/* PRIMEIRA TELA: imagem de fundo, com o robô de verdade flutuando no palco */
const BOTOES={4:[168,338,411,525],5:[421,338,648,525],6:[985,338,1212,525],7:[1223,338,1467,525],8:[212,566,494,764],9:[509,566,796,764],10:[808,566,1099,764],11:[1113,566,1403,764]};
/* o navegador só deixa falar depois do primeiro clique; se já houve um, o robô fala na hora */
function falaEntrada(f){const sinal=cancela.signal;repetir=()=>Voz.fala(f);Robo.legenda(f);Robo.pose('ola');Robo.livre();
  const fala=e=>{if(sinal.aborted||e&&e.target.closest?.('button'))return;Voz.fala(f)};
  if(navigator.userActivation?.hasBeenActive)setTimeout(()=>fala(),600);else addEventListener('pointerdown',fala,{once:true,signal:sinal})}
function capa(){const t=tela('GameTech Educacional',null);document.body.classList.add('inicio');
  t.innerHTML=`<div class="abre0 c1">${CENA.nuvens}<img class="frente0" src="img/frente-inicio.webp" alt="">${CENA.inicio}<img class="letreiro" src="img/titulo.png" alt="GameTech Educacional"><div class="lugar0"></div>${[4,5,6,7,8,9,10,11].map(i=>`<button class="idade" style="${CENA.pos(BOTOES[i],1600,900)}" data-i="${i}" aria-label="${i} anos"><b>${i}</b><span>Anos</span></button>`).join('')}</div>`;
  t.querySelector('.lugar0').append($('#lado'));t.onclick=e=>{const b=e.target.closest('[data-i]');if(b){Som.pop();vai('/'+b.dataset.i)}};
  falaEntrada('Vamos começar? Clique na sua idade.')}
/* ESCOLHA: 4 cartões aos 4 anos, 3 cartões dos 5 aos 11 */
function eixos(i){const t=tela(i+' anos','/');document.body.classList.add('escolha');const l=i==4?['cc','pc','md','cd']:['pc','md','cd'],X=i==4?[[246,447],[463,664],[680,881],[897,1098]]:[[280,525],[550,794],[819,1063]];
  t.innerHTML=`<div class="abre0 ${i==4?'c2':'c3'}">${CENA.eixos}<h2 class="titulo">O que vamos aprender hoje?</h2><div class="lugar0"></div>${l.map((e,k)=>`<button class="cartao" style="${CENA.pos([X[k][0],303,X[k][1],611],1344,756)}" data-e="${e}" aria-label="${EIXOS[e].nome}"><img src="img/cartao-${e}.png" alt="">${LEDS0}</button>`).join('')}</div>`;
  t.querySelector('.lugar0').append($('#lado'));t.onclick=e=>{const b=e.target.closest('[data-e]');if(b){Som.pop();vai(`/${i}/${b.dataset.e}`)}};falaEntrada('O que vamos aprender hoje?')}
/* cores vivas dos cartões de jogos: cor de baixo e cor de cima */
const VIVAS=[["#d81b78","#ff6fb5"],["#d95300","#ffa02e"],["#177a2f","#4cc94f"],["#0b63c9","#35b6ff"],["#7327c9","#b46bff"],["#c9252f","#ff7a5c"],["#7d93b8","#ffffff",1],["#3aa7d8","#bdeeff",1],["#0a2f8f","#2f62d9"],["#0b8f86","#3fdccb"]];
/* cor da aula: vizinhos de lado e de cima ficam diferentes */
const viva=k=>VIVAS[(k+(k/10|0)*3)%VIVAS.length];
const pronta=j=>j.niveis.every((_,k)=>ver(j.id)[k+1]?.feito);
const leds=(j,a)=>`<span class="leds">${j.niveis.map((_,k)=>`<i class="${ver(j.id)[k+1]?.feito?'f':''} ${a==k+1?'a':''}"></i>`).join('')}</span>`;
function lista(i,e){document.body.style.setProperty('--eixo',`var(--${e})`);const t=tela(`${i} anos: ${EIXOS[e].nome}`,'/'+i);
  t.innerHTML=`<h2 class="titulo">${EIXOS[e].nome}</h2>${e=='pc'&&i>4?`<button class="faixamat" data-mat><span>🤖</span><span><b>Robô Matemático</b>10 rodadas · ${Mat.nome(Mat.cfg())}</span><span>💣 🔢</span></button>`:''}<div class="chips jogos" style="--q:${JOGOS[i].filter(j=>j.eixo==e).length}">${JOGOS[i].filter(j=>j.eixo==e).map((j,k)=>`<button class="chip" data-claro="${viva(k)[2]||''}" style="--c:${viva(k)[0]};--c2:${viva(k)[1]};--k:${k%6}" data-j="${j.id}"><span class="fig"><span class="mexe">${fig(j.fig)}</span></span><span>${j.nome}</span>${j.aula?`<b class="aula">Aula ${j.aula}${pronta(j)?' <i aria-label="completa">✓</i>':''}</b>`:leds(j)}<small>${j.hab}</small></button>`).join('')}</div>`;
  t.onclick=x=>{if(x.target.closest('[data-mat]'))return vai(`/${i}/pc/mat`);const b=x.target.closest('[data-j]');if(b)vai(`/${i}/${e}/${b.dataset.j}/1`)};diz('Oi, turma! Escolha um jogo!')}
function joga(i,j,n){document.body.style.setProperty('--eixo',`var(--${j.eixo})`);const irmaos=JOGOS[i].filter(x=>x.eixo==j.eixo),k=irmaos.indexOf(j),base=`/${i}/${j.eixo}`;
  const nv=j.niveis[n-1],J=nv.j?{...j,...nv.j}:j,fase=nv.j?nv.d:nv;
  const t=tela(j.nome,base);document.body.classList.add('jogo');const pal=$h('<div class="palco"></div>');t.append(pal);
  const ant=n>1?`${base}/${j.id}/${n-1}`:k>0?`${base}/${irmaos[k-1].id}/${irmaos[k-1].niveis.length}`:base;
  const prox=n<j.niveis.length?`${base}/${j.id}/${n+1}`:irmaos[k+1]?`${base}/${irmaos[k+1].id}/1`:base;
  const nav=$h(`<div class="niveis"><button class="seta" aria-label="Voltar">${ICO.volta}</button><span>${j.aula?`Aula ${j.aula} · `:''}Fase ${n} de ${j.niveis.length}</span>${leds(j,n)}<button class="seta" aria-label="Avançar">${ICO.vai}</button></div>`);
  nav.firstChild.onclick=()=>vai(ant);nav.lastChild.onclick=()=>vai(prox);t.append(nav);
  const r=()=>{const o=reg(j.id);o[n]=o[n]||{tent:0};o[n].ult=Date.now();return o[n]};r();salva();
  const inst=j.niveis[n-1].fala?(n==1?'Oi, turma! ':'')+j.niveis[n-1].fala:n==1?j.fala:(n<4?`Nível ${n}! `:'')+j.fala.replace(/^Oi, turma! /,'');let perg='',primeira=true;
  const sinal=cancela.signal;
  const ctx={idade:i,jogo:J,n,sinal,fala:x=>Voz.fala(x),
    pergunta(x){perg=x;if(!primeira)Voz.fala(x)},
    tentou(){r().tent++;salva()},
    erro(d,leve){Som.ops();if(!leve)this.tentou();const f=['Quase lá! Vamos tentar de novo?','Boa tentativa! Tente outra vez!','Você consegue! Olhe com calma.'];Voz.fala(d?(leve?d:'Quase lá! '+d):f[Math.random()*3|0])},
    certo(quieto){Som.ok();if(!quieto&&j.tipo!='video')Voz.fala(['Muito bem!','Isso mesmo!','Você acertou!','Que legal!'][Math.random()*4|0])},
    fim(){if(sinal.aborted)return;const o=r();o.feito=Date.now();salva();nav.querySelector('.leds').outerHTML=leds(j,n);if(j.auto)passaSozinho(n==j.niveis.length,j.tipo=='video'&&irmaos[k+1]?`${base}/${irmaos[k+1].id}/1`:prox,sinal,j.tipo=='video',pal);else festa(n==j.niveis.length,prox,i,sinal,!irmaos[k+1],false)}};
  repetir=()=>ctx.repetir?ctx.repetir():Voz.fala(inst+' '+perg);
  Robo.entra('frente');Motores[J.tipo](pal,fase,ctx);primeira=false;
  if(j.tipo!='video')Voz.fala((inst+' '+perg).trim())}
/* mostra a surpresa por 4 segundos e vai sozinho para a próxima fase */
function chuva(){const c=$h('<div class="confete"></div>');for(let i=0;i<34;i++)c.append($h(`<i style="left:${Math.random()*100}%;background:${Object.values(COR)[i%6]};animation-delay:${Math.random()*.7}s"></i>`));document.body.append(c);setTimeout(()=>c.remove(),3200)}
function passaSozinho(ultimo,prox,sinal,video,pal){Robo.pula();chuva();if(!video){Som.festa();setTimeout(()=>{if(!sinal.aborted)Voz.fala(ultimo?'Parabéns! Você ganhou a medalha!':['Muito bem!','Isso mesmo!','Que legal!'][Math.random()*3|0])},600)}
  if(ultimo&&!video)pal.append($h('<div class="medalha">🏅</div>'));setTimeout(()=>{if(!sinal.aborted)vai(prox)},video?1800:ultimo?5500:4300)}
function festa(ultimo,prox,idade,sinal,fimEixo,calado){Som.festa();Robo.pula();chuva();
  const f=ultimo?'Parabéns! Você completou o jogo inteiro e ganhou a medalha!':'Parabéns! Você passou de nível!';
  setTimeout(()=>{if(sinal.aborted)return;
    janela(`${Robo.boneco('ola')}<h2>${ultimo?'🏅 Você completou a aula!':'⭐ Muito bem!'}</h2><div class="linha"><button class="btn c" data-r="d">De novo</button><button class="btn l" data-r="p">${ultimo?(fimEixo?'Ver as aulas':'Próxima aula'):'Próxima fase'}</button></div>`,r=>{if(r=='p')vai(prox);if(r=='d')rota()});
    if(calado)return; /* o vídeo já termina com os parabéns gravados */
    Voz.fala(f).then(ok=>{if(ok&&idade==4&&!ultimo&&!sinal.aborted)setTimeout(()=>{if(!sinal.aborted&&$('#janela').open)vai(prox)},1200)})},700)}
/* janelas */
function janela(html,cb){const d=$('#janela');d.innerHTML=html;d.onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;const r=b.dataset.r;if(cb&&cb(r)===false)return;if(d.open)d.close()};Robo.atualizaBoca();if(!d.open)d.showModal()}
function fechaJanela(){const d=$('#janela');if(d.open)d.close()}
function porta(){janela(`${Robo.boneco('frente')}<h2>Você quer sair?</h2><div class="linha"><button class="btn sn l" data-r="s">Sim</button><button class="btn sn" data-r="n">Não</button></div>`,r=>{Voz.cala();if(r=='s'){vai('/')}});
  Voz.fala('Você quer sair? Clique em sim para sair, ou em não para continuar!')}
function escolheAluno(){janela(`<h2>Quem está jogando?</h2><div class="linha">${[{id:'turma',nome:'Turma toda'},...Dados.alunos].map(a=>`<button class="btn ${a.id==Dados.atual?'l':'c'}" data-r="${a.id}">${esc(a.nome)}</button>`).join('')}</div>${Dados.alunos.length?'':'<p style="margin-top:16px">Para cadastrar alunos, a professora clica na prancheta.</p>'}`,r=>{Dados.atual=r;salva();rota()})}
/* prancheta: só para adultos */
function abrePrancheta(){const a=12+Math.random()*27|0,b=13+Math.random()*26|0;janela(`<h2>Área da professora</h2><p>Quanto é ${a} + ${b}?</p><p style="margin-top:12px"><input id="conta" inputmode="numeric" autocomplete="off" aria-label="resposta"></p><div class="linha"><button class="btn c" data-r="n">Voltar</button><button class="btn l" data-r="ok">Entrar</button></div>`,
  r=>{if(r!='ok')return;if(+$('#conta').value==a+b){sessionStorage.prof=1;vai('/painel')}else{treme($('#conta'));$('#conta').value='';return false}});$('#conta').onkeydown=e=>{if(e.key=='Enter')$('#janela [data-r=ok]').click()}}
let pAluno=null,pIdade=null,pEixo='pc';
function painel(){if(!sessionStorage.prof){vai('/');return}
  const t=tela('Prancheta da professora','/');document.body.classList.add('semrobo');t.className='painel';repetir=()=>{};
  const al=[{id:'turma',nome:'Turma toda',idade:null},...Dados.alunos];pAluno=al.some(a=>a.id==pAluno)?pAluno:Dados.atual;pIdade=pIdade||al.find(a=>a.id==pAluno)?.idade||4;
  const st=(j,k)=>{const r=ver(j.id,pAluno)[k+1];return r?.feito?`<span class="st f">Feito${r.tent?`, ${r.tent} erro${r.tent>1?'s':''}`:''}</span>`:r?`<span class="st a">Começou</span>`:'<span class="st">Não fez</span>'};
  if(pIdade!=4&&pEixo=='cc')pEixo='pc';const linhas=JOGOS[pIdade].filter(j=>j.eixo==pEixo),max=6;
  const longo=j=>{const v=ver(j.id,pAluno),q=j.niveis.filter((_,k)=>v[k+1]?.feito).length;return`<td colspan="${max}"><span class="st ${q==j.niveis.length?'f':q?'a':''}">${q} de ${j.niveis.length} fases feitas</span> ${j.niveis.map((_,k)=>`<i class="bol ${v[k+1]?.feito?'f':''}" title="Fase ${k+1}"></i>`).join('')}</td>`};
  t.innerHTML=`<h2>Alunos</h2><form class="linha"><input id="novo" placeholder="Primeiro nome ou apelido" maxlength="30" required aria-label="Nome do aluno"><select id="nidade" aria-label="Idade">${IDADES.map(([i])=>`<option value="${i}">${nomeIdade(i)}</option>`).join('')}</select><button class="btn l">Cadastrar</button></form>
  <h2>O que já fizeram</h2><div class="linha"><select id="pa" aria-label="Aluno">${al.map(a=>`<option value="${a.id}" ${a.id==pAluno?'selected':''}>${esc(a.nome)}</option>`).join('')}</select><select id="pi" aria-label="Idade dos jogos">${IDADES.map(([i])=>`<option value="${i}" ${i==pIdade?'selected':''}>${nomeIdade(i)}</option>`).join('')}</select><select id="pe" aria-label="Eixo">${['cc','pc','md','cd'].filter(e=>e!='cc'||pIdade==4).map(e=>`<option value="${e}" ${e==pEixo?'selected':''}>${EIXOS[e].nome}</option>`).join('')}</select><button class="btn" id="jog">Este aluno vai jogar</button><button class="btn c" id="csv">Baixar planilha</button><button class="btn c" id="imp">Imprimir</button>${pAluno=='turma'?'':'<button class="btn c" id="del">Apagar aluno</button>'}</div>
  <div class="rolar"><table><thead><tr><th>Jogo</th><th>Eixo</th><th>BNCC</th>${[...Array(max)].map((_,k)=>`<th>Fase ${k+1}</th>`).join('')}<th>Última vez</th></tr></thead><tbody>${linhas.map(j=>{const u=Math.max(0,...Object.values(ver(j.id,pAluno)).map(x=>x.ult||0));return`<tr><td>${j.aula?`<b>Aula ${j.aula}</b> `:''}${j.nome}</td><td>${EIXOS[j.eixo].nome}</td><td class="n">${j.hab}</td>${j.niveis.length>6?longo(j):[...Array(max)].map((_,k)=>`<td>${j.niveis[k]?st(j,k):''}</td>`).join('')}<td class="n">${u?new Date(u).toLocaleDateString('pt-BR'):''}</td></tr>`}).join('')}</tbody></table></div><p style="margin-top:14px;font-size:14px">Os registros ficam guardados só neste computador e neste navegador.</p>`;
  t.querySelector('form').after(Mat.painel());$('#pe').onchange=e=>{pEixo=e.target.value;painel()};
  t.querySelector('form').onsubmit=e=>{e.preventDefault();const nome=$('#novo').value.trim();if(!nome)return;const a={id:'a'+Date.now(),nome,idade:+$('#nidade').value};Dados.alunos.push(a);Dados.atual=pAluno=a.id;pIdade=a.idade;salva();painel()};
  $('#pa').onchange=e=>{pAluno=e.target.value;pIdade=Dados.alunos.find(a=>a.id==pAluno)?.idade||pIdade;painel()};$('#pi').onchange=e=>{pIdade=+e.target.value;painel()};
  $('#jog').onclick=()=>{Dados.atual=pAluno;salva();vai('/'+pIdade)};$('#imp').onclick=()=>print();
  if($('#del'))$('#del').onclick=()=>{const a=Dados.alunos.find(x=>x.id==pAluno);janela(`<h2>Apagar ${esc(a.nome)}?</h2><p>Os registros de jogos também serão apagados. Não dá para desfazer.</p><div class="linha"><button class="btn c" data-r="n">Não apagar</button><button class="btn l" data-r="s">Apagar</button></div>`,r=>{if(r=='s'){Dados.alunos=Dados.alunos.filter(x=>x.id!=a.id);delete Dados.prog[a.id];for(const c in Dados.artes||{})if(c.startsWith(a.id+'|'))delete Dados.artes[c];Dados.atual=pAluno='turma';salva();painel()}})};
  $('#csv').onclick=()=>{const q=v=>{v=String(v);if(/^[=+\-@]/.test(v))v="'"+v;return'"'+v.replace(/"/g,'""')+'"'};const L=[['Aluno','Idade','Jogo','Eixo','BNCC','Fase','Situação','Erros','Data']];al.forEach(a=>IDADES.forEach(([i])=>JOGOS[i].forEach(j=>Object.entries(ver(j.id,a.id)).forEach(([n,r])=>L.push([a.nome,nomeIdade(i),(j.aula?`Aula ${j.aula}: `:'')+j.nome,EIXOS[j.eixo].nome,j.hab,n,r.feito?'Feito':'Começou',r.tent||0,new Date(r.ult).toLocaleDateString('pt-BR')])))));
    const l=document.createElement('a');l.href=URL.createObjectURL(new Blob(['\ufeff'+L.map(x=>x.map(q).join(';')).join('\r\n')],{type:'text/csv'}));l.download='prancheta.csv';l.click()}}
/* início */
const icVoz=()=>{const b=$('#bvoz');b.innerHTML=Dados.voz===false?ICOR.vozoff:ICOR.vozon;b.setAttribute('aria-label',Dados.voz===false?'Ligar a voz':'Desligar a voz e ler a legenda');b.title=b.getAttribute('aria-label')};
for(const[k,i]of Object.entries({bvolta:'volta',brep:'repete',bpran:'prancheta',bporta:'porta'}))$('#'+k).innerHTML=ICOR[i];icVoz();
$('#bvoz').onclick=()=>{Dados.voz=Dados.voz===false;salva();icVoz();if(Dados.voz)repetir();else{Voz.cala();Robo.atualiza()}};
$('#brep').onclick=$('#robo').onclick=()=>repetir();$('#bpran').onclick=()=>sessionStorage.prof?vai('/painel'):abrePrancheta();$('#bporta').onclick=porta;$('#quem').onclick=escolheAluno;
$('#janela').addEventListener('close',()=>{});
Robo.monta();addEventListener('hashchange',rota);rota();
