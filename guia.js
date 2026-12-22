const atalhos={
 '0-0':'dentista','0-1':'categoria','0-2':'equipe','0-3':'vagas','0-8':'conferir',
 '1-0':'dados','1-1':'mae','1-3':'dados','1-5':'senha','1-6':'conta',
 '2-0':'senha','2-1':'codigo','2-4':'codigo','2-5':'login','2-7':'senha',
 '3-0':'instalar','3-1':'conta','4-0':'consulta','4-1':'vagas','4-5':'conferir',
 '5-0':'equipe','5-1':'equipe','5-3':'equipe','5-5':'equipe','7-6':'conferir'
};
// Cada passo tem título, instrução, resposta positiva e caminhos alternativos.
function agendar(tipo){
 return [
 ['Abra o minhasaude.rio','Toque no link abaixo ou abra o aplicativo no celular. Entre na sua conta e volte a este guia depois de cada etapa.','Já entrei',{'Não consigo entrar':'login','Não tenho conta':'conta'},0],
 ['Abra a área de agendamento','No menu principal, procure Agendamento. Se aparecer uma área da equipe de saúde da família, abra essa área e procure a opção de agendar.','Achei a área',{'Não vejo minha equipe':'equipe'}],
 ['Toque em “Agendamento de consulta”','Para marcar uma nova consulta, escolha essa opção. Se já pediu a consulta, escolha acompanhar para conferir antes de repetir.','Abri uma nova consulta',{'Já fiz o pedido':'conferir','Não há agenda':'vagas'}],
 ['Escolha '+tipo,'Na lista de profissionais, toque em '+tipo+'. A escolha é por categoria. O nome de quem atenderá pode depender da disponibilidade.','Consegui selecionar',{'Só aparecem outras opções':'equipe','Não tem horário':'vagas'}],
 ['Escolha a data e o horário','Toque em uma data com vaga. Selecione um dos horários oferecidos e confira se poderá comparecer.','Escolhi o horário',{'Nenhum horário disponível':'vagas'}],
 ['Confira antes de confirmar','Leia a categoria, a data, o horário e a unidade exibida. Se estiver tudo certo, confirme uma vez e aguarde a resposta do aplicativo.','Confirmei',{'A unidade está errada':'equipe','A tela travou':'conferir'}],
 ['Verifique se ficou marcado','Volte ao agendamento e toque em “Acompanhe seu agendamento”. Localize a consulta e confira os detalhes. Anote a data e o horário.','Encontrei minha consulta',{'Não encontrei a marcação':'conferir'}]
 ];
}
const guias={
 dentista:['Dentista',agendar('Dentista')],
 consulta:['Consulta',agendar('a categoria desejada')],
 categoria:['Buscar dentista',agendar('Dentista').slice(2)],
 instalar:['Instalação',[
 ['Escolha a loja do celular','No Android, abra a Google Play. No iPhone, abra a App Store. Use os links abaixo.','Abri a loja',{},[1,2]],
 ['Instale o MinhaSaúde.Rio','Confira o nome do aplicativo municipal. Toque em Instalar ou Obter. Quando terminar, toque em Abrir.','Abri o aplicativo',{'Preciso criar conta':'conta','Já tenho conta':'login'}]
 ]],
 conta:['Primeiro cadastro',[
 ['Abra a tela de entrada','No aplicativo, procure “Não tenho cadastro”. Você também pode abrir o formulário oficial pelo link abaixo.','Estou no formulário',{'Já sou cadastrado':'login'},3],
 ['Preencha CPF e nascimento','Digite os dados somente no formulário oficial. Confira os números do CPF e digite a data com dia, mês e ano, como 05/08/1980.','Preenchi os números'],
 ['Confira os dois nomes','Em nome completo, escreva seu próprio nome sem abreviar. Em nome da mãe, escreva o nome dela conforme o registro. Toque em Próximo.','Avancei',{'Não encontrou meu cadastro':'dados','Já existe uma conta':'senha'}],
 ['Siga as instruções de confirmação','Confira os contatos antes de prosseguir. Se receber um código, digite-o somente no aplicativo ou site oficial. Conclua as etapas até aparecer a confirmação.','Concluí o cadastro',{'Não chegou o código':'codigo','Quero marcar dentista':'dentista'}]
 ]],
 dados:['Cadastro não encontrado',[
 ['Confira em qual tela está','Se a tela pede CPF e senha, você está no login. Se pede nome completo e nome da mãe, continue aqui.','Estou no formulário',{'Estou no login':'login','Ainda não criei conta':'conta'}],
 ['Revise o campo “Nome completo”','Apague o texto preenchido automaticamente e digite seu nome completo conforme o documento, sem apelido nem abreviações.','Conferi meu nome'],
 ['Confira o nome da mãe','No campo seguinte, confira se colocou o nome completo da sua mãe e não o seu novamente.','Está correto',{'Não sei como preencher':'mae'}],
 ['Confira os números e tente novamente','Compare o CPF dígito por dígito e confira a ordem dia/mês/ano do nascimento. Toque em Próximo uma vez.','Agora avançou',{'Ainda não encontrou':'unidade','Diz que já tenho conta':'senha'}]
 ]],
 mae:['Nome da mãe',[
 ['Consulte seu documento','Confira a grafia da filiação no registro. Se a informação não consta, não invente um nome.','Encontrei o nome',{'Não consta no registro':'unidade'}],
 ['Volte ao formulário','Preencha Nome da mãe, confira seu próprio nome no outro campo e toque em Próximo.','Deu certo',{'O erro continua':'unidade'}]
 ]],
 login:['Entrar na conta',[
 ['Veja como você costumava entrar','Abra o serviço oficial. Confira se usava CPF e senha do aplicativo ou o botão gov.br.','Vou entrar pelo gov.br',{'Esqueci a senha do aplicativo':'senha','Não tenho cadastro':'conta'},0],
 ['Conclua o acesso no gov.br','Se essa opção aparecer, toque nela e siga a autenticação. Volte ao aplicativo. Se não retornar, tente pelo site oficial no navegador.','Consegui entrar',{'Ainda dá erro':'suporte','Quero marcar dentista':'dentista'},0]
 ]],
 senha:['Recuperar acesso',[
 ['Toque em “Esqueceu a senha?”','Na tela de login próprio do minhasaude.rio, procure essa opção perto da senha. Para senha gov.br, use a recuperação do próprio gov.br.','Abri a recuperação',{'Não aparece essa opção':'suporte'},0],
 ['Confira o contato indicado','Siga as instruções da tela. Se aparecer e-mail ou telefone parcialmente oculto, confira se ainda tem acesso a ele.','Reconheço o contato',{'Meu contato mudou':'suporte'}],
 ['Finalize a recuperação','Siga o link ou use o código solicitado no serviço oficial. Se for solicitada nova senha, salve-a e tente entrar novamente.','Consegui entrar',{'Não recebi o código':'codigo','Não funcionou':'suporte'}]
 ]],
 codigo:['Código de confirmação',[
 ['Veja para onde foi enviado','Confira se o destino exibido é seu e-mail ou telefone atual.','É meu contato',{'É um contato antigo':'suporte'}],
 ['Verifique a mensagem','Para e-mail, procure também em Spam. Para SMS, confira o sinal do celular e abra o aplicativo de mensagens.','Vou conferir o código',{'Ainda não chegou':'reenviar'}],
 ['Use a mensagem mais recente','Volte à tela oficial e digite o último código recebido. Nunca informe o código neste guia.','Funcionou',{'Expirou':'reenviar'}]
 ]],
 reenviar:['Reenvio',[
 ['Aguarde o prazo na tela','Se a opção de reenvio estiver disponível, toque uma vez e use apenas o código mais recente.','Recebi e confirmei',{'Não recebi':'suporte'}]
 ]],
 equipe:['Unidade e equipe',[
 ['Procure “Dados da equipe”','Volte ao menu do aplicativo. Na área da equipe de saúde da família, procure os dados da equipe e leia o nome da unidade.','A unidade está certa',{'Está errada ou não aparece':'unidade'}],
 ['Confira a oferta de odontologia','Se Dentista não aparece mesmo com a unidade correta, pergunte na recepção: “Minha equipe oferece marcação de dentista pelo aplicativo? Como faço para solicitar a consulta?”','Entendi',{'Agora aparece Dentista':'categoria','Aparece, mas sem vagas':'vagas'}]
 ]],
 vagas:['Sem horários',[
 ['Confira a mensagem','Se você viu a opção desejada mas não há datas, confira outros dias disponíveis no calendário. Se a própria categoria não aparece, confira sua equipe.','Continuo sem horário',{'Não aparece a categoria':'equipe','Achei uma vaga de dentista':'categoria'}],
 ['Consulte a equipe','Pergunte à unidade: “Não encontrei horário online. Como posso solicitar uma consulta e quando devo consultar a agenda novamente?” O guia não vê vagas em tempo real.','Entendi']
 ]],
 conferir:['Conferir marcação',[
 ['Abra “Acompanhe seu agendamento”','Volte à área de agendamento. Procure a consulta pela data e pela categoria. Confira o horário e o endereço.','Encontrei os dados',{'Não está na lista':'pendente'}]
 ]],
 pendente:['Pedido sem confirmação',[
 ['Evite marcar duas vezes','Anote a data e o horário que tentou marcar. Peça à unidade para conferir se a consulta foi registrada antes de tentar outra vez.','Entendi']
 ]],
 unidade:['Conferência na unidade',[
 ['Anote onde ocorreu o erro','Anote a mensagem e o nome da tela. Não compartilhe senha nem código de acesso.','Anotei'],
 ['Procure a recepção da unidade','Explique: “Não consigo avançar no minhasaude.rio. Podem conferir meus dados e minha equipe de referência?” Se o cadastro estiver correto, procure o suporte do aplicativo.','Entendi',{'Ver suporte':'suporte'}]
 ]],
 suporte:['Suporte do aplicativo',[
 ['Abra a página do aplicativo','Escolha a loja do seu celular abaixo. Procure Suporte do app ou o contato do desenvolvedor.','Achei o contato',{},[1,2]],
 ['Descreva a falha','Informe o modelo do aparelho, a etapa que falhou e a mensagem de erro. Não envie senhas, códigos nem fotos com dados pessoais.','Entendi']
 ]],
 fim:['Fim do guia', [['Orientação concluída','Confira sempre a confirmação no serviço oficial. Este guia não envia solicitações.','Ir ao início',{'Marcar dentista':'dentista','Conferir consulta':'conferir'}]]]
};
function mostrarGuia(rota,i){
 const [nome,passos]=guias[rota];
 const [titulo,explicacao,avancar,desvios={},links]=passos[i];
 texto('p',nome+' • Passo '+(i+1)+' de '+passos.length).className='reply';
 const barra=texto('progress','');
 barra.max=passos.length;barra.value=i+1;
 barra.setAttribute('aria-label','Progresso');
 texto('h1',titulo);
 texto('p',explicacao);
 const enderecos=[['Abrir minhasaude.rio',document.querySelector('aside a').href],fontes[3],fontes[4],fontes[2]];
 for(const id of [].concat(links??[])){
  const [nome,url]=enderecos[id];
  const a=texto('a',nome+' ↗',texto('p',''));
  a.href=url;a.target='_blank';a.rel='noopener noreferrer';
 }
 const proximo=i+1<passos.length?{rota,passo:i+1}:rota==='fim'?{}:{rota:'fim'};
 opcoes([[avancar,proximo],...Object.entries(desvios).map(([nome,rota])=>[nome,{rota}])]);
}
