/* JOGOS DE 9 ANOS (4º ano) E DE 10 E 11 ANOS (5º ano) */
JOGOS[9] = [
 {id:'9pc1',eixo:'pc',nome:'Desenho por coordenadas',fig:'🗺️',tipo:'pixel',modo:'lista',hab:'EF04CO01',fala:'Oi, turma! Uma grade com linhas e colunas se chama matriz. Siga as coordenadas e descubra o desenho!',niveis:[
  {m:['..a...','..aa..','..aaa.','..a...','nnnnnn','.nnnn.']},{m:['...v....','..vvv...','..ccc...','..ccc...','.vcccv..','.v.l.v..','...l....']},{m:['.pp..pp.','.pggggp.','.gggggg.','.gpggpg.','.gggggg.','.ggvvgg.','..gggg..','..g..g..']}]},
 {id:'9pc2',eixo:'pc',nome:'Laço dentro do laço',fig:'🌀',tipo:'robo',vezes:1,rep:1,hab:'EF04CO03',fala:'Oi, turma! Dá para repetir uma seta e dá para repetir o programa inteiro. Um laço dentro do outro! Use poucos blocos.',niveis:[
  {g:['###E','##..','#..#','R.##'],lim:2},{g:['R..####','##.####','##...##','####.##','####..E'],lim:2},{g:['######E','######.','###....','###.###','....###','.######','R######'],lim:2}]},
 {id:'9pc3',eixo:'pc',nome:'Consertando laços',fig:'🐞',tipo:'robo',vezes:1,rep:1,hab:'EF04CO03',fala:'Oi, turma! Este laço tem um bug. Aperte ir, observe onde dá errado e conserte!',niveis:[
  {g:['R....E'],ini:'R3',lim:1},{g:['R..##','##.##','##..E'],ini:'R2D1',rep0:2,lim:2},{g:['E..###','##.###','##...#','####.#','####.R'],ini:'U2L1',rep0:2,lim:4}]},
 {id:'9pc4',eixo:'pc',nome:'Ficha de cadastro',fig:'🗂️',tipo:'memoria',hab:'EF04CO02',fala:'Oi, turma! Um registro guarda vários dados sobre a mesma coisa. Junte cada campo com o seu valor!',niveis:[
  {pares:[['Nome','Bolinha'],['Animal','Cachorro'],['Idade','3 anos']]},{pares:[['Título','O Menino Maluquinho'],['Autor','Ziraldo'],['Tipo','Livro'],['Prateleira','B4']]},{pares:[['Cidade','Salvador'],['Estado','Bahia'],['CEP','40000-000'],['País','Brasil'],['Região','Nordeste']]}]},
 {id:'9md1',eixo:'md',nome:'Cartões binários',fig:'🃏',tipo:'binario',hab:'EF04CO05',fala:'Oi, turma! O computador só usa zero e um. Ligue os cartões certos para somar o número pedido!',niveis:[
  {bits:3,alvos:[3,5,6]},{bits:4,alvos:[9,12,7]},{bits:5,alvos:[17,22,31]}]},
 {id:'9md2',eixo:'md',nome:'Imagem em binário',fig:'👾',tipo:'pixel',modo:'binario',hab:'EF04CO05',fala:'Oi, turma! Um quer dizer pinte. Zero quer dizer deixe em branco. Leia o código e revele a imagem!',niveis:[
  {m:['.a.a.','aaaaa','aaaaa','.aaa.','..a..']},{m:['.gggg.','g.gg.g','gggggg','.g..g.','g....g']},{m:['..r..r..','...rr...','..rrrr..','.r.rr.r.','rrrrrrrr','r.rrrr.r','r.r..r.r','...rr...']}]},
 {id:'9md3',eixo:'md',nome:'Letras em código',fig:'🔐',tipo:'cifra',hab:'EF04CO04',fala:'Oi, turma! Para guardar letras, o computador usa códigos. Use a tabela e decifre a palavra!',niveis:[
  {chave:{'001':'B','010':'I','011':'T','100':'A'},msg:'BIT'},{chave:{'0001':'P','0010':'I','0011':'X','0100':'E','0101':'L','0110':'O'},msg:'PIXEL'},{chave:{'•—':'A','—•••':'B','—•—•':'C','—••':'D','•':'E','——•':'G','——':'M','———':'O','•—•':'R'},msg:'CAMERA'}]},
 {id:'9cd1',eixo:'cd',nome:'Detetive de notícias',fig:'📰',tipo:'escolha',hab:'EF04CO08',fala:'Oi, turma! Nem tudo o que aparece na internet é verdade. Investigue antes de acreditar!',niveis:[
  [{p:'“URGENTE!!! Compartilhe antes que apaguem!” O que você faz?',v:'🚨',o:['Desconfio e pesquiso','Mando para todo mundo'],c:0},{p:'O que ajuda a confiar em uma notícia?',o:['Tem autor, data e fonte','Tem muitos pontos de exclamação'],c:0}],
  [{p:'A foto mostra um tubarão na rua alagada. Como descobrir se é real?',v:'🦈',o:['Procuro a foto em outros sites confiáveis','Se é foto, é verdade'],c:0},{p:'A notícia diz “chove forte amanhã”, mas a data é de 2019.',v:'📅',o:['É antiga, não vale para amanhã','Vou pegar o guarda-chuva'],c:0}],
  [{p:'Qual manchete parece mais confiável?',o:['“Vacinação começa segunda, informa a prefeitura”','“Médicos ODEIAM este truque!!!”'],c:0},{p:'Percebi que mandei uma notícia falsa. E agora?',o:['Aviso as pessoas e corrijo','Finjo que não vi'],c:0},{p:'Uma imagem pode ter sido feita por inteligência artificial?',v:'🤖',o:['Pode, por isso eu confiro','Não, imagem é sempre real'],c:0}]]},
 {id:'9cd2',eixo:'cd',nome:'Dados com respeito',fig:'🤲',tipo:'separar',hab:'EF04CO07',fala:'Oi, turma! Quando a gente faz uma pesquisa com os colegas, precisa cuidar dos dados deles. Está certo ou não?',niveis:[
  {cestos:['✅ Com respeito','🚫 Sem respeito'],itens:[['Explicar para que é a pesquisa',0],['Mostrar a resposta de um colega para rir',1],['Perguntar se a pessoa quer participar',0],['Obrigar a responder',1]]},
  {cestos:['✅ Com respeito','🚫 Sem respeito'],itens:[['Esconder o rosto na foto',0],['Inventar respostas',1],['Guardar só o necessário',0],['Publicar o telefone do colega',1]]},
  {cestos:['✅ Com respeito','🚫 Sem respeito'],itens:[['Mostrar só o total da turma',0],['Contar quem tirou nota baixa',1],['Apagar os dados quando acabar',0],['Passar a lista para um desconhecido',1],['Corrigir um dado errado',0]]}]},
 {id:'9cd3',eixo:'cd',nome:'Estúdio de pixel art',fig:'🎨',tipo:'editor',hab:'EF04CO06',fala:'Oi, turma! Crie o seu conteúdo digital, pixel por pixel. Depois clique em pronto!',niveis:[
  {n:10,pede:'Crie um símbolo para a sua turma.'},{n:12,pede:'Crie um cenário de jogo.'},{n:16,pede:'Crie o seu personagem.'}]}
];
JOGOS[10] = [
 {id:'10pc1',eixo:'pc',nome:'O menor caminho',fig:'🛣️',tipo:'grafo',hab:'EF05CO02',fala:'Oi, turma! Pontos ligados por linhas formam um grafo. Clique nos pontos e ache o caminho com a menor soma!',niveis:[
  {nos:[[80,180,'🏠'],[300,70,'🌳'],[300,290,'🏪'],[520,180,'🏫']],ar:[[0,1,2],[1,3,3],[0,2,4],[2,3,4]],de:0,ate:3},
  {nos:[[70,180,'🏠'],[230,60,'🌳'],[230,300,'🏪'],[400,180,'⛲'],[540,180,'🏫']],ar:[[0,1,5],[0,2,2],[1,3,1],[2,3,3],[3,4,2],[1,4,6]],de:0,ate:4},
  {nos:[[60,180,'🏠'],[200,60,'🌳'],[200,300,'🏪'],[340,180,'⛲'],[450,60,'🏥'],[450,300,'🏟️'],[560,180,'🏫']],ar:[[0,1,3],[0,2,2],[1,3,4],[2,3,2],[1,4,5],[3,4,1],[3,5,5],[2,5,6],[4,6,3],[5,6,1]],de:0,ate:6}]},
 {id:'10pc2',eixo:'pc',nome:'Filtros E, OU, NÃO',fig:'🧮',tipo:'selecionar',hab:'EF05CO03',fala:'Oi, turma! Com o E, as duas partes precisam ser verdade. Com o OU, basta uma. O NÃO inverte tudo! Clique em quem passa no filtro.',niveis:[
  {regra:'Azul E quadrado',itens:[['{q-az}','',1],['{c-az}','',0],['{q-vm}','',0],['{t-az}','',0],['{q-am}','',0]]},
  {regra:'Vermelho OU círculo',itens:[['{q-vm}','',1],['{c-az}','',1],['{q-am}','',0],['{c-vm}','',1],['{t-vd}','',0],['{t-vm}','',1]]},
  {regra:'(Amarelo OU verde) E NÃO triângulo',itens:[['{q-am}','',1],['{t-vd}','',0],['{c-vd}','',1],['{c-az}','',0],['{t-am}','',0],['{e-am}','',1]]}]},
 {id:'10pc3',eixo:'pc',nome:'SE… ENTÃO… SENÃO',fig:'🔀',tipo:'escolha',hab:'EF05CO04',fala:'Oi, turma! O programa toma decisões com SE, ENTÃO e SENÃO. Siga a regra e diga o que acontece!',niveis:[
  [{v:'SE está chovendo ENTÃO leve o guarda-chuva SENÃO leve o boné',p:'Hoje faz sol. O que levar?',o:['☂️|Guarda-chuva','🧢|Boné'],c:1},{v:'SE a senha está certa ENTÃO abra SENÃO mostre erro',p:'A senha certa é LUA. Digitaram SOL.',o:['🔓|Abre','❌|Mostra erro'],c:1}],
  [{v:'SE pontos ≥ 10 ENTÃO medalha de ouro SENÃO medalha de prata',p:'A jogadora fez 10 pontos.',o:['🥇|Ouro','🥈|Prata'],c:0},{v:'SE o número é par ENTÃO divida por 2 SENÃO some 1',p:'O número é 7. Qual é o resultado?',o:['8','3','14'],c:0},{v:'SE tem muro na frente ENTÃO vire SENÃO avance',p:'O caminho está livre.',o:['↩️|Vira','⬆️|Avança'],c:1}],
  [{v:'x começa em 1. REPITA 3 vezes: x = x × 2',p:'Quanto vale x no final?',o:['6','8','3'],c:1},{v:'SE idade < 5 ENTÃO grátis SENÃO SE idade < 12 ENTÃO meia SENÃO inteira',p:'A criança tem 11 anos.',o:['Grátis','Meia','Inteira'],c:1},{v:'REPITA ATÉ o copo encher: coloque 50 ml',p:'No copo cabem 200 ml. Quantas vezes repete?',o:['2','4','5'],c:1}]]},
 {id:'10pc4',eixo:'pc',nome:'Fila ou pilha?',fig:'📚',tipo:'escolha',hab:'EF05CO01',fala:'Oi, turma! Na fila, quem chega primeiro sai primeiro. Na pilha, quem chega por último sai primeiro. Quem sai agora?',niveis:[
  [{p:'Fila da cantina: chegaram Ana, Beto e Caio, nesta ordem. Quem é atendido primeiro?',o:['Ana','Beto','Caio'],c:0},{p:'Pilha de pratos: coloquei o azul, depois o verde, depois o rosa. Qual eu pego primeiro?',o:['Azul','Verde','Rosa'],c:2}],
  [{p:'O botão desfazer apaga a última ação. Ele usa…',v:'↩️',o:['Fila','Pilha'],c:1},{p:'Lista de músicas: Samba, Forró, Rock. Coloquei Frevo no fim. Qual é a segunda música?',o:['Samba','Forró','Frevo'],c:1}],
  [{p:'Pilha: entra 1, entra 2, sai um, entra 3. Quem está no topo?',o:['1','2','3'],c:2},{p:'Fila: entra 1, entra 2, sai um, entra 3. Quem é o próximo a sair?',o:['1','2','3'],c:1},{p:'Quantas trocas de vizinhos ordenam 3, 1, 2?',o:['1','2','3'],c:1}]]},
 {id:'10pc5',eixo:'pc',nome:'Robô programador',fig:'🏆',tipo:'robo',vezes:1,rep:1,ate:1,hab:'EF05CO04',fala:'Oi, turma! Desafio final: você tem setas, repetições e o repita até o muro. Resolva com o menor número de blocos!',niveis:[
  {g:['R......','######.','E......'],lim:3},{g:['#####E','####..','###..#','##..##','#..###','R.####'],lim:2},{g:['R...####','###.####','###...##','#####.##','#####..E'],lim:2}]},
 {id:'10md1',eixo:'md',nome:'Por dentro do computador',fig:'🧠',tipo:'memoria',hab:'EF05CO05',fala:'Oi, turma! Dentro do gabinete mora a CPU, o cérebro do computador. Junte cada componente com a sua função!',niveis:[
  {pares:[['CPU','Faz as contas e decide'],['Memória RAM','Guarda só enquanto está ligado'],['SSD','Guarda mesmo desligado']]},{pares:[['Fonte','Distribui a energia'],['Placa-mãe','Liga todas as peças'],['Cooler','Esfria a CPU'],['Placa de vídeo','Cuida das imagens']]},{pares:[['CPU','Processa'],['Teclado','Entrada'],['Monitor','Saída'],['HD','Armazena'],['Wi-Fi','Conecta à rede']]}]},
 {id:'10md2',eixo:'md',nome:'Aqui ou na nuvem?',fig:'☁️',tipo:'separar',hab:'EF05CO06',fala:'Oi, turma! A nuvem são computadores em outro lugar, que a gente acessa pela internet. Onde está guardado cada arquivo?',niveis:[
  {cestos:['💻 Aqui no aparelho','☁️ Na nuvem'],itens:[['Foto no cartão de memória',0],['E-mail',1],['Arquivo no pen drive',0],['Vídeo de um site',1]]},
  {cestos:['💻 Aqui no aparelho','☁️ Na nuvem'],itens:[['Abre sem internet',0],['Abro de qualquer computador com a minha conta',1],['Some se o aparelho quebrar',0],['Dá para a turma editar junto',1]]},
  {cestos:['✅ É backup','🚫 Não é backup'],itens:[['Copiar o trabalho para outro lugar',0],['Mudar o nome do arquivo',1],['Guardar uma cópia na nuvem',0],['Esvaziar a lixeira',1],['Ter cópia no pen drive e no computador',0]]}]},
 {id:'10md3',eixo:'md',nome:'Arquivos e pastas',fig:'📁',tipo:'separar',hab:'EF05CO07',fala:'Oi, turma! O sistema operacional organiza os arquivos em pastas. Olhe o final do nome e guarde no lugar certo!',niveis:[
  {cestos:['🖼️ Imagens','🎵 Músicas'],itens:[['praia.jpg',0],['samba.mp3',1],['gato.png',0],['forro.mp3',1]]},
  {cestos:['🖼️ Imagens','🎬 Vídeos','📄 Textos'],itens:[['festa.mp4',1],['redacao.docx',2],['mapa.png',0],['aula.mp4',1],['leitura.pdf',2],['logo.jpg',0]]},
  {cestos:['⚙️ Sistema operacional','📱 Aplicativo'],itens:[['Windows',0],['Navegador',1],['Android',0],['Calculadora',1],['Linux',0],['Jogo de corrida',1]]}]},
 {id:'10cd1',eixo:'cd',nome:'É golpe?',fig:'🎣',tipo:'separar',hab:'EF05CO08',fala:'Oi, turma! Golpistas usam pressa, prêmio e medo para enganar. Descubra o que é golpe!',niveis:[
  {cestos:['🎣 Parece golpe','✅ Parece normal'],itens:[['Você ganhou um celular! Clique!',0],['A escola avisa: reunião na quinta',1],['Sua conta será apagada em 5 minutos!',0],['Sua amiga combinou o trabalho com você',1]]},
  {cestos:['🎣 Parece golpe','✅ Parece normal'],itens:[['Mande o código que chegou no seu celular',0],['O site da biblioteca mostra o horário',1],['Moedas grátis: só digite a sua senha',0],['O jogo pede atualização na loja oficial',1]]},
  {cestos:['🎣 Parece golpe','📢 Anúncio','ℹ️ Informação'],itens:[['Compre já o novo tênis!',1],['O tênis foi inventado há muito tempo',2],['Pague a taxa para receber o prêmio',0],['Publicidade: 50% de desconto',1],['Previsão do tempo de amanhã',2],['Primo com número novo pedindo dinheiro',0]]}]},
 {id:'10cd2',eixo:'cd',nome:'Posso usar?',fig:'©️',tipo:'escolha',hab:'EF05CO09',fala:'Oi, turma! Toda criação tem um autor. Antes de usar, a gente pergunta: eu posso?',niveis:[
  [{p:'Quero usar a foto de um site no meu trabalho.',v:'🖼️',o:['Vejo se pode e digo quem fez','Uso e digo que é minha'],c:0},{p:'Fiz uma música. De quem é o direito de autor?',v:'🎵',o:['Meu','De quem baixar primeiro'],c:0}],
  [{p:'A licença diz: “pode usar, desde que dê o crédito”. O que eu faço?',o:['Uso e escrevo o nome do autor','Uso sem dizer nada'],c:0},{p:'Copiar um texto inteiro e colocar o meu nome é…',o:['Plágio','Pesquisa'],c:0}],
  [{p:'Quero fazer um remix do desenho de uma colega.',v:'🎨',o:['Peço e conto que me inspirei nela','Mudo a cor e digo que criei'],c:0},{p:'Qual destas é uma licença que permite compartilhar?',o:['Creative Commons','Todos os direitos reservados'],c:0},{p:'Usei inteligência artificial no trabalho. O que é honesto fazer?',v:'🤖',o:['Contar que usei e como usei','Esconder'],c:0}]]},
 {id:'10cd3',eixo:'cd',nome:'Animação em 2 quadros',fig:'🎞️',tipo:'editor',anim:1,hab:'EF05CO10',fala:'Oi, turma! Desenhe o quadro um. Depois copie para o quadro dois e mude um pouquinho. Aperte animar e veja a mágica!',niveis:[
  {n:10,pede:'Anime uma carinha piscando.'},{n:12,pede:'Anime uma bola pulando.'},{n:16,pede:'Anime o seu próprio personagem.'}]}
];
