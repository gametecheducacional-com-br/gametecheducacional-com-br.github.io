/* FUNDO das listas e dos jogos: o cenário sem título e sem cartões, com a mesma vida
   (cachoeira e luzes). Dentro dos jogos ele fica parado para não distrair. */
{const c=document.createElement('div');c.id='ceu';c.setAttribute('aria-hidden','true');
c.innerHTML=CENA.eixos.replace(/\b(cq2|rg2)/g,'f$1').replace('viewBox','preserveAspectRatio="xMidYMid slice" viewBox').replace(/<ellipse class="ro"[^>]*>/,'');document.body.prepend(c)}
