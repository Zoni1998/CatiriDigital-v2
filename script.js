const el = id => document.getElementById(id);
const chat = el('chat');
const paginas = [];
const fontes = [
 ['Guia municipal de agendamento','https://web2.smsrio.org/publico/documentos/MinhaSaude_Agendamento_Horizontal-v3.pdf'],
 ['Apresentação da Secretaria de Saúde','https://saude.prefeitura.rio/wp-content/uploads/sites/47/2023/12/SUBGERAL-minhasaude.rio_.pdf'],
 ['Cadastro oficial','https://web2.smsrio.org/portalPaciente/cadastro/'],
 ['Google Play','https://play.google.com/store/apps/details?id=br.gov.rio.minhasaude'],
 ['App Store','https://apps.apple.com/br/app/minhasa%C3%BAde-rio/id1608910622']
];
function texto(tipo,valor,pai=chat){
 const item=document.createElement(tipo);
 item.textContent=valor;
 pai.append(item);
 return item;
}
function opcoes(lista){
 const grupo=texto('div','');
 grupo.className='choices';
 for(const [nome,destino,icone] of lista){
  const botao=texto('button','',grupo);
  botao.className='choice';
  if(icone) texto('b',icone,botao).setAttribute('aria-hidden','true');
  texto('span',nome,botao);
  botao.onclick=()=>abrir(destino);
 }
}
function parar(){
 if(window.speechSynthesis) speechSynthesis.cancel();
 el('listen').textContent='▷ Ouvir';
}
function abrir(pagina={},guardar=true){
 parar();
 if(guardar) paginas.push(pagina);
 el('back').disabled=paginas.length<2;
 const form=document.querySelector('form');
 chat.after(form);
 chat.replaceChildren();
 el('ask').value='';
 el('notice').textContent='Não informe CPF, senha ou dados de saúde.';
 const {tema,pergunta,busca,origens}=pagina;
 const rota=pagina.rota || atalhos[tema+'-'+pergunta];
 const home=!rota && !origens && !busca && tema===undefined;
 document.body.classList.toggle('home',home);
 if(rota){
  mostrarGuia(rota,pagina.passo||0);
 }else if(origens){
  texto('h1','Fontes e acesso oficial');
  texto('p','Os materiais municipais mostram versões anteriores. Botões, regras e vagas podem variar. Confirme o fluxo atual com sua equipe.');
  for(const [nome,url] of fontes){
   const link=texto('a',nome+' ↗',texto('p',''));
   link.href=url;link.target='_blank';link.rel='noopener noreferrer';
  }
 }else if(busca){
  texto('h1',busca.length?'Qual destas é a sua dúvida?':'Não entendi ainda. Escolha um tema.');
  if(busca.length) opcoes(busca);
  else menu();
 }else if(tema===undefined){
  const intro=texto('div','');
  intro.className='intro';
  texto('h1','Como posso ajudar?',intro);
  texto('p','Escolha uma opção para seguir o passo a passo no minhasaude.rio.',intro);
  intro.append(form);
  opcoes([['Marcar dentista',{rota:'dentista'},'🦷'],['Meu cadastro não aparece',{rota:'dados'},'🪪'],['Criar minha conta',{rota:'conta'},'📱'],['Não consigo entrar',{rota:'login'},'🔑']]);
  texto('h2','Dúvidas por assunto');
  menu();
 }else{
  const [,nome,lista]=temas[tema];
  if(pergunta===undefined){
   texto('h1',nome);
   opcoes(lista.map(([q],i)=>[q,{tema,pergunta:i}]));
  }else{
   const [q,resposta]=lista[pergunta];
   texto('p',nome).className='reply';
   texto('h1',q);
   if(resposta.includes('|')){
    const passos=texto('ol','');
    for(const passo of resposta.split('|')) texto('li',passo,passos);
   }else texto('p',resposta);
   opcoes([['Mais sobre este tema',{tema}],['Outros assuntos',{}]]);
  }
 }
 const titulo=chat.querySelector('h1');
 titulo.tabIndex=-1;
 if(paginas.length>1) titulo.focus({preventScroll:true});
 window.scrollTo(0,0);
}
function menu(){opcoes(temas.map(([icone,nome],tema)=>[nome,{tema},icone]));}
function inicio(){paginas.length=0;abrir();}
el('brand').onclick=el('reset').onclick=inicio;
el('back').onclick=()=>{paginas.pop();abrir(paginas.at(-1),false);};
el('sources').onclick=()=>abrir({origens:true});

// A busca compara palavras sem acentos e mostra até quatro sugestões.
function palavras(frase){
 return frase.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 .split(/[^a-z0-9]+/).filter(p=>p.length>2 && !'como meu minha meus nao tem uma para pelo pela que esta'.split(' ').includes(p));
}
function buscar(frase){
 const termos=new Set(palavras(frase));
 const achados=[];
 temas.forEach(([, ,lista],tema)=>lista.forEach(([q, ,extras],pergunta)=>{
  const chaves=new Set(palavras(q+' '+extras));
  let pontos=0;
  for(const termo of termos) if(chaves.has(termo)) pontos++;
  if(pontos){
   const especifico=tema===0 && !['dentista','odontologia','dente','odontologica','dentario','victor'].some(t=>termos.has(t));
   achados.push([q,{tema,pergunta},null,pontos-(especifico?0.25:0)]);
  }
 }));
 return achados.sort((a,b)=>b[3]-a[3]).slice(0,4);
}
document.querySelector('form').onsubmit=e=>{
 e.preventDefault();
 const campo=el('ask');
 const frase=campo.value.trim();
 if(!frase)return;
 if(frase.replace(/\D/g,'').length>=5||frase.includes('@')){
  campo.value='';
  el('notice').textContent='Por privacidade, escreva apenas a dúvida, sem números pessoais ou e-mail.';
  return;
 }
 abrir({busca:buscar(frase)});
};
let tamanho=0;
el('font').onclick=()=>{
 tamanho=(tamanho+1)%3;
 document.documentElement.style.fontSize=[100,115,130][tamanho]+'%';
 el('font').textContent=tamanho===2?'A−':'A+';
};
el('contrast').onclick=()=>el('contrast').setAttribute('aria-pressed',document.body.classList.toggle('dark'));
el('listen').onclick=()=>{
 if(!window.speechSynthesis){el('notice').textContent='Leitura indisponível neste navegador.';return;}
 if(speechSynthesis.speaking){parar();return;}
 const voz=new SpeechSynthesisUtterance(chat.innerText);
 voz.lang='pt-BR';voz.rate=.92;
 voz.onend=()=>el('listen').textContent='▷ Ouvir';
 voz.onerror=()=>{el('listen').textContent='▷ Ouvir';};
 el('listen').textContent='Parar';
 speechSynthesis.speak(voz);
};
inicio();
