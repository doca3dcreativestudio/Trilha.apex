window.GLOSS=[
["Algoritmo","Sequência de passos, em ordem, para resolver um problema. Uma receita de bolo é um algoritmo."],
["Programa","Conjunto de instruções escritas numa linguagem que o computador entende."],
["Código","O texto das instruções de um programa, escrito seguindo as regras de uma linguagem."],
["Sintaxe","As regras de escrita de uma linguagem, como a gramática de um idioma."],
["Instrução","Uma ordem para o computador. No Apex, termina com ponto e vírgula."],
["Variável","Caixa com etiqueta que guarda um valor para usar depois. Tem tipo, nome e valor."],
["Tipo de dado","O formato do valor que uma variável aceita: número inteiro, decimal, texto, verdadeiro ou falso."],
["Integer","Tipo para números inteiros, como 7 ou 120."],
["Decimal","Tipo para números com casas decimais, como 19.90. Ideal para dinheiro."],
["String","Tipo para textos. No Apex, sempre entre aspas simples: 'Olá'."],
["Boolean","Tipo que só aceita true (verdadeiro) ou false (falso)."],
["null","Valor vazio: a caixa existe, mas não tem nada dentro."],
["Atribuição","Guardar um valor numa variável, com um único =. Exemplo: idade = 30."],
["Comparação","Pergunta que resulta em true ou false: ==, !=, >, <, >=, <=."],
["Operador lógico","Junta condições: && (E), || (OU) e ! (NÃO)."],
["Condição","Pergunta de sim ou não usada para decidir o que fazer, como em if (idade >= 18)."],
["if / else","Estrutura de decisão: SE a condição for verdadeira, faz uma coisa; SENÃO, faz outra."],
["Bloco","Grupo de instruções entre chaves { }, que executam juntas."],
["Laço (loop)","Estrutura que repete instruções, como for e while."],
["Laço infinito","Laço cuja condição nunca fica falsa, então não para sozinho."],
["Índice","Posição de um item numa lista. A contagem começa em 0."],
["Lista","Variável que guarda vários valores em ordem."],
["Método (função)","Bloco de código com nome, que pode receber entradas e devolver um resultado."],
["Parâmetro","A entrada que um método recebe entre parênteses."],
["return","Palavra que devolve o resultado de um método e o encerra."],
["Classe","Molde que define dados e ações. A partir dela se criam objetos."],
["Objeto (programação)","Algo criado a partir de uma classe com new, como uma casa construída a partir da planta."],
["Comentário","Texto depois de //, ignorado pelo computador, que serve para explicar o código."],
["Bug","Erro num programa."],
["Depurar (debug)","Investigar e corrigir erros, por exemplo mostrando valores com System.debug."],
["Log","Registro onde o System.debug escreve, usado para acompanhar o que o código faz."],
["Erro de compilação","Erro de escrita no código, que impede que ele rode. Exemplo: faltou um ponto e vírgula."],
["Erro de execução","Erro que acontece enquanto o código roda. Exemplo: usar uma variável vazia."],
["Teste de mesa","Simular o código no papel, anotando os valores das variáveis passo a passo."],
["Org","Uma instância da Salesforce de uma empresa, com seus dados, configurações e usuários."],
["Sandbox","Cópia de uma org de produção para desenvolver e testar sem risco. Tipos: Developer, Developer Pro, Partial Copy e Full."],
["Scratch org","Org temporária, criada pela CLI a partir de um arquivo de definição, usada em desenvolvimento orientado a código-fonte."],
["Developer Edition","Org gratuita para estudar e experimentar."],
["Metadado","A configuração da org: objetos, campos, classes, flows e layouts. Diferente dos dados, que são os registros."],
["sObject","Tipo genérico do Apex que representa qualquer registro, como Account ou Imovel__c."],
["__c","Sufixo de objetos e campos personalizados."],
["__r","Sufixo para navegar por um relacionamento personalizado no SOQL."],
["__e","Sufixo de Platform Events."],
["__mdt","Sufixo de Custom Metadata Types: configurações implantáveis como metadado."],
["Lookup","Relacionamento fraco e opcional entre objetos."],
["Master-Detail","Relacionamento forte: o filho herda segurança, é apagado com o pai e permite Roll-Up Summary."],
["Objeto de junção","Objeto com dois Master-Detail que cria um relacionamento muitos-para-muitos."],
["OWD","Org-Wide Default: o acesso base aos registros de cada objeto."],
["Hierarquia de papéis","Estrutura que dá aos gestores acesso aos registros dos subordinados."],
["Permission Set","Conjunto de permissões atribuído a usuários, somando-se ao perfil."],
["FLS","Field-Level Security: controla quem vê e edita cada campo."],
["Apex","Linguagem de programação da Salesforce, fortemente tipada e parecida com Java."],
["SOQL","Linguagem de consulta para buscar registros: SELECT ... FROM ... WHERE."],
["SOSL","Linguagem de busca textual em vários objetos ao mesmo tempo: FIND 'texto' IN ALL FIELDS."],
["DML","Instruções que gravam dados: insert, update, upsert, delete e undelete."],
["Governor limits","Limites por transação, como 100 SOQL e 150 DML síncronos, que garantem uso justo da plataforma."],
["Bulkificação","Escrever código que processa listas de registros de uma vez, sem SOQL ou DML dentro de laços."],
["Trigger","Código Apex que roda antes ou depois de eventos de registro (insert, update, delete, undelete)."],
["Trigger handler","Classe que recebe a lógica de um trigger, deixando o trigger enxuto."],
["Classe de teste","Classe @isTest que verifica o código. Produção exige 75% de cobertura."],
["@future","Anotação para executar um método estático de forma assíncrona."],
["Queueable","Interface para jobs assíncronos que aceitam objetos e podem ser encadeados."],
["Batch Apex","Processamento de grandes volumes em lotes, com start, execute e finish."],
["Schedulable","Interface para agendar a execução de Apex com expressão cron."],
["Flow","Ferramenta de automação declarativa (sem código) da Salesforce."],
["@InvocableMethod","Expõe um método Apex como ação para Flow e Agentforce."],
["Validation rule","Fórmula que bloqueia o salvamento quando retorna TRUE."],
["LWC","Lightning Web Components: framework moderno de interface baseado em padrões da web."],
["Aura","Framework de componentes anterior ao LWC, ainda presente em orgs antigas."],
["Visualforce","Tecnologia de páginas mais antiga, baseada em marcação parecida com HTML."],
["@api","Decorador do LWC que torna uma propriedade pública."],
["@wire","Decorador do LWC que conecta dados reativos, como do Apex ou do LDS."],
["@AuraEnabled","Expõe um método Apex para componentes LWC e Aura."],
["LDS","Lightning Data Service: lê e grava registros no LWC sem Apex, com cache compartilhado."],
["SLDS","Salesforce Lightning Design System: classes CSS e padrões visuais da Salesforce."],
["Named Credential","Guarda a URL e a autenticação de um sistema externo para callouts."],
["Callout","Chamada do Apex a um serviço externo via HTTP."],
["Platform Event","Mensagem publicar/assinar para comunicação orientada a eventos."],
["Change Data Capture","Publica automaticamente eventos a cada mudança em registros."],
["Salesforce CLI","Ferramenta de linha de comando (sf) para criar projetos, implantar e testar."],
["Change Set","Forma declarativa de implantar metadados entre orgs relacionadas."],
["package.xml","Manifesto que lista metadados para a Metadata API."],
["Trailhead","Plataforma oficial e gratuita de aprendizado da Salesforce."],
["Agentforce","Plataforma da Salesforce para criar agentes de IA que executam tarefas."],
["Tópico","Num agente, um assunto com instruções e ações relacionadas."],
["Einstein Trust Layer","Camada de segurança que protege dados no uso de IA generativa."],
["Grounding","Ancorar as respostas da IA em dados reais da empresa."]
];

window.REF=[
["Apex: tipos e coleções","O básico do dia a dia.",`Integer i = 10;  Decimal d = 19.90;  String s = 'texto';
Boolean b = true; Date hoje = Date.today(); Id contaId;
List<String> l = new List<String>{'a', 'b'};
Set<Id> ids = new Set<Id>();
Map<Id, Account> m = new Map<Id, Account>([SELECT Id FROM Account]);`],
["SOQL","Consulta com bind, relacionamento e segurança.",`List<Contact> cs = [
    SELECT Id, Name, Account.Name
    FROM Contact
    WHERE Account.Industry = :setor
    WITH USER_MODE
    ORDER BY CreatedDate DESC
    LIMIT 50
];`],
["DML","Tudo ou nada x sucesso parcial.",`insert registros;
update registros;
upsert registros Codigo_Externo__c;
delete registros;
Database.SaveResult[] r = Database.insert(registros, false);`],
["Trigger com handler","Um trigger por objeto.",`trigger ContaTrigger on Account (before insert, before update, after update) {
    if (Trigger.isBefore) {
        ContaHandler.antes(Trigger.new, Trigger.oldMap);
    } else {
        ContaHandler.depois(Trigger.new, Trigger.oldMap);
    }
}`],
["Teste","Estrutura básica.",`@isTest
private class MeuTest {
    @testSetup
    static void dados() {
        insert new Account(Name = 'Teste');
    }
    @isTest
    static void funciona() {
        Test.startTest();
        // chame seu código
        Test.stopTest();
        Assert.areEqual(1, [SELECT COUNT() FROM Account]);
    }
}`],
["Assíncrono","As quatro formas.",`MinhaClasse.metodoFuture(ids);              // @future
System.enqueueJob(new MeuQueueable());     // Queueable
Database.executeBatch(new MeuBatch(), 200); // Batch
System.schedule('Nome', '0 0 2 * * ?', new MeuAgendado());`],
["Callout","Requisição GET com Named Credential.",`HttpRequest req = new HttpRequest();
req.setEndpoint('callout:MinhaAPI/recurso');
req.setMethod('GET');
HttpResponse res = new Http().send(req);
Map<String, Object> m = (Map<String, Object>) JSON.deserializeUntyped(res.getBody());`],
["LWC: componente com Apex","wire, getter e evento.",`import { LightningElement, api, wire } from 'lwc';
import buscar from '@salesforce/apex/ContaController.buscar';

export default class Lista extends LightningElement {
    @api recordId;
    termo = '';
    @wire(buscar, { termo: '$termo' }) contas;

    get temContas() {
        return this.contas.data && this.contas.data.length > 0;
    }
    tratarBusca(event) {
        this.termo = event.target.value;
    }
}`],
["LWC: template","Condição e lista.",`<template>
    <lightning-input label="Buscar" onchange={tratarBusca}></lightning-input>
    <template lwc:if={temContas}>
        <template for:each={contas.data} for:item="c">
            <p key={c.Id}>{c.Name}</p>
        </template>
    </template>
</template>`],
["Salesforce CLI","Comandos essenciais.",`sf org login web --alias dev
sf project retrieve start --metadata ApexClass
sf project deploy start --source-dir force-app
sf apex run test --test-level RunLocalTests --wait 10
sf apex tail log`]
];

window.LIMS=[["Consultas SOQL (síncrono / assíncrono)","100 / 200"],["Linhas retornadas por SOQL","50.000"],["Instruções DML","150"],["Linhas afetadas por DML","10.000"],["Tempo de CPU (síncrono / assíncrono)","10 s / 60 s"],["Heap (síncrono / assíncrono)","6 MB / 12 MB"],["Callouts por transação","100"],["Cobertura mínima para produção","75%"]];

window.ROADMAP=[
["Lógica","Variáveis, decisões, repetições e funções: a base de qualquer linguagem."],
["Plataforma","Objetos, segurança, Flow. Certificação Platform Administrator ou App Builder."],
["Apex e SOQL","Triggers, testes e assíncrono. Base da certificação Platform Developer."],
["JavaScript","O JavaScript moderno é pré-requisito para o LWC e tem certificação própria."],
["LWC","Telas modernas, wire, LDS e eventos."],
["Integrações","REST, callouts, Named Credentials e eventos."],
["Ferramentas","CLI, VS Code, Git e CI/CD."],
["Agentforce","Ações Apex para agentes, Prompt Builder e Trust Layer."],
["Avançado","Platform Developer II, padrões de arquitetura e desempenho."]
];
