# Catiri Digital

Projeto acadêmico independente de inclusão digital. Extraia o ZIP e abra index.html no Chrome. Não precisa instalar pacotes. Para usar em celular por link, hospede os quatro arquivos web juntos. O endereço público será o destino do QR Code.

Inclua também guia.js na hospedagem. Cada roteiro tem etapas e desvios para dificuldades específicas. O guia não verifica o que ocorre no aplicativo.

## Como funciona

1. index.html organiza os controles, a conversa e o formulário.
2. dados.js contém 8 temas com 9 perguntas cada. Cada pergunta tem título, orientação e palavras alternativas. Use | entre passos para gerar uma lista numerada.
3. script.js remove acentos, compara palavras e ordena até quatro sugestões. A pessoa escolhe uma e a função abrir mostra a resposta. O botão Voltar recupera a página anterior.
4. style.css controla cores, contraste, tamanhos e adaptação da tela.

Experimente adicionar um sinônimo no terceiro campo de uma pergunta, salvar e atualizar a página. Teste a busca antes e depois. Use git diff para revisar mudanças se estiver em um repositório.

## Validação antes de usar na unidade

- Confira com a equipe se a opção Dentista aparece por categoria e se há requisito de consulta anterior. Teste com as versões atuais do serviço usando apenas contas autorizadas.
- Confirme com a unidade os procedimentos para crianças, vínculo, vagas e atualização cadastral. Não prometa horários de abertura.
- Teste os links em Ver fontes, a leitura em voz alta no aparelho e a navegação com letras maiores.
- O guia não registra perguntas, não consulta pacientes e não faz agendamentos. A leitura depende do navegador e pode usar serviço de voz externo. As páginas oficiais exigem internet.
- Para a atividade, registre separadamente o número real de participantes e dificuldades observadas, sem identificadores. Guarde a declaração da unidade e prepare vídeo, código-fonte e relatório conforme o AVA. Os testes técnicos não comprovam aplicação na comunidade.
