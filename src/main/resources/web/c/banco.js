// Banco de questões extra, usado só nos simulados
window.BANK=[
{tk:"apex",q:"Um desenvolvedor precisa que uma consulta SOQL respeite as permissões de objeto e de campo do usuário. O que usar?",o:["WITH USER_MODE","with sharing na classe","@AuraEnabled","LIMIT 1"],a:0,w:"WITH USER_MODE aplica permissões de objeto, FLS e compartilhamento. with sharing trata só do compartilhamento de registros."},
{tk:"apex",q:"Quantos registros, no máximo, um trigger recebe por vez?",o:["100","200","500","2000"],a:1,w:"Triggers processam lotes de até 200 registros. Por isso precisam ser bulkificados."},
{tk:"apex",q:"Qual o limite de instruções DML numa transação?",o:["100","150","200","10.000"],a:1,w:"São 150 instruções DML. O limite de 10.000 é de linhas afetadas."},
{tk:"apex",q:"Num teste, qual chamada força a execução do código assíncrono pendente?",o:["Test.startTest()","Test.stopTest()","System.runAs()","Test.setMock()"],a:1,w:"Ao chamar Test.stopTest(), jobs @future, Queueable e Batch enfileirados no teste são executados."},
{tk:"apex",q:"Qual anotação cria dados de teste uma única vez para todos os métodos da classe?",o:["@isTest","@testSetup","@TestVisible","@future"],a:1,w:"O método @testSetup roda antes dos testes, e cada teste recebe uma cópia limpa dos dados."},
{tk:"apex",q:"É preciso processar 5 milhões de registros toda noite. Qual a melhor abordagem?",o:["Um trigger","Um método @future","Batch Apex agendado","Uma consulta SOQL grande"],a:2,w:"Batch Apex divide o trabalho em lotes, cada um com limites próprios, e pode ser agendado com Schedulable."},
{tk:"apex",q:"Qual exceção ocorre ao atribuir a um único sObject uma consulta que não retornou nada?",o:["NullPointerException","QueryException","DmlException","ListException"],a:1,w:"A mensagem é 'List has no rows for assignment to SObject'."},
{tk:"apex",q:"Em quais eventos de trigger o Trigger.old está disponível?",o:["insert e update","update e delete","Só insert","Todos"],a:1,w:"Em insert não existe versão anterior. Em update e delete, Trigger.old traz os valores de antes."},
{tk:"apex",q:"Qual técnica comum evita que um trigger chame a si mesmo em loop?",o:["Usar uma variável static de controle","Usar @future em tudo","Apagar o trigger","Usar SOQL dentro do laço"],a:0,w:"Uma variável static dura a transação inteira e pode marcar que a lógica já rodou."},
{tk:"apex",q:"Qual a diferença de Database.insert(lista, false) para insert lista?",o:["Nenhuma","Permite sucesso parcial e devolve o resultado de cada registro","É mais rápido","Ignora as regras de validação"],a:1,w:"Com allOrNone = false, os registros válidos são salvos e os erros vêm em SaveResult."},
{tk:"apex",q:"Qual cláusula SOQL agrupa resultados para usar funções como COUNT() e SUM()?",o:["ORDER BY","GROUP BY","HAVING","WITH"],a:1,w:"GROUP BY agrupa; HAVING filtra os grupos depois."},
{tk:"apex",q:"Quando SOSL é mais indicado que SOQL?",o:["Para buscar um texto em vários objetos ao mesmo tempo","Para contar registros","Para atualizar dados","Para consultar um único registro pelo Id"],a:0,w:"SOSL faz busca textual em vários objetos: FIND 'Acme' IN ALL FIELDS RETURNING Account, Contact."},
{tk:"apex",q:"Com 10 contas na lista, quantas consultas SOQL este código executa?",c:`for (Account a : contas) {
    List<Contact> cs = [SELECT Id FROM Contact WHERE AccountId = :a.Id];
}`,o:["1","10","11","0"],a:1,w:"Uma consulta por volta do laço: 10 consultas. Bulkificado, seria 1."},
{tk:"apex",q:"Qual tipo de job assíncrono aceita objetos complexos como parâmetro e pode ser encadeado?",o:["@future","Queueable","Schedulable","Trigger"],a:1,w:"@future só aceita primitivos. Queueable aceita objetos e pode enfileirar outro job no execute."},
{tk:"apex",q:"Qual anotação expõe um método Apex para um componente LWC?",o:["@AuraEnabled","@InvocableMethod","@RestResource","@RemoteAction"],a:0,w:"@AuraEnabled serve para LWC e Aura. @RemoteAction é do Visualforce."},
{tk:"apex",q:"Para implantar em produção, qual cobertura cada trigger precisa ter?",o:["Nenhuma","Alguma cobertura (mais de 0%)","Pelo menos 75% cada","100%"],a:1,w:"A org precisa de 75% no total, e todo trigger precisa ter pelo menos alguma cobertura."},
{tk:"apex",q:"Por padrão, um método Apex pode ser sobrescrito numa subclasse?",o:["Sim, sempre","Não, só se for virtual ou abstract","Só se for public","Só se for static"],a:1,w:"No Apex, métodos são finais por padrão. Marque como virtual ou abstract para permitir override."},
{tk:"apex",q:"Ao salvar um registro, o que roda primeiro entre estas opções?",o:["Triggers before","Regras de validação personalizadas","Triggers after","Flows after-save"],a:0,w:"Na ordem de execução, os triggers before vêm antes das regras de validação personalizadas, que vêm antes dos triggers after."},
{tk:"apex",q:"Qual coleção garante que não haverá elementos repetidos?",o:["List","Set","Map de listas","Array"],a:1,w:"Set descarta duplicados automaticamente."},
{tk:"apex",q:"Para que servem os Custom Metadata Types (__mdt)?",o:["Guardar configurações que podem ser implantadas como metadado","Guardar logs de erro","Substituir objetos padrão","Criar relatórios"],a:0,w:"Os registros de Custom Metadata viajam no deploy e podem ser lidos sem gastar consultas SOQL."},
{tk:"plataforma",q:"Qual recurso dá acesso a registros para um grupo de usuários com base em critérios?",o:["Regra de compartilhamento","Page layout","Perfil","Validation rule"],a:0,w:"Regras de compartilhamento ampliam o acesso além do OWD, por dono ou por critérios."},
{tk:"plataforma",q:"Um campo deve somar o valor de todos os itens filhos de um Master-Detail. O que usar?",o:["Campo fórmula","Roll-Up Summary","Picklist","Lookup"],a:1,w:"Roll-Up Summary calcula COUNT, SUM, MIN ou MAX dos filhos de um Master-Detail."},
{tk:"plataforma",q:"Qual sandbox é a mais indicada para testes de desempenho com todos os dados de produção?",o:["Developer","Developer Pro","Partial Copy","Full"],a:3,w:"Só a Full copia todos os dados."},
{tk:"plataforma",q:"Qual tipo de relacionamento existe apenas no objeto User, por exemplo para indicar o gerente?",o:["Lookup","Master-Detail","Hierárquico","Externo"],a:2,w:"O relacionamento hierárquico é um tipo especial de lookup, disponível só em User."},
{tk:"plataforma",q:"Qual ferramenta a Salesforce recomenda hoje para automação declarativa?",o:["Workflow Rules","Process Builder","Flow","Approval Process apenas"],a:2,w:"Workflow Rules e Process Builder estão descontinuados; o caminho é o Flow."},
{tk:"js",q:"O que [1, 2, 3].includes(2) retorna?",o:["true","false","2","1"],a:0,w:"includes verifica se o valor existe no array."},
{tk:"js",q:"O que aparece em console.log(typeof [])?",o:["array","object","list","undefined"],a:1,w:"Arrays são objetos em JavaScript. Para testar se é array, use Array.isArray()."},
{tk:"js",q:"O que Promise.all faz?",o:["Espera todas as promises; falha se alguma falhar","Pega só a primeira que terminar","Cancela todas","Executa uma depois da outra"],a:0,w:"Promise.all resolve quando todas resolvem e rejeita na primeira rejeição."},
{tk:"js",q:"Qual método transforma um objeto em texto JSON?",o:["JSON.parse","JSON.stringify","Object.toJSON","String(obj)"],a:1,w:"stringify gera o texto; parse faz o caminho inverso."},
{tk:"js",q:"Qual a diferença entre let e const?",o:["Nenhuma","Uma variável const não pode ser reatribuída","let não pode mudar","const só funciona em funções"],a:1,w:"const impede a reatribuição, mas o conteúdo de objetos e arrays const ainda pode mudar."},
{tk:"lwc",q:"Como comunicar dois componentes LWC sem relação de pai e filho na mesma página?",o:["@api","Lightning Message Service","Um getter","CSS"],a:1,w:"O Lightning Message Service publica e assina mensagens entre componentes de qualquer lugar da página."},
{tk:"lwc",q:"De qual módulo vem o adaptador getRecord?",o:["lightning/uiRecordApi","lightning/navigation","@salesforce/apex","lwc"],a:0,w:"lightning/uiRecordApi traz getRecord, updateRecord e outros recursos do Lightning Data Service."},
{tk:"lwc",q:"Depois de salvar dados de forma imperativa, como atualizar o resultado de um @wire do Apex?",o:["Recarregar a página","refreshApex","connectedCallback","Não é possível"],a:1,w:"refreshApex(this.resultadoWire) busca os dados de novo e atualiza o cache."},
{tk:"lwc",q:"Qual diretiva substitui if:true nas versões atuais do LWC?",o:["lwc:if","v-if","*ngIf","if:show"],a:0,w:"lwc:if, lwc:elseif e lwc:else substituem if:true e if:false."},
{tk:"lwc",q:"Para que serve o NavigationMixin?",o:["Navegar para registros, páginas e URLs","Chamar Apex","Mostrar toasts","Criar eventos"],a:0,w:"Com this[NavigationMixin.Navigate](pageReference), o componente navega sem montar URLs à mão."},
{tk:"integracao",q:"Qual recurso guarda a URL e a autenticação de um serviço externo?",o:["Remote Site Setting","Named Credential","Custom Label","Static Resource"],a:1,w:"A Named Credential guarda endpoint e autenticação; no código, use callout:Nome."},
{tk:"integracao",q:"Qual API é mais indicada para carregar milhões de registros?",o:["REST API","SOAP API","Bulk API","Streaming API"],a:2,w:"A Bulk API processa grandes volumes de forma assíncrona."},
{tk:"integracao",q:"Qual status HTTP indica que um recurso foi criado?",o:["200","201","204","301"],a:1,w:"201 Created. O 200 indica sucesso genérico, e o 204, sucesso sem conteúdo."},
{tk:"devops",q:"Qual comando cria uma scratch org?",o:["sf org create scratch","sf scratch new","sf project create org","sf org login web"],a:0,w:"sf org create scratch usa um arquivo de definição, como config/project-scratch-def.json."},
{tk:"devops",q:"Para que serve o arquivo .forceignore?",o:["Ignorar arquivos no deploy e no retrieve","Ignorar erros de teste","Esconder campos","Bloquear usuários"],a:0,w:"Funciona como o .gitignore, só que para as operações da Salesforce CLI."},
{tk:"agentforce",q:"Num agente do Agentforce, o que agrupa instruções e ações sobre um assunto?",o:["Tópico","Perfil","Página","Relatório"],a:0,w:"Cada tópico define um assunto, com suas instruções e ações."},
{tk:"agentforce",q:"O que a Einstein Trust Layer faz com dados sensíveis antes de enviar ao modelo de IA?",o:["Mascara os dados","Envia tudo sem mudanças","Apaga o registro","Traduz para inglês"],a:0,w:"Ela mascara dados sensíveis e garante retenção zero de dados no provedor do modelo."}
].map((b,i)=>Object.assign(b,{y:"mc",_tk:b.tk,_id:"bank:"+i}));

window.LAB=[
{t:"Olá, mundo",d:"Mostre a frase Olá, mundo! no console.",start:`console.log('...');`,expect:"Olá, mundo!"},
{t:"Contagem",d:"Mostre os números de 1 a 5, um por linha, usando um laço for.",start:`for (let i = 1; i <= 5; i++) {
  // seu código aqui
}`,expect:"1\n2\n3\n4\n5"},
{t:"Soma da lista",d:"Some todos os números da lista e mostre o total.",start:`const nums = [4, 8, 15, 16, 23, 42];
let total = 0;
// some aqui
console.log(total);`,expect:"108"},
{t:"Só os pares",d:"Use filter para mostrar só os números pares.",start:`const nums = [1, 2, 3, 4, 5, 6];
const pares = nums; // troque por um filter
console.log(pares);`,expect:"[2,4,6]"},
{t:"Aprovado ou não",d:"Complete a função situacao(nota): ela devolve 'Aprovado' para nota 7 ou mais e 'Reprovado' para o resto.",start:`function situacao(nota) {
  // seu código aqui
}
console.log(situacao(8));
console.log(situacao(5));`,expect:"Aprovado\nReprovado"},
{t:"Maior número",d:"Encontre o maior número da lista sem usar Math.max.",start:`const nums = [12, 7, 31, 4, 19];
let maior = nums[0];
// percorra a lista e atualize maior
console.log(maior);`,expect:"31"},
{t:"Contas ativas",d:"A lista simula registros da Salesforce. Mostre os nomes das contas ativas, separados por vírgula e espaço.",start:`const contas = [
  { Name: 'Acme', Ativa: true },
  { Name: 'Globex', Ativa: false },
  { Name: 'Initech', Ativa: true }
];
// use filter, map e join(', ')
`,expect:"Acme, Initech"},
{t:"Livre",d:"Escreva qualquer código JavaScript e veja o resultado. Este não vale XP.",start:`// Experimente!
const nome = 'Dev';
console.log('Olá, ' + nome);`,expect:null}
];
