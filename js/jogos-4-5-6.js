/* JOGOS DE 4, 5 E 6 ANOS. Cada jogo: id, eixo (pc, md, cd ou cc), tipo de brincadeira, fala do robô e níveis.
   {c-az} vira um círculo azul. Formas: c círculo, q quadrado, t triângulo, e estrela. Cores: az vm am vd la rx */
window.JOGOS = {};
JOGOS[4] = [
 {id:'4pc1',eixo:'pc',nome:'Cada um no seu grupo',fig:'🧺',tipo:'separar',hab:'EI03CO01',fala:'Oi, turma! Leve cada figura para o cesto do grupo dela!',niveis:[
  {cestos:['{c-vm} Vermelho','{c-az} Azul'],itens:[['{q-vm}',0],['{e-az}',1],['{t-vm}',0],['{c-az}',1]]},
  {cestos:['{c-la} Círculo','{q-la} Quadrado'],itens:[['{c-vd}',0],['{q-az}',1],['{c-vm}',0],['{q-am}',1]]},
  {cestos:['🐶 Bichos','🍎 Frutas'],itens:[['🐱',0],['🍌',1],['🐰',0],['🍇',1],['🐸',0],['🍓',1]]}]},
 {id:'4pc2',eixo:'pc',nome:'Quem vem depois?',fig:'🔁',tipo:'escolha',hab:'EI03CO01',fala:'Oi, turma! Olhe a fila. Ela se repete! Quem vem depois?',niveis:[
  [{v:'{c-vm} {c-az} {c-vm} ?',o:['{c-az}','{c-am}'],c:0},{v:'🐶 🐱 🐶 ?',o:['🐱','🐟'],c:0},{v:'{q-vd} {q-am} {q-vd} ?',o:['{q-vm}','{q-am}'],c:1}],
  [{v:'🍎 🍌 🍎 🍌 ?',o:['🍎','🍌','🍇'],c:0},{v:'{e-am} {c-az} {e-am} {c-az} ?',o:['{c-az}','{e-am}'],c:1},{v:'🚗 🚲 🚗 🚲 ?',o:['🚗','🚲'],c:0}],
  [{v:'🐸 🐸 🦋 🐸 🐸 ?',o:['🦋','🐸'],c:0},{v:'{t-vd} {t-vd} {c-la} {t-vd} {t-vd} ?',o:['{t-vd}','{c-la}'],c:1},{v:'🌞 🌙 🌙 🌞 🌙 ?',o:['🌞','🌙'],c:1}]]},
 {id:'4pc3',eixo:'pc',nome:'Leve-me até a estrela',fig:'⭐',tipo:'robo',hab:'EI03CO03',fala:'Oi, turma! Clique nas setas para montar o meu caminho. Depois aperte o botão ir. Eu vou deslizar até a estrela!',niveis:[
  {g:['R.E']},{g:['R..','..E']},{g:['E..','...','..R']}]},
 {id:'4pc4',eixo:'pc',nome:'O que vem primeiro?',fig:'🥚',tipo:'ordem',hab:'EI03CO02',fala:'Oi, turma! O que acontece primeiro? E depois? Clique na ordem certa!',niveis:[
  {passos:[['🥚','O ovo'],['🐣','O pintinho nasce'],['🐔','A galinha']]},
  {passos:[['🌱','A plantinha'],['🌿','Ela cresce'],['🌻','A flor']]},
  {passos:[['🧦','Coloco a meia'],['👟','Coloco o tênis'],['🏃','Saio para correr']]}]},
 {id:'4md1',eixo:'md',nome:'É eletrônico?',fig:'🔌',tipo:'separar',hab:'EI03CO07',fala:'Oi, turma! O que é eletrônico precisa de tomada ou de bateria para funcionar. Separe comigo!',niveis:[
  {cestos:['🔌 É eletrônico','🍃 Não é'],itens:[['📱',0],['⚽',1],['📺',0],['🥄',1]]},
  {cestos:['🔌 É eletrônico','🍃 Não é'],itens:[['💻',0],['📚',1],['🎧',0],['🧸',1],['📷',0]]},
  {cestos:['🔌 É eletrônico','🍃 Não é'],itens:[['🎮',0],['✏️',1],['🖨️',0],['☂️',1],['🔦',0],['👟',1]]}]},
 {id:'4md2',eixo:'md',nome:'Ligado ou desligado?',fig:'💡',tipo:'escolha',hab:'EI03CO07',fala:'Oi, turma! Olhe bem: qual está ligado? Qual está desligado?',niveis:[
  [{p:'Clique na luz ligada!',o:['{l-1}','{l-0}'],c:0},{p:'Clique na luz desligada!',o:['{l-1}','{l-0}'],c:1}],
  [{p:'Clique no monitor ligado!',o:['{m-0}','{m-1}'],c:1},{p:'Clique no monitor desligado!',o:['{m-0}','{m-1}'],c:0}],
  [{p:'Clique na luz desligada!',o:['{l-1}','{l-0}','{m-1}'],c:1},{p:'Clique no monitor ligado!',o:['{l-1}','{m-1}','{m-0}'],c:1},{p:'Qual está desligado?',o:['{l-1}','{m-1}','{m-0}'],c:2}]]},
 {id:'4md3',eixo:'md',nome:'Pinte os quadradinhos',fig:'🎨',tipo:'pixel',hab:'EI03CO08',fala:'Oi, turma! Escolha a cor e pinte os quadradinhos igual ao modelo!',niveis:[
  {m:['v..v','....','....','v..v']},{m:['.mm.','mmmm','mmmm','.mm.']},{m:['aaaa','a..a','aaaa','avva']}]},
 {id:'4cd1',eixo:'cd',nome:'Hora da tela, hora de brincar',fig:'⏰',tipo:'separar',hab:'EI03CO11',fala:'Oi, turma! Separe o que a gente faz com a tela e o que a gente faz sem a tela!',niveis:[
  {cestos:['📱 Com tela','🌳 Sem tela'],itens:[['📺',0],['⚽',1],['🎮',0],['🚲',1]]},
  {cestos:['📱 Com tela','🌳 Sem tela'],itens:[['💻',0],['📚',1],['📱',0],['🏊',1],['🧩',1]]},
  {cestos:['👍 Faz bem','👎 Não faz bem'],itens:[['🌳 Brincar lá fora',0],['📱 Tela na hora de dormir',1],['💧 Beber água',0],['📺 Tela o dia todo',1]]}]},
 {id:'4cd2',eixo:'cd',nome:'Quem me ajuda?',fig:'🤝',tipo:'escolha',hab:'EI03CO10',fala:'Oi, turma! Escute a história e escolha o que é melhor fazer!',niveis:[
  [{p:'Apareceu uma coisa estranha na tela. O que eu faço?',o:['👩‍🏫|Chamo um adulto','🙈|Escondo'],c:0},{p:'Quero usar o tablet. O que eu faço?',o:['🙋|Peço antes','🤫|Pego escondido'],c:0}],
  [{p:'O colega está usando o computador. O que eu faço?',o:['😊|Espero a minha vez','😠|Puxo o mouse'],c:0},{p:'O jogo pediu o meu nome. O que eu faço?',o:['👨‍👩‍👧|Pergunto em casa','⌨️|Escrevo logo'],c:0}],
  [{p:'Estou com o olho cansado. O que eu faço?',o:['🌳|Paro e descanso','📱|Fico mais um pouco'],c:0},{p:'Um vídeo me deu medo. O que eu faço?',o:['🤗|Conto para um adulto','😨|Continuo vendo'],c:0}]]},
 {id:'4cd3',eixo:'cd',nome:'Cuidando do computador',fig:'🧼',tipo:'separar',hab:'EI03CO10',fala:'Oi, turma! O que é bom para o computador? E o que estraga? Separe comigo!',niveis:[
  {cestos:['😀 Cuida','😟 Estraga'],itens:[['👐 Mão limpa',0],['🥤 Suco em cima',1],['🖱️ Clicar devagar',0],['🔨 Bater',1]]},
  {cestos:['😀 Cuida','😟 Estraga'],itens:[['🪑 Sentar direitinho',0],['💦 Molhar',1],['🍫 Mão de chocolate',1],['🤲 Usar com carinho',0]]},
  {cestos:['😀 Cuida','😟 Estraga'],itens:[['🧹 Mesa arrumada',0],['🏃 Correr com o tablet',1],['🔌 Puxar o fio',1],['🙋 Pedir ajuda',0],['🍪 Comer em cima',1]]}]}
];
JOGOS[5] = [
 {id:'5pc1',eixo:'pc',nome:'Siga o padrão',fig:'🚦',tipo:'escolha',hab:'EI03CO01',fala:'Oi, turma! Descubra o pedacinho que se repete e escolha quem vem depois!',niveis:[
  [{v:'{c-vm} {c-am} {c-vd} {c-vm} {c-am} ?',o:['{c-vd}','{c-vm}','{c-am}'],c:0},{v:'🐶 🐱 🐰 🐶 🐱 ?',o:['🐶','🐰','🐱'],c:1},{v:'{t-az} {t-az} {q-la} {t-az} {t-az} ?',o:['{q-la}','{t-az}'],c:0}],
  [{v:'🍎 🍎 🍌 🍌 🍎 🍎 ?',o:['🍎','🍌'],c:1},{v:'{e-am} {q-rx} {q-rx} {e-am} {q-rx} ?',o:['{q-rx}','{e-am}'],c:0},{v:'👏 👏 👣 👏 👏 ?',o:['👏','👣'],c:1}],
  [{v:'{c-az} ? {c-az} {q-vm} {c-az} {q-vm}',o:['{q-vm}','{c-az}'],c:0},{v:'🌞 🌧️ 🌈 🌞 ? 🌈',o:['🌞','🌧️','🌈'],c:1},{v:'🐸 🦋 🦋 🐸 ? 🦋',o:['🐸','🦋'],c:1}]]},
 {id:'5pc2',eixo:'pc',nome:'Passo a passo',fig:'🥪',tipo:'ordem',hab:'EI03CO02',fala:'Oi, turma! Coloque os passos na ordem certa. O que a gente faz primeiro?',niveis:[
  {passos:[['🚿','Molhar as mãos'],['🧼','Passar sabão'],['💧','Enxaguar'],['👐','Secar']]},
  {passos:[['🍞','Pegar o pão'],['🧀','Colocar o queijo'],['🥪','Fechar o sanduíche'],['😋','Comer']]},
  {passos:[['🛏️','Acordar'],['🥛','Tomar café da manhã'],['🦷','Escovar os dentes'],['🎒','Pegar a mochila'],['🏫','Chegar à escola']]}]},
 {id:'5pc3',eixo:'pc',nome:'Cuidado com o muro',fig:'🧱',tipo:'robo',hab:'EI03CO04',fala:'Oi, turma! Tem muro no caminho e eu não passo por cima dele. Monte as setas e aperte ir!',niveis:[
  {g:['R#E','...']},{g:['R..','##.','E..']},{g:['R#..','.#.E','....']}]},
 {id:'5pc4',eixo:'pc',nome:'Sim ou não?',fig:'❓',tipo:'escolha',fixo:1,hab:'EI03CO06',fala:'Oi, turma! Escute a frase. Se for verdade, clique no sim. Se não for, clique no não!',niveis:[
  [{p:'O peixe vive na água.',v:'🐟',o:['👍|Sim','👎|Não'],c:0},{p:'O elefante é pequenininho.',v:'🐘',o:['👍|Sim','👎|Não'],c:1},{p:'A banana é uma fruta.',v:'🍌',o:['👍|Sim','👎|Não'],c:0}],
  [{p:'Aqui tem três estrelas.',v:'⭐ ⭐ ⭐',o:['👍|Sim','👎|Não'],c:0},{p:'Todas são azuis.',v:'{c-az} {c-vm} {c-az}',o:['👍|Sim','👎|Não'],c:1},{p:'Aqui tem um gato.',v:'🐶 🐰 🐱',o:['👍|Sim','👎|Não'],c:0}],
  [{p:'Não tem nenhum quadrado.',v:'{c-az} {t-vm} {e-am}',o:['👍|Sim','👎|Não'],c:0},{p:'Tem mais maçãs do que bananas.',v:'🍎 🍌 🍌 🍌',o:['👍|Sim','👎|Não'],c:1},{p:'O último é um triângulo.',v:'{q-az} {c-am} {t-vd}',o:['👍|Sim','👎|Não'],c:0}]]},
 {id:'5md1',eixo:'md',nome:'Desenho de pixels',fig:'🌷',tipo:'pixel',hab:'EI03CO08',fala:'Oi, turma! A tela é feita de quadradinhos chamados pixels. Pinte igual ao modelo!',niveis:[
  {m:['..v..','.vmv.','..v..','..g..','..g..']},{m:['a...a','.aaa.','amama','aaaaa','.a.a.']},{m:['..l..','.lll.','lllll','.mcm.','.mmm.']}]},
 {id:'5md2',eixo:'md',nome:'Como eu falo com a máquina?',fig:'👆',tipo:'separar',hab:'EI03CO09',fala:'Oi, turma! A gente conversa com as máquinas de vários jeitos: com o dedo, com a voz ou apertando botão. Separe comigo!',niveis:[
  {cestos:['👆 Com o toque','🗣️ Com a voz'],itens:[['📱 Tocar na tela',0],['🎤 Falar no microfone',1],['👆 Arrastar a foto',0],['🔊 Pedir uma música',1]]},
  {cestos:['👆 Com o toque','🔘 Com botão'],itens:[['📱 Tablet',0],['📺 Controle remoto',1],['🎮 Videogame',1],['📲 Celular',0]]},
  {cestos:['👆 Toque','🔘 Botão','🗣️ Voz'],itens:[['📱 Tablet',0],['⌨️ Teclado',1],['🎤 Microfone',2],['🏢 Elevador',1],['📞 Mensagem de voz',2]]}]},
 {id:'5md3',eixo:'md',nome:'Pares da tecnologia',fig:'🃏',tipo:'memoria',hab:'EI03CO09',fala:'Oi, turma! Vire as cartas e encontre os pares iguais!',niveis:[
  {pares:[['📱','📱'],['💻','💻'],['🎧','🎧']]},{pares:[['🖨️','🖨️'],['📷','📷'],['🎮','🎮'],['📺','📺']]},{pares:[['{p-mouse}','{p-mouse}'],['{p-teclado}','{p-teclado}'],['{p-monitor}','{p-monitor}'],['{p-fone}','{p-fone}'],['{p-gabinete}','{p-gabinete}']]}]},
 {id:'5cd1',eixo:'cd',nome:'Posso ou peço ajuda?',fig:'🙋',tipo:'separar',hab:'EI03CO10',fala:'Oi, turma! O que eu posso fazer sozinho, e quando eu preciso chamar um adulto?',niveis:[
  {cestos:['👍 Posso fazer','🙋 Chamo um adulto'],itens:[['🎨 Desenhar no tablet',0],['👤 Um estranho falou comigo',1],['🎵 Ouvir a música da aula',0],['🛒 Apareceu comprar',1]]},
  {cestos:['👍 Posso fazer','🙋 Chamo um adulto'],itens:[['🧩 Jogar o jogo da escola',0],['😨 Vi algo que deu medo',1],['📸 Pediram a minha foto',1],['🔇 Abaixar o volume',0]]},
  {cestos:['👍 Posso fazer','🙋 Chamo um adulto'],itens:[['🏠 Perguntaram onde eu moro',1],['⏹️ Fechar o jogo',0],['🔌 O fio está quebrado',1],['🎁 Você ganhou um prêmio',1],['🖱️ Clicar na atividade',0]]}]},
 {id:'5cd2',eixo:'cd',nome:'Gentileza na internet',fig:'💛',tipo:'escolha',hab:'EI03CO10',fala:'Oi, turma! A gente também é gentil quando usa a tecnologia. Escolha a melhor atitude!',niveis:[
  [{p:'O colega errou no jogo. O que eu digo?',o:['😊|Tenta de novo!','😝|Você não sabe'],c:0},{p:'Quero tirar uma foto da amiga.',o:['🙋|Pergunto se pode','📸|Tiro sem avisar'],c:0}],
  [{p:'Recebi um desenho do colega.',o:['💛|Digo obrigado','😒|Falo que é feio'],c:0},{p:'O volume está muito alto na sala.',o:['🎧|Coloco o fone','📢|Aumento mais'],c:0}],
  [{p:'Só tem um tablet para dois.',o:['🤝|Um de cada vez','😠|É só meu'],c:0},{p:'O amigo não quer aparecer no vídeo.',o:['👍|Respeito','🎥|Gravo mesmo assim'],c:0}]]},
 {id:'5cd3',eixo:'cd',nome:'Corpo feliz na frente da tela',fig:'🧘',tipo:'selecionar',hab:'EI03CO11',fala:'Oi, turma! Clique em tudo o que deixa o nosso corpo feliz. Depois clique em pronto!',niveis:[
  {itens:[['💧','Beber água',1],['🌳','Brincar lá fora',1],['🌙','Tela de madrugada',0],['😴','Dormir bem',1]]},
  {itens:[['🪑','Sentar direitinho',1],['👀','Descansar os olhos',1],['📱','Tela coladinha no rosto',0],['🔊','Volume no máximo',0]]},
  {itens:[['🤸','Esticar o corpo',1],['🍎','Comer longe da tela',1],['📺','Tela o dia inteiro',0],['👨‍👩‍👧','Conversar com a família',1],['🎮','Esquecer de dormir',0]]}]}
];
JOGOS[6] = [
 {id:'6pc1',eixo:'pc',nome:'Arrumando a caixa',fig:'🧸',tipo:'separar',hab:'EF01CO01',fala:'Oi, turma! Vamos organizar a caixa de brinquedos. Descubra a regra de cada cesto!',niveis:[
  {cestos:['{c-az} Cor azul','{c-vm} Cor vermelha','{c-am} Cor amarela'],itens:[['{q-az}',0],['{t-vm}',1],['{e-am}',2],['{c-az}',0],['{q-am}',2],['{e-vm}',1]]},
  {cestos:['{c-vd} Círculos','{q-vd} Quadrados','{t-vd} Triângulos'],itens:[['{q-az}',1],['{t-vm}',2],['{c-am}',0],['{t-la}',2],['{q-rx}',1],['{c-az}',0]]},
  {cestos:['📄 Papel','🥤 Plástico','🍌 Resto de comida'],itens:[['📰 Jornal',0],['🍎 Maçã mordida',2],['🥤 Copo plástico',1],['📦 Caixa',0],['🦴 Osso',2],['🛍️ Sacola plástica',1]]}]},
 {id:'6pc2',eixo:'pc',nome:'Complete o padrão',fig:'🔷',tipo:'escolha',hab:'EF01CO01',fala:'Oi, turma! Padrão é o que se repete. Olhe a sequência e complete!',niveis:[
  [{v:'{t-az} {c-am} {q-vm} {t-az} {c-am} ?',o:['{q-vm}','{t-az}','{c-am}'],c:0},{v:'1 2 3 1 2 ?',o:['1','2','3'],c:2},{v:'🍓 🍓 🍇 🍓 🍓 ?',o:['🍓','🍇'],c:1}],
  [{v:'2 4 6 8 ?',o:['9','10','12'],c:1},{v:'A B B A B ?',o:['A','B'],c:1},{v:'{e-am} {e-am} {c-rx} {c-rx} {e-am} ?',o:['{c-rx}','{e-am}'],c:1}],
  [{v:'5 10 15 ? 25',o:['20','16','30'],c:0},{v:'🐸 ? 🐸 🦋 🐸 🦋',o:['🐸','🦋'],c:1},{v:'10 9 8 ? 6',o:['5','7','9'],c:1}]]},
 {id:'6pc3',eixo:'pc',nome:'Passo a passo do dia',fig:'🦷',tipo:'ordem',hab:'EF01CO03',fala:'Oi, turma! Uma sequência de passos se chama algoritmo. Coloque este algoritmo na ordem!',niveis:[
  {passos:[['🧴','Colocar a pasta na escova'],['🦷','Escovar os dentes'],['💦','Enxaguar a boca'],['🧽','Guardar a escova limpa']]},
  {passos:[['🛑','Parar na calçada'],['👀','Olhar para os dois lados'],['✋','Esperar os carros pararem'],['🚶','Atravessar na faixa']]},
  {passos:[['🕳️','Fazer um buraco na terra'],['🌰','Colocar a semente'],['🟤','Cobrir com terra'],['💧','Regar'],['🌱','Ver a planta nascer']]}]},
 {id:'6pc4',eixo:'pc',nome:'Setas na grade',fig:'➡️',tipo:'robo',hab:'EF01CO02',fala:'Oi, turma! Eu só obedeço aos comandos. Monte o programa com as setas e aperte ir!',niveis:[
  {g:['R...','....','...E']},{g:['R.#.','#..E','....']},{g:['R#...','..#..','#...E']}]},
 {id:'6md1',eixo:'md',nome:'Código secreto de figuras',fig:'🕵️',tipo:'cifra',hab:'EF01CO05',fala:'Oi, turma! Cada figura vale uma letra. Use a tabela e descubra a palavra secreta!',niveis:[
  {chave:{'🍎':'O','⭐':'V','🐟':'A'},msg:'OVO'},{chave:{'🌙':'B','🌞':'O','🍀':'L','🎈':'A'},msg:'BOLA'},{chave:{'🚗':'G','🐱':'A','🍇':'T','🎵':'O','🌷':'R'},msg:'GAROTO'}]},
 {id:'6md2',eixo:'md',nome:'Pintando com código',fig:'🖍️',tipo:'pixel',modo:'numero',hab:'EF01CO05',fala:'Oi, turma! Cada número é uma cor. Pinte seguindo o código e veja o desenho aparecer!',niveis:[
  {m:['.v.v.','vvvvv','vvvvv','.vvv.','..v..']},{m:['..gg..','..ng..','vvvvvv','vvvvvv','vvvvvv','.vvvv.']},{m:['.a...a.','.aaaaa.','aamamaa','aaaaaaa','aavvvaa','.aaaaa.']}]},
 {id:'6md3',eixo:'md',nome:'O que é informação?',fig:'📢',tipo:'escolha',hab:'EF01CO04',fala:'Oi, turma! Uma informação conta alguma coisa para a gente. O que cada sinal quer dizer?',niveis:[
  [{p:'O semáforo ficou vermelho. O que ele informa?',v:'🚦',o:['✋|Pare','🏃|Corra'],c:0},{p:'O sinal da escola tocou na hora da saída. O que ele informa?',v:'🔔',o:['🏠|Hora de ir embora','🌙|Hora de dormir'],c:0},{p:'Essa carinha informa que a pessoa está…',v:'😢',o:['😄|Feliz','😢|Triste'],c:1}],
  [{p:'Quero guardar uma informação. O que eu uso?',o:['📓|Um caderno','🥄|Uma colher'],c:0},{p:'Quero mandar um recado para longe. O que eu uso?',o:['📱|Um celular','👟|Um tênis'],c:0},{p:'Qual desenho informa que vai chover?',o:['🌧️','🌞','🌈'],c:0}],
  [{p:'Convite: festa sábado, às 3 horas. Que dia é a festa?',v:'🎂',o:['Sábado','Domingo','Segunda'],c:0},{p:'O que falta neste convite? “Venha à minha festa às 3 horas!”',o:['O dia','A hora'],c:0},{p:'Uma foto também guarda informação?',o:['Sim','Não'],c:0}]]},
 {id:'6cd1',eixo:'cd',nome:'Segredo meu',fig:'🔒',tipo:'separar',hab:'EF01CO07',fala:'Oi, turma! Tem informação que a gente pode contar e tem informação que é segredo da família. Separe!',niveis:[
  {cestos:['💬 Posso contar','🔒 É segredo'],itens:[['🎨 Minha cor preferida',0],['🔑 Minha senha',1],['🐶 O bicho que eu gosto',0],['🏠 Meu endereço',1]]},
  {cestos:['💬 Posso contar','🔒 É segredo'],itens:[['📞 Telefone de casa',1],['🍕 Minha comida favorita',0],['🏫 Nome da minha escola',1],['⚽ Meu esporte preferido',0]]},
  {cestos:['💬 Posso contar','🔒 É segredo'],itens:[['📸 Foto minha de uniforme',1],['🎵 Uma música legal',0],['🕐 A hora em que fico sozinho',1],['📚 Um livro que eu li',0],['📛 Meu nome completo',1]]}]},
 {id:'6cd2',eixo:'cd',nome:'Máquinas que ajudam',fig:'🛠️',tipo:'memoria',hab:'EF01CO06',fala:'Oi, turma! Encontre os pares: a máquina e o que ela ajuda a fazer!',niveis:[
  {pares:[['📷','Tirar foto'],['📺','Assistir'],['🎧','Ouvir']]},{pares:[['🖨️','Imprimir'],['📞','Ligar'],['⏰','Acordar'],['🔦','Iluminar']]},{pares:[['💻','Escrever um texto'],['🎮','Jogar'],['🚗','Viajar'],['🔭','Ver as estrelas'],['🌡️','Medir a febre']]}]},
 {id:'6cd3',eixo:'cd',nome:'Na internet com cuidado',fig:'🌐',tipo:'escolha',hab:'EF01CO07',fala:'Oi, turma! Vamos usar a internet com segurança. O que você faria?',niveis:[
  [{p:'Um amigo pediu a sua senha.',o:['🔒|Não conto','🔑|Conto só para ele'],c:0},{p:'Alguém que você não conhece mandou uma mensagem.',o:['🙋|Mostro para um adulto','💬|Respondo'],c:0}],
  [{p:'Apareceu: “Você ganhou um presente! Clique aqui!”',v:'🎁',o:['🙋|Não clico e chamo um adulto','🖱️|Clico rápido'],c:0},{p:'Quero postar a foto do meu colega.',o:['🙋|Pergunto antes','📤|Posto logo'],c:0}],
  [{p:'Já faz muito tempo que estou jogando.',o:['🌳|Faço uma pausa','🎮|Jogo até dormir'],c:0},{p:'Qual senha é a mais segura?',o:['1234','meu nome','Gato7Azul9'],c:2},{p:'Quem pode saber a minha senha?',o:['👨‍👩‍👧|A minha família','🧒|Todos os colegas'],c:0}]]}
];
