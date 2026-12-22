// Cada linha contém a pergunta, a orientação e expressões alternativas.
// O sinal | separa os passos do tutorial.
const temas = [
['🦷','Dentista',[
['Como marcar o dentista?','Entre no minhasaude.rio e procure Agendamento de consulta.|Escolha Dentista na lista de profissionais. Não precisa começar pelo nome.|Escolha uma data e um horário disponíveis e confirme.|Confira em Acompanhe seu agendamento se a consulta aparece.','marcar dentista odontologia dente dentario agendar dentista'],
['Não acho o nome do dentista','Procure a categoria Dentista. O guia municipal informa que o profissional é definido conforme a disponibilidade. Se você precisa falar com um dentista específico, consulte a equipe.','cadê dentista nome dentista victor escolher profissional'],
['Só aparece médico ou enfermeiro','Confira qual unidade e equipe aparecem no aplicativo. Se estiverem corretas, pergunte à equipe se há oferta de odontologia online para o seu cadastro. A tela sozinha não explica o motivo.','sumiu odontologia opcao dentista nao aparece medico enfermeiro'],
['Não há vaga para dentista','A agenda online tem vagas específicas. Consulte a equipe de saúde bucal para saber como solicitar atendimento quando não houver horário no aplicativo.','vaga dentista sem horario odontologia'],
['É minha primeira consulta odontológica','O guia municipal menciona uma consulta anterior na unidade para agendar online. Ele não especifica que precisa ser odontológica. Confirme com a equipe como iniciar o acompanhamento.','primeira vez dentista'],
['Posso escolher quem vai atender?','Você seleciona a categoria. O sistema pode definir o profissional conforme disponibilidade. Não há garantia de escolha pelo nome.','escolher dentista doutor'],
['Como marcar para meu filho?','Confirme com a equipe como solicitar a consulta da criança e quais documentos do responsável apresentar. Não marque a consulta no seu próprio nome para outra pessoa.','filha crianca bebe menor dependente'],
['Preciso de atendimento mais cedo','Procure sua equipe de saúde para orientação presencial. Este guia não avalia sintomas nem acompanha pedidos.','urgente urgencia dor arrancar dente'],
['Onde confirmo a consulta odontológica?','Abra Acompanhe seu agendamento e confira data, horário e local. Se não encontrar a confirmação, consulte a unidade antes de repetir o pedido.','confirmar dentista marcado']
]],
['🪪','Cadastro não encontrado',[
['Digitei meu nome e não encontrou','Confira seu nome completo, sem abreviações, no cadastro oficial.|Confira se o campo pede seu nome ou o nome da sua mãe. Verifique também CPF e data de nascimento.|Se continuar, anote a mensagem de erro e peça à unidade para conferir seus dados. Não envie documentos aqui.','botei nome nao acha meu cadastro nao localizado dados nao reconhecidos nao encontrado'],
['O nome da minha mãe dá erro','Confira o campo Nome da mãe e a grafia completa conforme o registro. Se houver divergência ou se não tiver essa informação, peça orientação à unidade. Não invente um nome.','mae errado filiacao'],
['Mudei de nome','Se houve mudança de sobrenome, peça à unidade que verifique se os registros estão atualizados. O guia não consegue consultar qual nome está salvo.','casamento casada divorcio sobrenome'],
['Meu CPF não é reconhecido','Confira os dígitos no formulário oficial e se os demais dados são da mesma pessoa. Persistindo o erro, procure a unidade ou o suporte do aplicativo.','cpf invalido errado'],
['Como preencher a data de nascimento?','Use dois dígitos para o dia, dois para o mês e quatro para o ano. Exemplo fictício: 05/08/1980.','aniversario nascimento data invalida'],
['Já existe um cadastro','Volte à tela de entrada e use Esqueceu a senha? se não lembrar o acesso. Evite criar outra conta.','ja cadastrado duplicado'],
['Quais dados preciso para começar?','O formulário municipal consultado pede CPF, data de nascimento, nome completo e nome da mãe. Preencha somente no serviço oficial.','documentos necessarios'],
['Tenho cadastro no posto. Já tenho acesso?','O cadastro da unidade e a entrada no aplicativo são etapas diferentes. Na tela de acesso, veja as opções de login e de criação de conta.','cadastrado posto clinica'],
['Como corrigir meus dados?','Para dados de identificação ou vínculo, peça conferência à unidade. Para falha técnica de acesso, use o suporte do aplicativo.','alterar dados atualizar cadastro']
]],
['🔑','Senha e código',[
['Esqueci a senha','Na tela de login do minhasaude.rio, toque em Esqueceu a senha? e siga a recuperação indicada. Se usou gov.br, recupere o acesso pelo próprio gov.br.','recuperar senha esqueci esquecido'],
['O código não chega','Confira o destino indicado na tela. Se for e-mail, veja o spam. Para SMS, confira o sinal e o número exibido.|Se houver opção de reenvio, aguarde o tempo indicado e solicite outro código. Nunca compartilhe o código.','sms nao recebi chega nada codigo confirmacao'],
['Troquei de celular ou número','Se ainda tem acesso à conta, verifique as opções de atualização de contato. Se o código vai para um número antigo, procure o suporte oficial.','telefone antigo troquei numero chip'],
['Não tenho acesso ao e-mail','Tente recuperar o e-mail com o provedor. Se isso não for possível, procure o suporte do aplicativo para saber como validar a conta.','email antigo perdi email'],
['O código expirou','Solicite novo código na tela oficial quando permitido e use o mais recente.','codigo vencido'],
['O gov.br não volta ao aplicativo','Confira se concluiu a autenticação no navegador. Volte ao aplicativo. Se a tela continuar travada, tente pela versão web oficial.','govbr gov br nao volta login governo'],
['As senhas são iguais?','O acesso pelo gov.br usa a conta gov.br. A opção de login próprio do aplicativo pode usar outra senha. Não compartilhe nenhuma delas.','mesma senha'],
['Senha incorreta','Confira o método de entrada e se as letras maiúsculas estão corretas. Se persistir, use a recuperação do serviço escolhido.','senha errada invalida'],
['Minha conta está bloqueada','Leia o aviso de bloqueio e siga a recuperação indicada pelo serviço. Evite repetir tentativas e procure o suporte se necessário.','bloqueio bloqueado']
]],
['📱','Primeiro acesso',[
['Como instalar o aplicativo?','Abra a Play Store no Android ou a App Store no iPhone.|Busque MinhaSaúde.Rio e confira se é o aplicativo municipal. Os links estão em Ver fontes.|Toque em Instalar ou Obter e depois em Abrir.','baixar instalar aplicativo download'],
['Como criar uma conta?','Abra o aplicativo ou o site oficial.|Na tela de entrada, procure Não tenho cadastro.|Preencha os dados solicitados e siga as etapas de confirmação no serviço oficial.','primeiro acesso cadastrar criar conta registro'],
['Posso usar pelo computador?','Use o link Abrir minhasaude.rio abaixo para acessar o serviço pelo navegador. Confira o endereço antes de digitar seus dados.','site navegador computador web'],
['Preciso de gov.br?','O material municipal mostra login próprio e entrada com gov.br. Confira quais opções aparecem na sua versão.','obrigatorio gov'],
['Qual aplicativo devo usar?','Para seguir este tutorial municipal, procure MinhaSaúde.Rio. O Meu SUS Digital é outro serviço.','meu sus digital conecte sus diferenca'],
['Preciso instalar este guia?','Não. O Catiri Digital funciona no navegador e não exige cadastro. Para marcar, use o serviço oficial.','instalar guia'],
['Como aumentar as letras?','Toque no botão A+ no topo. Toque novamente para alternar entre os tamanhos.','fonte pequena enxergar'],
['Como ouvir o texto?','Toque em Ouvir no alto da página. Se a função não estiver disponível, use o leitor de tela do dispositivo.','audio voz ler'],
['Posso usar um celular emprestado?','Evite salvar senhas. Ao terminar, saia da conta no serviço oficial e feche a aba.','compartilhado emprestado']
]],
['📅','Consultas e vagas',[
['Como agendar uma consulta?','Abra Agendamento de consulta.|Escolha a categoria disponível, como médico, enfermeiro ou dentista.|Escolha data e horário, confirme e consulte Acompanhe seu agendamento.','marcar consulta medica enfermagem'],
['Não há agenda disponível','A oferta online pode estar indisponível. Isso não confirma erro de cadastro. Consulte sua equipe para saber as alternativas de marcação.','nao tem vaga vagas esgotadas sem horario agenda indisponivel'],
['Quando abrem as vagas?','O horário de liberação no CMS Catiri precisa ser confirmado com a equipe. O guia não acompanha a agenda em tempo real.','que horas libera dia abre madrugada'],
['Como cancelar?','Localize a consulta em Acompanhe seu agendamento. Se houver opção de cancelar, leia o aviso e confirme apenas se tiver certeza. Caso contrário, avise a unidade.','desmarcar cancelamento'],
['Como remarcar?','Confirme com a unidade como trocar a data antes de cancelar. A disponibilidade de outro horário não é garantida.','trocar data mudar horario remarcar'],
['Onde vejo o horário?','Abra Acompanhe seu agendamento e selecione a consulta para conferir os detalhes disponíveis.','quando consulta marcada horario marcado'],
['Posso agendar sem consulta anterior?','O guia da Prefeitura indica pelo menos uma consulta anterior na unidade. Se for sua primeira visita, confirme o procedimento com a equipe.','primeira consulta'],
['Posso marcar presencialmente?','Pergunte à equipe da unidade como funciona a marcação presencial para o atendimento desejado.','presencial posto pessoalmente'],
['Perdi a consulta','Procure a unidade para verificar como solicitar novo atendimento. Uma nova data não é automática.','faltei perdi consulta']
]],
['🏥','Unidade e equipe',[
['Como encontrar minha equipe?','Procure Dados da equipe no aplicativo e confira a unidade exibida. Se não a reconhecer, confirme o vínculo na unidade.','qual minha equipe referencia'],
['Aparece outra clínica','Confira seus dados de endereço com a unidade de referência e peça verificação do vínculo antes de agendar.','posto errado outra unidade'],
['Mudei de endereço','Procure a unidade da região onde mora agora e pergunte como atualizar o cadastro territorial e quais documentos levar.','mudei casa endereco'],
['Não aparece nenhuma equipe','Peça à unidade para verificar o vínculo. Se estiver correto e o aplicativo não mostrar, informe a falha ao suporte.','sem equipe desvinculado'],
['Quem é meu agente de saúde?','Pergunte na unidade qual agente atende sua microárea. Não escreva seu endereço no chat.','acs agente comunitario'],
['Não encontro o CMS Catiri','Confira a unidade vinculada em Dados da equipe. O guia não pode alterar sua lotação. Procure a recepção para conferir a referência.','catiri nao aparece'],
['Como falar com minha equipe?','Veja os canais disponíveis em Dados da equipe ou procure a recepção. Este guia não envia mensagens aos profissionais.','contato falar equipe'],
['Onde atualizar meu telefone?','Verifique as opções de contato no perfil do serviço e confirme também o telefone com sua unidade.','atualizar celular telefone'],
['O guia consulta meu vínculo?','Não. Ele explica os passos sem acessar a base de usuários ou o prontuário.','ver meu vinculo']
]],
['📋','SISREG e histórico',[
['Como acompanhar o SISREG?','Entre no minhasaude.rio e procure a área de solicitações ou regulação da sua versão. Se não localizar, peça à unidade solicitante que confira o andamento.','sisreg fila regulacao encaminhamento'],
['Minha solicitação sumiu','Uma informação ausente na tela não confirma cancelamento. Consulte a unidade que fez a solicitação.','consulta desapareceu sumiu pedido'],
['Como saber se foi marcado?','Confira os detalhes da solicitação e procure uma data e local confirmados. Se ficar em dúvida, confirme com a unidade solicitante.','saiu liberado'],
['Onde será meu exame?','Confira o local informado na confirmação. Se o endereço estiver incompleto, confirme com a unidade solicitante antes de sair.','local exame'],
['Qual minha posição na fila?','O guia não acessa filas. Consulte o serviço oficial e peça ajuda à unidade para interpretar o status exibido.','posicao fila demora'],
['Como ver o histórico?','Na área de agendamento, procure Histórico de agendamentos. Para um encaminhamento, confirme também com a unidade solicitante.','historico anteriores'],
['Não recebi aviso','Confira a situação diretamente no serviço e mantenha os contatos atualizados na unidade. Não dependa apenas de notificações.','notificacao aviso mensagem'],
['Posso pedir especialista pelo chat?','Este guia não emite encaminhamentos. Procure sua equipe de referência para orientação.','especialista encaminhar'],
['Perdi uma consulta regulada','Entre em contato com a unidade solicitante para verificar o próximo passo. Não presuma que o pedido voltou à fila.','faltei sisreg']
]],
['🛠️','Problemas técnicos',[
['O aplicativo não abre','Confira a conexão, feche e abra o aplicativo e veja se há atualização na loja oficial. Se persistir, tente a versão web.','travou trava fecha sozinho nao funciona'],
['Aparece erro 404','Volte à página inicial oficial e tente entrar novamente. Se persistir, registre o horário e a etapa para o suporte.','404 pagina nao encontrada'],
['A tela fica carregando','Confira a conexão e tente pelo navegador. Se travou após confirmar, verifique o agendamento antes de repetir.','tela branca carregando lento'],
['Preciso entrar toda hora','A sessão pode ter terminado. Entre novamente no serviço oficial. Se ocorrer repetidamente, informe o suporte.','desconecta sai sozinho logout'],
['Como atualizar o aplicativo?','Abra a loja oficial do telefone, procure MinhaSaúde.Rio e toque em Atualizar se essa opção aparecer.','atualizacao versao'],
['Erro ao confirmar a consulta','Verifique primeiro Acompanhe seu agendamento. Sem confirmação, procure sua equipe para conferir a marcação.','falha confirmar'],
['Como falar com o suporte?','Use o contato de suporte indicado na página do aplicativo na loja oficial, em Ver fontes. Informe modelo do celular, etapa e mensagem de erro, sem senhas ou códigos.','ajuda suporte tecnico'],
['Posso enviar uma foto da tela?','Este guia não recebe arquivos. Se precisar mostrar uma tela ao suporte, oculte documentos e informações pessoais.','print imagem foto'],
['Recebi um link suspeito','Não digite dados em links desconhecidos. Acesse o serviço pela loja oficial ou pelo endereço da Prefeitura.','golpe falso link']
]]
];
