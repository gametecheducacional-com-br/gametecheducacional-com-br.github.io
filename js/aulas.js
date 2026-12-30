/* AS 30 AULAS de cada eixo, em cada idade. Primeiro vêm os jogos que já existiam (agora com 6 fases),
   depois as aulas novas, alternando os tipos de brincadeira e ficando mais difíceis aos poucos. */
(()=>{
const G=Ger,oi='Oi, turma! ';
/* passo a passo: cada história tem 5 passos; os menores usam os 3 ou 4 primeiros */
const HIST={
natureza:['🥚 O ovo;🐣 O pintinho nasce;🐥 Ele cresce;🐔 Vira galinha','🌱 O brotinho;🌿 As folhas;🌷 A flor;🍓 A fruta','🐛 A lagarta;🍃 Ela come folhas;🛌 Faz o casulo;🦋 Vira borboleta','☀️ O sol esquenta;☁️ A nuvem se forma;🌧️ A chuva cai;🌈 O arco-íris aparece','🌅 O sol nasce;🏫 Vou para a escola;🌇 O sol se põe;🌙 A lua aparece','🌰 A semente;🌱 O broto;🌳 A árvore;🍎 A maçã'],
casa:['🛁 Entrar no banho;🧼 Passar sabão;🚿 Tirar o sabão;🧖 Secar com a toalha;👕 Vestir a roupa','🍌 Pegar a banana;✋ Tirar a casca;😋 Comer;🗑️ Jogar a casca no lixo','📖 Abrir o livro;👀 Ler a história;📕 Fechar o livro;📚 Guardar na estante','🥣 Misturar a massa;🔥 Assar o bolo;🍫 Pôr a cobertura;🍰 Cortar o bolo;😋 Comer a fatia','🧦 Pôr as meias;👟 Calçar o tênis;🎒 Pegar a mochila;🚪 Sair de casa;🏫 Chegar à escola','🧺 Juntar a roupa;🌀 Lavar;☀️ Pendurar no sol;👕 Dobrar;🚪 Guardar no armário'],
maquina:['🔌 Ligar na tomada;🔘 Apertar o botão;🖥️ A tela acende;🎮 Começar o jogo','📷 Abrir a câmera;🎯 Mirar;👆 Apertar o botão;🖼️ Ver a foto','🖱️ Pegar o mouse;➡️ Levar a setinha;👆 Clicar;🎨 O desenho abre','⌨️ Escrever o texto;💾 Salvar;🖨️ Imprimir;📄 Pegar a folha','🎧 Pôr o fone;🎵 Escolher a música;▶️ Tocar;⏸️ Parar','💾 Salvar o trabalho;✖️ Fechar o programa;🔘 Desligar;🪑 Arrumar a cadeira'],
tempo:['✉️ Carta;☎️ Telefone com fio;📱 Celular','🕯️ Vela;💡 Lâmpada;📱 Luz pelo celular','🐎 Cavalo;🚂 Trem a vapor;🚗 Carro;🚀 Foguete','🪨 Desenho na pedra;📜 Papel;🖨️ Livro impresso;📱 Livro na tela','🥁 Tambor;📻 Rádio;📺 Televisão;💻 Vídeo na internet','🧮 Ábaco;🔢 Calculadora;💻 Computador;🤖 Robô'],
seguro:['😨 Vi algo estranho;✋ Tirei a mão do mouse;🙋 Chamei um adulto;😊 Resolvemos juntos','🙋 Pedi para tirar a foto;👍 O amigo deixou;📷 Tirei a foto;🖼️ Mostrei para ele','📝 Terminei a atividade;💾 Salvei;🚪 Saí da conta;🪑 Arrumei o lugar','🔎 Pesquisei;🧐 Comparei as respostas;📝 Anotei;✍️ Escrevi a fonte','⏰ Combinei o tempo;🎮 Joguei;⏸️ Parei na hora;🌳 Fui brincar lá fora','📩 Chegou uma mensagem estranha;🤔 Desconfiei;🙋 Mostrei ao adulto;🚫 Bloqueamos'],
problema:['🤔 Entender o problema;🧩 Dividir em partes;✍️ Planejar os passos;🧪 Testar;🔧 Consertar o erro','🎯 Escolher o tema;🔎 Pesquisar;📝 Escrever;👀 Revisar;🎤 Apresentar','💡 Ter a ideia;✏️ Desenhar o jogo;🧱 Montar;🎮 Testar;🎉 Mostrar para a turma','📋 Fazer a lista;🛒 Comprar;💳 Pagar;🛍️ Guardar na sacola;🏠 Levar para casa','🗺️ Olhar o mapa;📍 Marcar o destino;🧭 Escolher o caminho;🚶 Andar;🏁 Chegar','🤖 Ligar o robô;⌨️ Escrever o programa;▶️ Rodar;🐞 Achar o erro;✅ Corrigir']};
const historia=(id,t)=>HIST[t].map(l=>({passos:l.split(';').slice(0,id<5?3:id<6?4:5).map(x=>{const i=x.indexOf(' ');return[x.slice(0,i),x.slice(i+1)]})}));
const PARES={4:'📱 💻 🎧 📷 🎮 📺 🖨️ 🔦 ⏰ 📻'.split(' ').map(x=>[x,x]),b4:'😊 💛 🤝 👏 🙏 🤗 🙋 🌈'.split(' ').map(x=>[x,x]),c4:['{p-mouse}','{p-teclado}','{p-monitor}','{p-fone}','{p-gabinete}','{p-cpu}'].map(x=>[x,x]),
6:[['📷','Tirar foto'],['🖨️','Imprimir'],['🎧','Ouvir'],['⏰','Acordar'],['🔦','Iluminar'],['📞','Ligar'],['⌨️','Escrever'],['🌡️','Medir a febre']],b6:[['😊','Por favor'],['🙏','Obrigado'],['🙋','Posso?'],['🤝','Vamos juntos'],['😢','Desculpa'],['👏','Parabéns'],['👋','Olá'],['🌙','Boa noite']],c6:[['{p-mouse}','Move a setinha'],['{p-teclado}','Tem letras'],['{p-monitor}','Mostra imagens'],['{p-fone}','Toca o som'],['{p-gabinete}','Guarda as peças'],['{p-cpu}','É o cérebro']],
8:[['Mouse','Entrada'],['Impressora','Põe no papel'],['Roteador','Espalha o Wi-Fi'],['Pen drive','Guarda arquivos'],['Câmera','Capta imagem'],['Microfone','Capta som'],['Antivírus','Protege'],['Navegador','Abre sites']],b8:[['Senha','Só eu sei'],['Autor','Quem criou'],['Fonte','De onde veio'],['Boato','Notícia sem prova'],['Anúncio','Quer vender'],['Backup','Cópia guardada'],['Perfil','Página da pessoa'],['Fake news','Notícia falsa']],c8:[['.jpg','Imagem'],['.mp3','Som'],['.mp4','Vídeo'],['.docx','Texto'],['.xlsx','Planilha'],['.zip','Compactado']],
10:[['RAM','Memória rápida'],['SSD','Guarda arquivos'],['CPU','Processa'],['Roteador','Escolhe o caminho'],['Servidor','Guarda os sites'],['Byte','8 bits'],['Pixel','Ponto da imagem'],['Linux','Sistema operacional']],b10:[['Phishing','Golpe por mensagem'],['Plágio','Copiar sem crédito'],['Cookie','Lembra a visita'],['Licença','Regra de uso'],['Algoritmo','Passo a passo'],['Deepfake','Vídeo falso com IA'],['Backup','Cópia de segurança'],['Privacidade','Cuidar dos dados']],c10:[['www','Rede de páginas'],['http','Regra da web'],['.gov','Site do governo'],['Wi-Fi','Rede sem fio'],['Cabo','Rede com fio'],['Nuvem','Servidor distante']]};
/* códigos da BNCC Computação já usados no site; onde não há um código claro, fica em branco */
const HAB={4:{pad:'EI03CO01',ord:'EI03CO02',rob:'EI03CO03',log:'EI03CO06',h:'EI03CO07',d:'EI03CO08',i:'EI03CO09',n:'EI03CO09',s:'EI03CO10',e:'EI03CO10',p:'EI03CO10',w:'EI03CO11',cria:'EI03CO08'},
6:{pad:'EF01CO01',ord:'EF01CO03',rob:'EF01CO02',log:'EF01CO01',h:'EF01CO06',d:'EF01CO04',i:'EF01CO06',cod:'EF01CO05',s:'EF01CO07',e:'EF01CO07',w:'EF01CO06',cria:'EF01CO05'},
7:{pad:'EF02CO01',ord:'EF02CO02',rob:'EF02CO02',log:'EF02CO01',maq:'EF02CO03',h:'EF02CO04',d:'EF02CO01',i:'EF02CO04',s:'EF02CO06',e:'EF02CO06',w:'EF02CO05'},
8:{log:'EF03CO01',rob:'EF03CO02',ord:'EF03CO03',h:'EF03CO06',i:'EF03CO06',d:'EF03CO05',cod:'EF03CO05',dad:'EF03CO04',s:'EF03CO09',e:'EF03CO09',p:'EF03CO07',cria:'EF03CO08'},
9:{pad:'EF04CO01',rob:'EF04CO03',ord:'EF04CO02',d:'EF04CO05',cod:'EF04CO04',s:'EF04CO07',e:'EF04CO07',p:'EF04CO08',cria:'EF04CO06'},
10:{lis:'EF05CO01',gra:'EF05CO02',log:'EF05CO03',rob:'EF05CO04',h:'EF05CO05',n:'EF05CO06',i:'EF05CO07',s:'EF05CO08',e:'EF05CO09',cria:'EF05CO10'}};HAB[5]=HAB[4];

const TX={robo:'Monte o meu caminho com as setas até a estrela. Depois aperte ir!',defeito:'Este programa tem um bug. Aperte ir, descubra o erro e conserte!',vezes:'Clique na seta do programa para ela repetir. Use poucos blocos!',ate:'A seta roxa repete até o muro. Use poucos blocos!',
 repita:'Leve a abelhinha até a flor! Coloque os comandos dentro do bloco repita.',cond:'A abelhinha sabe decidir! Use o bloco se e senão para ela escolher o que fazer.',padrao:'Descubra o que se repete e escolha quem falta!',grupos:'Leve cada figura para o grupo dela!',intruso:'Uma figura é diferente. Qual não combina com as outras?',contar:'Olhe bem e responda: sim ou não?',ordem:'Coloque os passos na ordem certa!',ordena:'Coloque os números do menor para o maior!',eco:'Olhe as luzes, escute e repita a sequência!',filtro:'Leia a pista e clique em todos que combinam. Depois clique em pronto!',maquina:'A máquina transforma os números. Descubra o que sai!',tesouro:'Siga as coordenadas e ache os tesouros escondidos!',se:'Leia a regra e diga o que acontece!',laco:'Siga o programa, repita os passos e descubra o resultado!',fila:'Na fila, quem chega primeiro sai primeiro. Na pilha, quem chega por último sai primeiro.',mapa:'Clique nos pontos e ache o caminho com a menor soma!',seq:'Os números seguem uma regra. Qual número falta?',
 digita:'Procure as letras no teclado e escreva!',codigo:'Use a tabela e descubra a palavra secreta!',dados:'Olhe os votos da turma e responda!',pixel:'Pinte os quadradinhos e veja o desenho aparecer!',tela:'A tela é feita de pixels. Vamos contar?',unid:'Bits e bytes medem a informação. Vamos comparar?',bin:'Ligue os cartões certos para somar o número pedido!',pares:'Vire as cartas e encontre os pares!',rede:'Leve a mensagem pela rede gastando o menor tempo!',cria:'Agora o artista é você! Desenhe e depois clique em pronto.',tema:'Pense com calma e escolha o que combina!'};

/* as famílias de aulas: [desenho, título] de cada uma e como fazer as fases */
const FAM={
robo:{t:'robo',h:'rob',f:TX.robo,n:[['🚀','Viagem à estrela'],['🌳','Passeio no parque'],['🏝️','A ilha dos muros'],['🏰','Caminho do castelo'],['🌌','Missão espacial'],['🧭','O grande labirinto']],g:(c,i,k)=>G.robo(c,i,k)},
defeito:{t:'robo',h:'rob',f:TX.defeito,n:[['🐞','Caça ao bug'],['🔧','Oficina do robô']],g:(c,i,k)=>G.defeito(c,i,k)},
vezes:{t:'robo',x:{vezes:1},h:'rob',f:TX.vezes,n:[['✖️','Setas que repetem'],['🐇','Pulos do coelho'],['🏃','Corrida econômica']],g:(c,i,k)=>G.vezes(c,i,k)},
ate:{t:'robo',x:{ate:1},h:'rob',f:TX.ate,n:[['🧊','Escorregando no gelo'],['🛷','Trenó veloz'],['🎿','Pista de esqui']],g:(c,i,k)=>G.ate(c,i,k)},
repita:{t:'blocos',h:'rob',f:TX.repita,n:[['🐝','Abelhinha: repita N vezes'],['🌼','O jardim que se repete'],['🪜','A escada da abelha'],['🍯','Voo até o mel'],['🌻','Campo de girassóis'],['🏵️','Repita dentro do repita']],g:(c,i,k)=>G.repita(c,i,k)},
cond:{t:'blocos',h:'rob',f:TX.cond,n:[['🔀','Abelhinha: se… senão'],['🟦','O chão azul avisa'],['🟪','Azul ou rosa?'],['🧱','Se tem muro, vire!'],['🚦','Decisões no caminho'],['🗺️','O labirinto das decisões'],['🏆','Abelha mestra']],g:(c,i,k)=>G.condicao(c,i,k)},
padrao:{t:'escolha',h:'pad',f:TX.padrao,n:[['🐶','Desfile dos bichos'],['🍓','Espetinho de frutas'],['📿','Colar colorido'],['🚂','Trem dos transportes'],['🌻','Jardim em fila'],['🌙','Dia e noite']],g:(c,i,k)=>G.padrao(c,i,['bichos','frutas','cores','veiculos','plantas','ceu'][k%6])},
grupos:{t:'separar',h:'pad',f:TX.grupos,n:[['🧺','Bichos ou frutas?'],['🧳','Arrumando a mala'],['🏪','Prateleiras da loja'],['🎪','Cada um no seu lugar']],g:(c,i,k)=>G.grupos(c,i,[[['bichos','frutas'],['veiculos','roupas']],[['roupas','plantas'],['bolas','musica']],[['frutas','roupas'],['escola','bichos']],[['musica','mar'],['veiculos','plantas']]][k])},
intruso:{t:'escolha',h:'pad',f:TX.intruso,n:[['🕵️','Quem é o intruso?'],['🔎','Olhos de detetive'],['🎭','Um é diferente']],g:(c,i,k)=>G.intruso(c,i,[[['bichos','frutas'],['roupas','veiculos'],['musica','plantas']],[['bolas','frutas'],['ceu','bichos'],['escola','roupas']],[['veiculos','plantas'],['mar','musica'],['frutas','escola']]][k%3])},
contar:{t:'escolha',x:{fixo:1},h:'log',f:TX.contar,n:[['🔢','Quantos são?']],g:(c,i)=>G.contar(c,i)},
ordem:{t:'ordem',h:'ord',f:TX.ordem,n:[['🌱','A natureza em ordem'],['🏠','Um passo de cada vez'],['🧩','Plano de ação']],g:(c,i,k)=>historia(i,i>8?'problema':['natureza','casa','problema'][k])},
ordena:{t:'ordem',h:'pad',f:TX.ordena,n:[['📏','Do menor para o maior']],g:(c,i)=>G.ordena(c,i)},
eco:{t:'eco',h:'pad',f:TX.eco,n:[['🎹','Luzes que cantam'],['🎶','Repita comigo']],g:(c,i)=>G.eco(c,i)},
filtro:{t:'selecionar',h:'log',f:TX.filtro,n:[['🎯','A pista certa'],['🧲','Ímã das formas'],['🧪','Laboratório da lógica']],g:(c,i,k)=>G.filtro(c,i,k)},
maquina:{t:'escolha',h:'maq',f:TX.maquina,n:[['⚙️','A máquina dos números'],['🏭','Fábrica de números']],g:(c,i)=>G.maquina(c,i)},
tesouro:{t:'coord',h:'pad',f:TX.tesouro,n:[['💎','Caça ao tesouro'],['🏴‍☠️','O mapa do pirata']],g:(c,i)=>G.tesouro(c,i)},
seq:{t:'escolha',h:'pad',f:TX.seq,n:[['🔟','Números em fila']],g:(c,i)=>G.sequencia(c,i)},
se:{t:'escolha',h:'rob',f:TX.se,n:[['🤔','Se isso, então aquilo'],['🌦️','Regras do dia a dia'],['🎫','A máquina de decidir']],g:(c,i)=>G.seEntao(c,i)},
laco:{t:'escolha',h:'rob',f:TX.laco,n:[['🔁','O valor que cresce'],['📦','A caixa do x']],g:c=>G.laco(c)},
fila:{t:'escolha',h:'lis',f:TX.fila,n:[['🧍','A fila da cantina'],['🥞','A pilha de pratos']],g:c=>G.filaPilha(c)},
mapa:{t:'grafo',h:'gra',f:TX.mapa,n:[['🗺️','O mapa da cidade'],['🚴','Rota da bicicleta']],g:(c,i)=>G.mapa(c,i,['🏠','🏫','🌳','🏪','⛲','🏥','🏟️','🌉'])},
digita:{t:'digitar',h:'i',f:TX.digita,n:[['⌨️','Passeio no teclado'],['🔤','Escreva o nome'],['✍️','Digitador ligeiro']],g:(c,i,k)=>G.digita(c,i,k)},
codigo:{t:'cifra',h:'cod',f:TX.codigo,n:i=>i<8?[['🕵️','A mensagem das figuras'],['🔢','Letras viram números'],['📜','O bilhete secreto']]:[['🔢','Letras viram números'],['🏛️','O código de César'],['0️⃣','Letras em zeros e uns']],g:(c,i,k)=>G.codigo(c,i,(i<8?['figura','numero','figura']:['numero','cesar','binario'])[k])},
dados:{t:'escolha',h:'dad',f:TX.dados,n:[['📊','A votação da turma'],['📈','Lendo os dados']],g:(c,i,k)=>G.dados(c,i,k)},
pixel:{t:'pixel',h:'d',f:TX.pixel,n:[['🎨','Galeria de pixels'],['👾','Monstrinhos de pixel'],['🧩','Mosaico colorido']],g:(c,i,k)=>i>8&&k==1?umaCor(G.desenhos(c,i,k)):G.desenhos(c,i,k),x:(i,k)=>({modo:i<6?'copia':i<7?['numero','numero','copia'][k]:i<8?['numero','espelho','copia'][k]:i<9?['numero','espelho','lista'][k]:['lista','binario','numero'][k]})},
tela:{t:'escolha',h:'d',f:TX.tela,n:[['🖥️','Quantos pixels?']],g:(c,i)=>G.telaPix(c,i)},
luz:{t:'escolha',h:'h',f:TX.padrao,n:[['💡','Acende e apaga'],['📺','Liga e desliga']],g:(c,i,k)=>G.padrao(c,i,['luzes','telas'][k])},
tecint:{t:'escolha',h:'h',f:TX.intruso,n:[['📱','Qual não é eletrônico?'],['🔦','O intruso da tecnologia']],g:(c,i,k)=>G.intruso(c,i,[[['tecno','frutas'],['tecno','roupas'],['tecno','bichos']],[['tecno','escola'],['tecno','plantas'],['tecno','bolas']]][k])},
passos:{t:'ordem',h:'i',f:TX.ordem,n:[['🔘','Ligar, usar, desligar']],g:(c,i)=>historia(i,'maquina')},
unid:{t:'escolha',h:'n',f:TX.unid,n:[['⚖️','Bits, bytes e gigas']],g:c=>G.unidades(c)},
bin:{t:'binario',h:'d',f:TX.bin,n:[['🃏','Cartões de zero e um'],['🔦','Lanternas binárias']],g:(c,i,k)=>G.binario(c,i,k)},
rede:{t:'grafo',h:'n',f:TX.rede,n:[['📡','A viagem da mensagem']],g:(c,i)=>G.mapa(c,i,['📱','💻','📡','🛰️','🗼','☁️','🖥️','🔌'])},
paresmd:{t:'memoria',h:'h',f:TX.pares,n:[['🎴','Memória da tecnologia'],['🃏','Pares do computador'],['🧠','Memória afiada']],g:(c,i,k)=>G.pares(c,PARES[['','c',''][k]+(i<6?4:i<8?6:i<10?8:10)],i)},
parescd:{t:'memoria',h:'e',f:TX.pares,n:[['💞','Pares da boa convivência']],g:(c,i)=>G.pares(c,PARES['b'+(i<6?4:i<8?6:i<10?8:10)],i)},
hist:{t:'ordem',h:'w',f:TX.ordem,n:i=>i<8?[['🛟','Passos para ficar seguro']]:[['🕰️','A tecnologia no tempo']],g:(c,i)=>historia(9,i<8?'seguro':'tempo')},
cria:{t:'editor',h:'cria',f:TX.cria,n:[['🖌️','Ateliê digital'],['🖼️','Meu cartaz']],g:(c,i,k)=>[['Desenhe uma flor.','Desenhe a sua casa.','Desenhe um peixe.','Desenhe um sorriso.','Desenhe uma nave.','Desenhe o que você quiser.'],['Desenhe um coração para um amigo.','Desenhe um sinal de pare.','Desenhe um cadeado para a senha.','Desenhe uma árvore para brincar lá fora.','Desenhe duas crianças juntas.','Desenhe o símbolo da nossa turma.']][k].map((pede,p)=>({n:(i<6?6:i<8?8:10)+(p>>1),pede}))}
};
/* quantas aulas de cada família entram em cada idade */
const PLANO={pc:{
4:'padrao6 grupos4 robo5 intruso3 ordem2 eco2 filtro3 contar1',5:'padrao5 grupos4 robo6 intruso3 ordem2 eco2 filtro3 contar1',
6:'padrao4 grupos2 robo4 defeito2 intruso1 ordem2 eco2 filtro2 maquina1 tesouro2 ordena1 contar1 vezes1 seq1',
7:'padrao2 robo2 defeito2 vezes3 repita3 ordem2 eco1 filtro3 maquina2 tesouro2 ordena1 seq1 contar1',
8:'vezes2 defeito2 ate3 repita5 cond3 filtro3 maquina2 tesouro2 ordena1 se2 seq1',9:'repita6 cond5 ate2 filtro3 se3 maquina1 tesouro1 ordena1 mapa1 laco2 ordem1',
10:'repita4 cond7 ate1 filtro3 se3 mapa2 fila2 laco2 ordena1'},
md:{4:'tema12 pixel3 paresmd3 digita3 luz2 tecint2 tela1 passos1',5:'tema12 pixel3 paresmd3 digita3 luz2 tecint2 tela1 passos1',6:'tema12 pixel3 codigo3 paresmd2 digita3 dados2 tela1 passos1',7:'tema12 pixel3 codigo3 paresmd2 digita3 dados2 tela1 passos1',
8:'tema12 pixel3 codigo3 paresmd2 digita1 dados2 tela1 rede1 bin1',9:'tema12 pixel3 codigo3 paresmd2 dados2 tela1 rede1 bin2 digita1',10:'tema12 pixel3 codigo3 paresmd2 dados2 tela1 rede1 bin2 unid1'}};
for(const e of['cd'])PLANO[e]=Object.fromEntries([4,5,6,7,8,9,10].map(i=>[i,'tema23 parescd1 hist1 cria2']));
/* no código binário só existe pinta ou não pinta: uma cor por desenho */
const umaCor=l=>l.map((n,p)=>({m:n.m.map(x=>x.replace(/[^.]/g,'agrvln'[p%6]))}));
const faixa=i=>i<6?4:i<8?6:i<10?8:10;

/* os jogos antigos ganham as fases 4, 5 e 6 */
function completa(i,j){const V=j.niveis,ch='v'+j.id,r=G.sorteio(ch);let m;
  const novo={robo:()=>j.vezes&&j.rep&&j.ate||j.rep?(j.ate?G.ate(ch,i,2).map(n=>({...n,lim:n.lim+1})):G.vezes(ch,i,2).map(n=>({...n,lim:n.lim+1}))):j.vezes?G.vezes(ch,i,1):j.ate?G.ate(ch,i,1):V[0].ini?G.defeito(ch,i,1):G.robo(ch,i,1),pixel:()=>j.modo=='binario'?umaCor(G.desenhos(ch,i,1)):j.modo=='espelho'?G.desenhos(ch,i,1):[...G.desenhos(ch,i,1).slice(0,5),G.desenhos(ch,i,0)[4]],cifra:()=>G.codigo(ch,i,i<7?'figura':'binario'),grafo:()=>G.mapa(ch,i,['🏠','🏫','🌳','🏪','⛲','🏥','🏟️']),binario:()=>G.binario(ch,i,1),
   ordem:()=>j.id=='7cd3'?historia(9,'tempo'):historia(i,i<6?'casa':'problema'),
   editor:()=>['Crie um animal imaginário.','Crie uma paisagem.','Crie um cartaz para a sala.'].flatMap((pede,p)=>[0,0].map(()=>({n:[10,12,14][p],pede:j.anim?['Anime uma estrela brilhando.','Anime um foguete subindo.','Anime uma flor crescendo.'][p]:pede})))}[j.tipo];
  if(novo){const n=novo();m=j.tipo=='editor'?[n[0],n[2],n[4]]:n.slice(3)}
  else if(j.tipo=='escolha'){const t=V.map(l=>r.mix(l));m=[[t[0][0],t[1][0],t[2][0]],[t[0][1],t[1][1],t[2][1]],[t[2].at(-1),t[1].at(-1),t[0].at(-1),t[2][0]]]}
  else if(j.tipo=='memoria'){const t=[];V.flatMap(n=>n.pares).forEach(p=>{if(!t.some(q=>q[0]==p[0]||q[1]==p[1]))t.push(p)});m=[4,5,6].map(q=>({pares:r.tira(t,Math.min(q,t.length))}))}
  else if(j.tipo=='selecionar'){m=V[0].regra?G.filtro(ch,i,1).slice(3):[4,5,6].map(q=>{const t=r.mix(V.flatMap(n=>n.itens)),s=t.filter(x=>x[2]),n=t.filter(x=>!x[2]);return{itens:r.mix([...s.slice(0,Math.ceil(q/2)),...n.slice(0,q>>1)])}})}
  else{const grupos={};V.forEach(n=>(grupos[n.cestos.join()]=grupos[n.cestos.join()]||[]).push(n));const g=Object.values(grupos);
    m=[0,1,2].map(p=>{const l=g[p%g.length],itens=[...new Map(l.flatMap(n=>n.itens).map(x=>[x[0],x])).values()],c=l[0].cestos.map((_,k)=>r.mix(itens.filter(x=>x[1]==k))),out=[];for(let q=0;out.length<Math.min(itens.length,5+p);q++)c.forEach(x=>x[q]&&out.push(x[q]));return{cestos:l[0].cestos,itens:out}})}
  j.niveis=[...V,...m]}

for(const i of[4,5,6,7,8,9,10]){const novos=[];
  JOGOS[i].filter(j=>j.eixo!='cc').forEach(j=>completa(i,j));
  for(const e of['pc','md','cd']){const l=[];
    PLANO[e][i].split(' ').forEach(s=>{const[,f,q]=s.match(/([a-z]+)(\d+)/),F=FAM[f];
      for(let k=0;k<+q;k++){const id=`${i}${e}-${f}${k+1}`,pos=(k+.5)/q;
        if(f=='tema'){const[h,fg,nome,A,B,a,b]=TEMAS[e][faixa(i)].split('\n')[k].split('|');l.push([pos,{id,eixo:e,nome,fig:fg,tipo:'separar',hab:HAB[i][h]||'',fala:oi+TX.tema,niveis:G.tema(id,i,[A,B,a.split(';'),b.split(';')])}]);continue}
        const n=(typeof F.n=='function'?F.n(i):F.n)[k];
        l.push([pos,{id,eixo:e,nome:n[1],fig:n[0],tipo:F.t,...(typeof F.x=='function'?F.x(i,k):F.x),hab:HAB[i][F.h]||'',fala:oi+F.f,niveis:F.g(id,i,k)}])}});
    novos.push(...l.sort((a,b)=>a[0]-b[0]).map(x=>x[1]))}
  JOGOS[i].push(...novos);
  JOGOS[i].filter(j=>j.eixo!='cc').forEach(j=>{j.aula=JOGOS[i].filter(x=>x.eixo==j.eixo).indexOf(j)+1})}
})();
