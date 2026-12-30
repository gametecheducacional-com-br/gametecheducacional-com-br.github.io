/* VOZ DO ROBÔ. Se a frase tiver um áudio gravado em audio/lista.js, toca o arquivo.
   Se não tiver, usa a melhor voz em português do navegador. Com a voz desligada, aparece a legenda. */
const Voz=(()=>{
  let vez=0,audio=null,parar=null,quadro=0,relogios=[];
  const S=window.speechSynthesis;
  const melhor=()=>{const v=S?S.getVoices().filter(x=>/^pt/i.test(x.lang)):[];
    const nota=x=>(/BR/i.test(x.lang)?8:0)+(/natural|online|neural/i.test(x.name)?4:0)+(/antonio|daniel|google/i.test(x.name)?2:0);
    return v.sort((a,b)=>nota(b)-nota(a))[0]};
  if(S)S.getVoices();
  const ligada=()=>Dados.voz!==false;
  /* BOCA: 0 fechada, 1 meio aberta, 2 aberta */
  function fecha(){clearInterval(quadro);relogios.forEach(clearTimeout);relogios=[];Robo.boca(0)}
  const depois=(f,t)=>relogios.push(setTimeout(f,t));
  /* uma abertura para cada vogal da palavra; a, e, o abrem mais que i, u; ponto e vírgula fecham a boca */
  const silabas=p=>(p.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[aeiou]+/g)||(/\d/.test(p)?['a','o']:[])).map(v=>/[aeo]/.test(v)?2:1);
  function palavra(p,ms){relogios.forEach(clearTimeout);relogios=[];const s=silabas(p),d=ms/Math.max(1,s.length);
    if(!s.length){Robo.boca(0);return}
    s.forEach((a,k)=>{depois(()=>Robo.boca(a),k*d);depois(()=>Robo.boca(k<s.length-1?1:0),k*d+d*.62)})}
  const dura=p=>70+Math.max(1,silabas(p).length)*150;
  /* sem aviso de palavra do navegador: segue o texto pelo tempo médio de fala */
  function peloTexto(t){let x=0;for(const m of t.matchAll(/[^\s]+/g)){const p=m[0],s=silabas(p),d=150;s.forEach((a,k)=>{depois(()=>Robo.boca(a),x+k*d);depois(()=>Robo.boca(0),x+k*d+95)});x+=s.length*d+35;if(/[.!?…]$/.test(p))x+=420;else if(/[,:;]$/.test(p))x+=190}}
  /* áudio gravado: segue o volume real da gravação, medido a cada 40 ms */
  function peloSom(a,curva){const passo=()=>{if(a!=audio)return;Robo.boca(+(curva[Math.floor(a.currentTime/.04)]||0))};quadro=setInterval(passo,40);passo()}
  /* monta a fala com as frases gravadas: "Quase lá! Clique no sol!" usa dois áudios. Se faltar uma frase, devolve null */
  const limpa=t=>t.replace(/[“”"]/g,'').replace(/…/g,'.').replace(/\.{2,}/g,'.').trim();
  const frases=t=>(limpa(t).match(/[^.!?]+(?:[.!?]+|$)/g)||[]).map(x=>x.trim()).filter(x=>/[\p{L}\d]/u.test(x)).map(x=>/[.!?]$/.test(x)?x:x+'.');
  let lista=null;
  function gravados(t){if(!lista){lista={};const A=window.AUDIOS||{};for(const k in A)lista[limpa(k)]=A[k]}
    const u=limpa(t);if(lista[u])return[lista[u]];const f=frases(t);return f.every(x=>lista[x])?f.map(x=>lista[x]):null}
  /* falta gravar alguma frase: as primeiras já gravadas saem na voz do robô e só o resto vai para o navegador */
  function emParte(t){const f=frases(t);let k=0;while(k<f.length&&lista[f[k]])k++;return[f.slice(0,k).map(x=>lista[x]),f.slice(k).join(' ')]}
  function cala(){vez++;if(audio){audio.pause();audio=null}if(S)S.cancel();fecha();if(parar){const p=parar;parar=null;p(false)}}
  function fala(texto){cala();const eu=vez;Robo.legenda(texto);
    return new Promise(res=>{parar=res;let seg;
      const limite=ms=>{clearTimeout(seg);seg=setTimeout(fim,ms)};
      const fim=()=>{if(eu!=vez)return;clearTimeout(seg);fecha();parar=null;res(true)};
      if(!ligada()){limite(texto.length*60+900);return}
      const semVoz=()=>{if(eu!=vez)return;fecha();Robo.legenda(texto,true);limite(texto.length*60+900)};
      let resto=texto;const navegador=()=>{if(eu!=vez)return;const v=S&&melhor();if(!v)return semVoz();
        const u=new SpeechSynthesisUtterance(resto);u.voice=v;u.lang=v.lang;u.pitch=1.3;u.rate=.96;let t0=0,avisos=0;
        u.onstart=()=>{if(eu!=vez)return;t0=Date.now();peloTexto(resto)};
        u.onboundary=e=>{if(eu!=vez||e.name&&e.name!='word')return;avisos++;const p=(resto.slice(e.charIndex).match(/^[^\s]+/)||[''])[0];palavra(p,dura(p))};
        u.onend=()=>{if(eu!=vez)return;t0?fim():semVoz()};u.onerror=semVoz;
        limite(texto.length*130+5000);S.speak(u);Voz.atual=u};
      /* espera o robô virar de frente para a turma ver a boca mexer */
      Robo.pronto().then(()=>{if(eu!=vez)return;let fila=gravados(texto);const falta=!fila;
        if(falta){[fila,resto]=emParte(texto);if(!fila.length)return navegador()}
        limite(texto.length*130+5000);
        const toca=k=>{if(eu!=vez)return;if(k==fila.length)return falta?navegador():fim();const arq=fila[k],a=audio=new Audio('audio/'+arq);
          a.onended=()=>{clearInterval(quadro);Robo.boca(0);if(eu==vez)relogios.push(setTimeout(()=>toca(k+1),k+1<fila.length?160:0))};
          a.onplaying=()=>{if(eu==vez){clearInterval(quadro);peloSom(a,(window.BOCAS||{})[arq]||'')}};
          const falhou=()=>{if(eu!=vez||a!=audio)return;k?toca(k+1):(resto=texto,navegador())};a.onerror=falhou;a.play().catch(falhou)};
        toca(0)});
    })}
  return{fala,cala,ligada,gravados,frases};
})();
const Som=(()=>{let c;const nota=(f,t,d,tipo='sine',v=.12)=>{if(Dados.voz===false)return;try{c=c||new AudioContext();const o=c.createOscillator(),g=c.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(v,c.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+t+d);o.connect(g).connect(c.destination);o.start(c.currentTime+t);o.stop(c.currentTime+t+d)}catch(e){}};
  return{nota(k){nota([523,587,659,698,784,880,988,1047][k%8],0,.25,'triangle')},ok(){nota(660,0,.15);nota(880,.1,.22)},ops(){nota(300,0,.2,'sine',.08)},bolha(){if(Dados.voz===false)return;try{c=c||new AudioContext();const o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.frequency.setValueAtTime(380,t);o.frequency.exponentialRampToValueAtTime(1500,t+.07);g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+.11);o.connect(g).connect(c.destination);o.start(t);o.stop(t+.12)}catch(e){}},pop(){nota(520,0,.08,'triangle')},festa(){[523,659,784,1047].forEach((f,i)=>nota(f,i*.12,.3,'triangle'))}}})();
