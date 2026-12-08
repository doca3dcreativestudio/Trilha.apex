// Termos de Uso e Política de Privacidade (LGPD). Usado no app e para gerar docs/termos.html.
window.TERMOS = function (cfg) {
  const resp = cfg.responsavel || "o responsável pelo app";
  const canal = cfg.contato
    ? 'pelo e-mail <a href="mailto:' + cfg.contato + '">' + cfg.contato + '</a>'
    : 'pela página de suporte <a href="' + cfg.suporte + '">' + cfg.suporte + '</a>';
  return {
    versao: cfg.termosVersao,
    data: cfg.termosData,
    uso: [
      ["1. Aceitação", "Estes Termos de Uso regulam o uso do aplicativo <b>Trilha Apex</b> (o \"app\"), oferecido por " + resp + ". Ao criar sua conta e usar o app, você declara que leu, entendeu e aceita estes Termos e a Política de Privacidade. Se não concordar, não use o app."],
      ["2. O que é o app", "O Trilha Apex é um app educacional e gratuito para aprender lógica de programação e desenvolvimento na plataforma Salesforce, com lições, exercícios, simulados e recursos de motivação.<br><br>Salesforce, Apex, Trailhead, Agentforce, Lightning e marcas relacionadas pertencem à Salesforce, Inc. O Trilha Apex é um projeto independente: <b>não é afiliado, patrocinado nem endossado pela Salesforce</b>. Google, Facebook e Microsoft são marcas de seus respectivos donos e aparecem só para identificar as opções de login."],
      ["3. Cadastro e conta", "Para usar o app é preciso criar uma conta, com nome e e-mail ou por login com Google, Facebook ou Microsoft (quando disponível). Você se compromete a informar dados verdadeiros e a manter seu aparelho e suas contas de login protegidos. Menores de 18 anos devem usar o app com o conhecimento e a autorização dos pais ou responsáveis."],
      ["4. Uso permitido", "Você pode usar o app para estudo pessoal. Não é permitido: usar o app para fins ilegais; tentar invadir, copiar ou modificar o app de forma a prejudicar outras pessoas; nem se passar por outra pessoa no cadastro."],
      ["5. Conteúdo educacional", "O conteúdo é preparado com cuidado, mas pode conter erros ou ficar desatualizado, porque a plataforma Salesforce muda com frequência. O app <b>não garante</b> aprovação em certificações, emprego ou qualquer resultado profissional. Os simulados são treinos feitos com questões do próprio app e não reproduzem as provas oficiais. Confira sempre a documentação oficial da Salesforce."],
      ["6. Propriedade intelectual", "O código, os textos, as ilustrações e a mascote Nuvi pertencem a " + resp + ", salvo indicação em contrário. As fontes Lexend e JetBrains Mono são usadas sob a licença SIL Open Font License. Você pode usar o conteúdo para estudar, mas não pode revendê-lo nem distribuí-lo como se fosse seu."],
      ["7. Disponibilidade e mudanças", "O app é oferecido como está. Podemos adicionar, mudar ou remover lições e funções a qualquer momento, e o app pode ficar indisponível temporariamente, por exemplo durante atualizações."],
      ["8. Limitação de responsabilidade", "Na medida permitida pela lei, " + resp + " não se responsabiliza por danos indiretos decorrentes do uso do app, como perda de progresso causada pela limpeza de dados do aparelho. Para evitar perdas, use o backup do progresso, na aba Perfil. Nada nestes Termos limita os direitos garantidos pelo Código de Defesa do Consumidor."],
      ["9. Encerramento", "Você pode deixar de usar o app quando quiser: basta sair da conta, apagar o progresso no Perfil ou desinstalar. Podemos suspender o acesso de quem violar estes Termos."],
      ["10. Alterações nos Termos", "Estes Termos podem ser atualizados. Quando isso acontecer, a nova versão será mostrada no app, e você precisará aceitá-la para continuar usando."],
      ["11. Lei aplicável", "Estes Termos seguem as leis do Brasil. Fica eleito o foro do domicílio do usuário para resolver qualquer questão."],
      ["12. Contato", "Dúvidas sobre estes Termos podem ser enviadas " + canal + "."]
    ],
    priv: [
      ["1. Quem cuida dos seus dados", "Esta Política explica como o Trilha Apex trata dados pessoais, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, LGPD). O controlador dos dados é " + resp + ", que pode ser contatado " + canal + "."],
      ["2. Quais dados coletamos", "<b>Dados de cadastro:</b> nome e e-mail que você informa. No login com Google, Facebook ou Microsoft, recebemos do provedor o seu nome, e-mail, foto de perfil (se houver) e um identificador da conta.<br><br><b>Dados de uso:</b> progresso nas lições, XP, respostas dos exercícios, sequência de dias, conquistas e preferências (sons, voz, meta diária e lembrete).<br><br>Não coletamos localização, contatos, fotos do aparelho nem dados de pagamento."],
      ["3. Onde os dados ficam", "O app não tem servidor próprio. Seu cadastro e seu progresso ficam guardados <b>somente no seu aparelho</b>, no armazenamento local do app ou do navegador.<br><br>Quando você usa o login social, a autenticação é feita pelo provedor escolhido (Google, Facebook ou Microsoft) e pelo serviço Firebase Authentication, do Google, que registra sua conta (nome, e-mail e identificador) no projeto do app. Esses serviços seguem as próprias políticas de privacidade e podem processar dados fora do Brasil, com as garantias previstas na LGPD."],
      ["4. Para que usamos", "Para identificar você e personalizar a experiência (por exemplo, chamar você pelo nome); salvar seu progresso; mostrar missões, conquistas e estatísticas; e enviar o lembrete diário, se você o ativar."],
      ["5. Bases legais", "Tratamos os dados com base no seu <b>consentimento</b> (art. 7º, I, da LGPD), dado ao aceitar esta Política, e na <b>execução do serviço</b> que você solicitou (art. 7º, V). Você pode retirar o consentimento a qualquer momento."],
      ["6. Compartilhamento", "Não vendemos nem alugamos seus dados. Eles só são compartilhados com os provedores de login que você escolher usar, e quando exigido por lei ou ordem judicial."],
      ["7. Permissões no Android", "<b>Notificações:</b> para o lembrete diário, só se você o ativar. <b>Vibração:</b> para avisos ao errar um exercício. <b>Internet:</b> para o login social e para abrir links externos. <b>Iniciar com o aparelho:</b> para reagendar o lembrete depois de reiniciar o celular."],
      ["8. Por quanto tempo guardamos", "Os dados ficam no aparelho até você apagá-los: use \"Apagar progresso\" ou \"Sair da conta\" no Perfil, limpe os dados do app ou desinstale. Para excluir a conta criada pelo login social no Firebase, faça o pedido " + canal + "."],
      ["9. Seus direitos", "Pela LGPD (art. 18), você pode pedir: confirmação de que tratamos seus dados; acesso; correção; anonimização, bloqueio ou eliminação de dados desnecessários; portabilidade (o backup do progresso, no Perfil, já permite levar seus dados); eliminação dos dados tratados com consentimento; informação sobre compartilhamento; e revogação do consentimento. Também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD)."],
      ["10. Segurança", "Seus dados ficam protegidos pelos mecanismos do próprio aparelho e dos provedores de login. Nenhum sistema é totalmente imune a falhas: mantenha seu aparelho com senha e bloqueio de tela."],
      ["11. Crianças e adolescentes", "O app é educacional e pode ser usado por adolescentes, com o conhecimento e a autorização dos pais ou responsáveis. Não coletamos dados de crianças de forma intencional sem o consentimento de um responsável."],
      ["12. Alterações desta Política", "Esta Política pode ser atualizada. A nova versão será mostrada no app, e você precisará aceitá-la para continuar usando."]
    ]
  };
};
