/* JOGOS DE 7 ANOS (2º ano) E 8 ANOS (3º ano) */
const VF=['👍|Verdadeiro','👎|Falso'];
JOGOS[7] = [
 {id:'7pc1',eixo:'pc',nome:'Repete que fica fácil',fig:'🔂',tipo:'robo',vezes:1,hab:'EF02CO02',fala:'Oi, turma! Em vez de colocar a mesma seta várias vezes, clique na seta do programa para ela repetir. Use poucos blocos!',niveis:[
  {g:['R...E'],lim:1},{g:['R...','###.','...E'],lim:2},{g:['R....','####.','E....'],lim:3}]},
 {id:'7pc2',eixo:'pc',nome:'Achando o erro',fig:'🐞',tipo:'robo',hab:'EF02CO02',fala:'Oi, turma! Este programa tem um erro, que a gente chama de bug. Aperte ir para ver o que acontece. Depois conserte!',niveis:[
  {g:['R..','..E'],ini:'RDL'},{g:['R...','.##.','...E'],ini:'RRRDR'},{g:['..E.','.#..','R#..'],ini:'UURDR'}]},
 {id:'7pc3',eixo:'pc',nome:'Detetive de atributos',fig:'🔍',tipo:'selecionar',hab:'EF02CO01',fala:'Oi, turma! Atributo é uma característica. Leia a pista e clique em todos que combinam com ela!',niveis:[
  {regra:'Tem asas',itens:[['🦋','Borboleta',1],['🐟','Peixe',0],['🐝','Abelha',1],['🐶','Cachorro',0],['🦅','Águia',1]]},
  {regra:'É vermelho e é um círculo',itens:[['{c-vm}','',1],['{q-vm}','',0],['{c-az}','',0],['{t-vm}','',0]]},
  {regra:'Tem rodas e não tem motor',itens:[['🚲','Bicicleta',1],['🚗','Carro',0],['🛴','Patinete de empurrar',1],['🚌','Ônibus',0],['⛵','Barco a vela',0]]}]},
 {id:'7pc4',eixo:'pc',nome:'Peixinho nas coordenadas',fig:'🐠',tipo:'pixel',modo:'lista',hab:'EF02CO01',fala:'Oi, turma! Leia a linha e a coluna e pinte os quadradinhos certos. Que desenho vai aparecer?',niveis:[
  {m:['..a..','.aaa.','aaaaa','..a..','..a..']},{m:['......','l..ll.','llllpl','llllll','l..ll.','......']},{m:['..vv..','.vvvv.','vvvvvv','.aaaa.','.amma.','.amma.']}]},
 {id:'7pc5',eixo:'pc',nome:'Cada máquina, seus comandos',fig:'🎛️',tipo:'escolha',hab:'EF02CO03',fala:'Oi, turma! Cada máquina entende os seus próprios comandos. Qual comando é dela?',niveis:[
  [{p:'Qual comando é do micro-ondas?',o:['⏲️|Esquentar 1 minuto','📺|Mudar de canal','🧺|Centrifugar'],c:0},{p:'Qual comando é da televisão?',o:['❄️|Gelar','🔊|Aumentar o volume','🖨️|Imprimir'],c:1}],
  [{p:'Qual comando é da máquina de lavar?',o:['🌀|Enxaguar','📸|Tirar foto','📞|Ligar para alguém'],c:0},{p:'Qual comando é do elevador?',o:['🔢|Ir para o 3º andar','🎵|Tocar música','🧼|Lavar'],c:0}],
  [{p:'O que a máquina de lanches faz primeiro?',o:['🥨|Entrega o lanche','🔢|Lê o número escolhido'],c:1},{p:'O caixa do mercado faz “bip!”. O que ele leu?',v:'🛒',o:['📊|O código de barras','🎨|A cor da sacola'],c:0},{p:'Se eu apertar “canal” no micro-ondas, ele entende?',o:['Sim','Não, esse comando não é dele'],c:1}]]},
 {id:'7md1',eixo:'md',nome:'Hardware ou software?',fig:'🖥️',tipo:'separar',hab:'EF02CO04',fala:'Oi, turma! Hardware é o que dá para tocar com a mão. Software são os programas. Separe!',niveis:[
  {cestos:['✋ Hardware','💾 Software'],itens:[['{p-mouse}',0],['🎮 Um jogo',1],['{p-teclado}',0],['🎨 Programa de desenho',1]]},
  {cestos:['✋ Hardware','💾 Software'],itens:[['{p-monitor}',0],['🌐 Navegador de internet',1],['{p-fone}',0],['🧮 Calculadora do celular',1],['🖨️ Impressora',0]]},
  {cestos:['✋ Hardware','💾 Software'],itens:[['🔋 Bateria',0],['🗺️ Aplicativo de mapa',1],['📷 Câmera',0],['📝 Editor de texto',1],['{p-gabinete}',0],['🎵 Aplicativo de música',1]]}]},
 {id:'7md2',eixo:'md',nome:'Quem faz o quê?',fig:'🧩',tipo:'memoria',hab:'EF02CO04',fala:'Oi, turma! Junte cada peça do computador com o que ela faz!',niveis:[
  {pares:[['{p-mouse}','Move a setinha'],['{p-teclado}','Escreve'],['{p-monitor}','Mostra a imagem']]},{pares:[['{p-fone}','Toca o som'],['🖨️','Põe no papel'],['📷','Capta a imagem'],['🎤','Capta a voz']]},{pares:[['{p-gabinete}','Guarda as peças'],['🔋','Dá energia'],['🌐','Abre os sites'],['📝','Digita textos'],['🎨','Faz desenhos']]}]},
 {id:'7md3',eixo:'md',nome:'Espelho de pixels',fig:'🦋',tipo:'pixel',modo:'espelho',hab:'EF02CO01',fala:'Oi, turma! O desenho está pela metade. Pinte o outro lado igualzinho, como em um espelho!',niveis:[
  {m:['r..r','rrrr','.rr.','r..r']},{m:['.v..v.','vvvvvv','vvvvvv','.vvvv.','..vv..']},{m:['r......r','rr.pp.rr','rmrpprmr','rrrpprrr','.rrpprr.','rmrpprmr','rr.pp.rr']}]},
 {id:'7cd1',eixo:'cd',nome:'Clicar com cuidado',fig:'🖱️',tipo:'escolha',hab:'EF02CO06',fala:'Oi, turma! Antes de clicar, pense! Qual é a atitude mais segura?',niveis:[
  [{p:'Pulou uma janela: “Seu tablet está com vírus! Clique já!”',v:'⚠️',o:['Fecho e aviso um adulto','Clico já'],c:0},{p:'O carregador está com o fio descascado.',v:'🔌',o:['Não toco e aviso','Uso assim mesmo'],c:0}],
  [{p:'Um jogo pede para comprar moedas.',v:'💰',o:['Falo com a minha família','Compro escondido'],c:0},{p:'Posso usar o celular ligado na tomada perto da água?',v:'💧',o:['Não, é perigoso','Sim, é rapidinho'],c:0}],
  [{p:'Um site pede o seu endereço para liberar um jogo.',o:['Saio e conto para um adulto','Escrevo o endereço'],c:0},{p:'Terminei de usar o computador da escola. E agora?',o:['Saio da minha conta','Deixo tudo aberto'],c:0},{p:'Qual senha é mais difícil de adivinhar?',o:['123456','maria','Lua8Verde3Pato'],c:2}]]},
 {id:'7cd2',eixo:'cd',nome:'Tecnologia nas profissões',fig:'👩‍🚒',tipo:'memoria',hab:'EF02CO05',fala:'Oi, turma! Quem usa cada tecnologia no trabalho? Encontre os pares!',niveis:[
  {pares:[['📷','Fotógrafa'],['🚜','Agricultor'],['🎤','Cantora']]},{pares:[['✈️','Piloto'],['🔬','Cientista'],['🚑','Socorrista'],['💻','Programadora']]},{pares:[['🔭','Astrônoma'],['🎥','Cineasta'],['🌡️','Enfermeiro'],['🚒','Bombeira'],['📈','Economista']]}]},
 {id:'7cd3',eixo:'cd',nome:'Antes e hoje',fig:'📻',tipo:'ordem',hab:'EF02CO05',fala:'Oi, turma! A tecnologia muda com o tempo. Coloque da mais antiga para a mais nova!',niveis:[
  {passos:[['✉️','Carta de papel'],['☎️','Telefone com fio'],['📱','Celular com internet']]},
  {passos:[['🕯️','Vela'],['💡','Lâmpada elétrica'],['📱','Lâmpada que liga pelo celular']]},
  {passos:[['📻','Rádio'],['📺','Televisão de tubo'],['💻','Vídeo na internet'],['🤖','Assistente que conversa']]}]}
];
JOGOS[8] = [
 {id:'8pc1',eixo:'pc',nome:'Verdadeiro ou falso?',fig:'⚖️',tipo:'escolha',fixo:1,hab:'EF03CO01',fala:'Oi, turma! O computador só entende verdadeiro ou falso. Pense bem em cada frase, principalmente quando ela tem a palavra não!',niveis:[
  [{p:'5 + 3 é igual a 8.',o:VF,c:0},{p:'A baleia não é um peixe.',v:'🐋',o:VF,c:0},{p:'Toda ave sabe voar.',v:'🐧',o:VF,c:1}],
  [{p:'Nenhuma figura é azul.',v:'{c-vm} {q-am} {t-vd}',o:VF,c:0},{p:'Todas as figuras são quadrados.',v:'{q-vm} {q-am} {c-vd}',o:VF,c:1},{p:'10 não é maior que 7.',o:VF,c:1}],
  [{p:'Existe pelo menos um triângulo.',v:'{q-vm} {t-am} {c-vd}',o:VF,c:0},{p:'Não é verdade que 4 é par.',o:VF,c:1},{p:'Se hoje é segunda, então amanhã é terça.',o:VF,c:0}]]},
 {id:'8pc2',eixo:'pc',nome:'Repita até o muro',fig:'🧱',tipo:'robo',ate:1,hab:'EF03CO02',fala:'Oi, turma! A seta roxa quer dizer: repita até encontrar o muro. Eu vou deslizando e só paro no muro! Use poucos blocos.',niveis:[
  {g:['R.....','#####.','.....E'],lim:2},{g:['R....#','.##...','.#....','.####.','....E#'],lim:2},{g:['R....#','####..','#....#','#.####','#...E#'],lim:5}]},
 {id:'8pc3',eixo:'pc',nome:'Dividir para resolver',fig:'🍕',tipo:'separar',hab:'EF03CO03',fala:'Oi, turma! Um problema grande fica fácil quando a gente divide em partes. Em qual parte entra cada tarefa?',niveis:[
  {cestos:['🎈 Decoração','🍰 Comida'],itens:[['Encher balões',0],['Fazer o bolo',1],['Pendurar bandeirinhas',0],['Comprar suco',1]]},
  {cestos:['🚌 Transporte','🎒 Mochila','📋 Autorização'],itens:[['Chamar o ônibus',0],['Levar água',1],['Pedir a assinatura da família',2],['Marcar a hora da saída',0],['Colocar o lanche',1]]},
  {cestos:['🎭 Personagens','🗺️ Cenário','📜 Regras'],itens:[['Desenhar o herói',0],['Criar a floresta',1],['Decidir como ganhar pontos',2],['Escolher a roupa da vilã',0],['Desenhar o castelo',1],['Decidir quantas vidas tem',2]]}]},
 {id:'8pc4',eixo:'pc',nome:'A chave de perguntas',fig:'🗝️',tipo:'escolha',hab:'EF03CO01',fala:'Oi, turma! Junte todas as pistas e descubra quem é. Uma pista errada já elimina o suspeito!',niveis:[
  [{p:'Tem pelos, não late e faz miau.',o:['🐶','🐱','🐦'],c:1},{p:'Voa, não tem penas e faz mel.',o:['🐝','🦅','🐟'],c:0}],
  [{p:'Vive na água, não é peixe e tem 8 braços.',o:['🐙','🐟','🐸'],c:0},{p:'Tem 4 lados iguais e não é azul.',o:['{q-az}','{q-la}','{t-la}'],c:1}],
  [{p:'É número par, maior que 10 e menor que 14.',o:['8','11','12','14'],c:2},{p:'Não é redondo, não é vermelho e tem 3 lados.',o:['{t-vm}','{c-vd}','{t-vd}','{q-vd}'],c:2},{p:'Tem rodas, não usa gasolina e precisa de pedal.',o:['🚗','🚲','🛹'],c:1}]]},
 {id:'8md1',eixo:'md',nome:'Entrada e saída',fig:'↔️',tipo:'separar',hab:'EF03CO06',fala:'Oi, turma! Peças de entrada levam informação para dentro do computador. Peças de saída trazem para fora. Separe!',niveis:[
  {cestos:['⬇️ Entrada','⬆️ Saída'],itens:[['{p-teclado}',0],['{p-monitor}',1],['{p-mouse}',0],['{p-fone}',1]]},
  {cestos:['⬇️ Entrada','⬆️ Saída'],itens:[['🎤 Microfone',0],['🖨️ Impressora',1],['📷 Câmera',0],['🔊 Caixa de som',1]]},
  {cestos:['⬇️ Entrada','⬆️ Saída','🔄 As duas'],itens:[['📱 Tela de toque',2],['🌡️ Sensor de temperatura',0],['📽️ Projetor',1],['🎧 Fone com microfone',2],['📷 Leitor de QR code',0]]}]},
 {id:'8md2',eixo:'md',nome:'Cada dado no seu formato',fig:'📅',tipo:'separar',hab:'EF03CO05',fala:'Oi, turma! Cada dado tem um formato certo: número, data, hora ou texto. Coloque cada um no seu lugar!',niveis:[
  {cestos:['🔢 Número','🔤 Texto'],itens:[['27',0],['Ana',1],['140',0],['Recife',1]]},
  {cestos:['📅 Data','🕐 Hora','🔢 Número'],itens:[['15/03/2027',0],['14:30',1],['350',2],['07/09/2027',0],['08:15',1]]},
  {cestos:['📅 Data','🕐 Hora','🔤 Texto','🔢 Número'],itens:[['25/12/2027',0],['23:59',1],['Amarelo',2],['1000',3],['06:00',1],['Escola',2]]}]},
 {id:'8md3',eixo:'md',nome:'Imagem feita de números',fig:'🔢',tipo:'pixel',modo:'numero',hab:'EF03CO05',fala:'Oi, turma! Dentro do computador, a imagem é guardada como números. Transforme os números em desenho!',niveis:[
  {m:['..mm..','.mmmm.','mpmmpm','mmmmmm','mpmmpm','.mppm.']},{m:['...v...','..vvv..','.vvvvv.','.accca.','.acaca.','.acaca.']},{m:['..gggg..','.gggggg.','gpggggpg','gggggggg','ggvvvvgg','.gggggg.','.g.gg.g.']}]},
 {id:'8md4',eixo:'md',nome:'Perguntas para os dados',fig:'📊',tipo:'escolha',hab:'EF03CO04',fala:'Oi, turma! Olhe os dados e descubra a informação!',niveis:[
  [{p:'Fruta preferida da turma. Qual ganhou?',v:'🍎🍎🍎 · 🍌🍌🍌🍌🍌 · 🍇🍇',o:['🍎','🍌','🍇'],c:1},{p:'Quantas crianças escolheram uva?',v:'🍎🍎🍎 · 🍌🍌🍌🍌🍌 · 🍇🍇',o:['2','3','5'],c:0}],
  [{p:'Chuva: segunda 5 mm, terça 0 mm, quarta 12 mm. Em que dia não choveu?',v:'🌧️',o:['Segunda','Terça','Quarta'],c:1},{p:'E em que dia choveu mais?',v:'5 · 0 · 12',o:['Segunda','Terça','Quarta'],c:2}],
  [{p:'“38” sozinho é só um dado. O que transforma em informação?',o:['“A febre do João é de 38 graus”','“38 38 38”','“Trinta e oito”'],c:0},{p:'Dentro do saco há 4 bolas vermelhas e 1 azul. O que é mais provável sair?',v:'{c-vm} {c-vm} {c-vm} {c-vm} {c-az}',o:['Vermelha','Azul'],c:0},{p:'Que pergunta esta lista responde? “Ana 8, Beto 9, Caio 8”',o:['Quantos anos cada um tem?','Onde eles moram?'],c:0}]]},
 {id:'8cd1',eixo:'cd',nome:'Posso compartilhar?',fig:'📤',tipo:'separar',hab:'EF03CO09',fala:'Oi, turma! O que vai para a internet pode ficar lá para sempre. Pense antes: posso compartilhar?',niveis:[
  {cestos:['📤 Posso','🔒 Melhor não'],itens:[['Um desenho que eu fiz',0],['A foto do meu documento',1],['Uma receita de bolo',0],['A senha do jogo',1]]},
  {cestos:['📤 Posso','🔒 Melhor não'],itens:[['Onde estou agora',1],['Dica de um livro',0],['Foto de um colega sem pedir',1],['Curiosidade sobre os animais',0]]},
  {cestos:['📤 Posso','🔒 Melhor não'],itens:[['O horário em que a casa fica vazia',1],['Meu trabalho de Ciências, sem meus dados',0],['Uma piada que ofende alguém',1],['O placar do jogo da turma',0],['O telefone da minha avó',1]]}]},
 {id:'8cd2',eixo:'cd',nome:'Detetive da pesquisa',fig:'🔎',tipo:'escolha',hab:'EF03CO07',fala:'Oi, turma! Para achar o que a gente procura na internet, é preciso usar boas palavras. Qual pesquisa é a melhor?',niveis:[
  [{p:'Quero saber o que a onça come.',v:'🐆',o:['onça alimentação','bicho','o que é aquilo'],c:0},{p:'Quero saber a altura do Cristo Redentor.',o:['altura Cristo Redentor','estátua grande','Rio'],c:0}],
  [{p:'Qual site parece mais confiável para estudar os planetas?',v:'🌍',o:['Site de um museu de astronomia','Blog sem autor e sem data'],c:0},{p:'Dois sites dizem coisas diferentes. O que eu faço?',o:['Procuro em mais um lugar','Fico com o mais bonito'],c:0}],
  [{p:'A inteligência artificial respondeu a minha pergunta. E agora?',v:'🤖',o:['Confiro em outra fonte, porque ela pode errar','Copio, porque ela nunca erra'],c:0},{p:'Usei um texto de um site no trabalho. O que não pode faltar?',o:['Dizer de onde eu tirei','Mudar a cor da letra'],c:0},{p:'O que mostra que uma página é antiga?',o:['A data','O tamanho da foto'],c:0}]]},
 {id:'8cd3',eixo:'cd',nome:'Meu pixel art',fig:'🖌️',tipo:'editor',hab:'EF03CO08',fala:'Oi, turma! Agora o artista é você! Crie o seu desenho com pixels e depois clique em pronto.',niveis:[
  {n:8,pede:'Crie um bichinho.'},{n:10,pede:'Crie um robô.'},{n:12,pede:'Crie o lugar dos seus sonhos.'}]}
];
