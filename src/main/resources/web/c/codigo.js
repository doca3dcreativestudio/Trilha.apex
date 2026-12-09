// Desafios de código com corretor automático (tipo "code") e miniprojetos.
// O corretor remove comentários, espaços e acentos, deixa tudo minúsculo e confere cada item de "ck":
// [expressão, mensagem se faltar] ou [expressão, mensagem se aparecer, true] (proibido).
(function () {
const C=(t,d,start,ck,sol,w,extra)=>Object.assign({y:"code",q:t,d,start,ck,sol,w},extra||{});

window.APEXC=[
C("Variáveis e log","Crie uma variável <code>Integer</code> chamada <code>idade</code> com o valor 25 e uma <code>String</code> chamada <code>nome</code> com o seu nome. Depois, mostre as duas no log com <code>System.debug</code>.",
`// Escreva seu código aqui
`,[[/integeridade=\d+;/,"Crie a variável: Integer idade = 25;"],[/stringnome='[^']+';/,"Crie a variável: String nome = 'Seu nome'; (texto entre aspas simples)"],[/system\.debug\(idade\)|system\.debug\([^)]*idade/,"Mostre a idade com System.debug(idade);"],[/system\.debug\(nome\)|system\.debug\([^)]*nome/,"Mostre o nome com System.debug(nome);"]],
`Integer idade = 25;
String nome = 'Ana';
System.debug(idade);
System.debug(nome);`,"Variáveis têm tipo, nome e valor. System.debug mostra qualquer valor no log.",{lv:1}),
C("Aprovado ou reprovado","A variável <code>nota</code> já existe. Mostre <code>'Aprovado'</code> se a nota for 7 ou mais; senão, mostre <code>'Reprovado'</code>.",
`Integer nota = 8;
// escreva o if/else aqui
`,[[/if\((nota>=7|7<=nota|nota>6)\)\{?/,"Teste a condição com if (nota >= 7)"],[/'aprovado'/,"Mostre o texto 'Aprovado' quando a condição for verdadeira."],[/\}?else\{?/,"Use else para o caso contrário."],[/'reprovado'/,"Mostre o texto 'Reprovado' no else."]],
`Integer nota = 8;
if (nota >= 7) {
    System.debug('Aprovado');
} else {
    System.debug('Reprovado');
}`,"if testa a condição; else cuida do caso contrário.",{lv:1}),
C("Soma de 1 a 10","Use um laço <code>for</code> para somar os números de 1 a 10 na variável <code>total</code> e mostre o resultado (deve dar 55).",
`Integer total = 0;
// escreva o for aqui
`,[[/for\(integer(\w+)=1;\1<=10;\1\+\+\)|for\(integer(\w+)=1;\2<11;\2\+\+\)/,"Monte o for de 1 a 10: for (Integer i = 1; i <= 10; i++)"],[/total\+=\w+;|total=total\+\w+;/,"Dentro do laço, acumule: total += i;"],[/system\.debug\(total\)/,"No fim, mostre o total com System.debug(total);"]],
`Integer total = 0;
for (Integer i = 1; i <= 10; i++) {
    total += i;
}
System.debug(total);`,"O laço passa por cada número e vai somando no total.",{lv:1}),
C("Lista de convidados","Crie uma <code>List&lt;String&gt;</code> chamada <code>convidados</code> com três nomes e use um for-each para mostrar cada nome no log.",
`// crie a lista e o for-each
`,[[/list<string>convidados=newlist<string>\{'[^']+','[^']+','[^']+'\}/,"Crie a lista com três nomes: new List<String>{'Ana', 'Bia', 'Caio'}"],[/for\(string(\w+):convidados\)/,"Percorra com: for (String nome : convidados)"],[/system\.debug\(/,"Mostre cada nome com System.debug."]],
`List<String> convidados = new List<String>{'Ana', 'Bia', 'Caio'};
for (String nome : convidados) {
    System.debug(nome);
}`,"O for-each passa por cada item da lista, um de cada vez.",{lv:1}),
C("Estoque com Map","Crie um <code>Map&lt;String, Integer&gt;</code> chamado <code>estoque</code>, guarde 'caneta' com 10 e 'lápis' com 5, e mostre a quantidade de canetas.",
`// crie o mapa, guarde e consulte
`,[[/map<string,integer>estoque=newmap<string,integer>\(\)/,"Crie o mapa: Map<String, Integer> estoque = new Map<String, Integer>();"],[/estoque\.put\('caneta',10\)/,"Guarde a caneta: estoque.put('caneta', 10);"],[/estoque\.put\('lapis',5\)/,"Guarde o lápis: estoque.put('lápis', 5);"],[/system\.debug\(estoque\.get\('caneta'\)\)/,"Mostre com System.debug(estoque.get('caneta'));"]],
`Map<String, Integer> estoque = new Map<String, Integer>();
estoque.put('caneta', 10);
estoque.put('lápis', 5);
System.debug(estoque.get('caneta'));`,"put guarda um valor numa chave; get busca pela chave.",{lv:2}),
C("Método que dobra","Crie um método <code>public static Integer dobro(Integer n)</code> que devolve n vezes 2. Depois, mostre <code>dobro(21)</code> no log.",
`// crie o método e chame-o
`,[[/publicstaticintegerdobro\(integer(\w+)\)\{/,"Declare: public static Integer dobro(Integer n) {"],[/return\w+\*2;|return2\*\w+;|return\w+\+\w+;/,"Devolva o dobro: return n * 2;"],[/system\.debug\(dobro\(21\)\)/,"Chame e mostre: System.debug(dobro(21));"]],
`public static Integer dobro(Integer n) {
    return n * 2;
}
System.debug(dobro(21));`,"Um método recebe uma entrada, faz o cálculo e devolve com return.",{lv:2}),
C("Classe com construtor","Crie a classe <code>Produto</code> com o campo <code>Decimal preco</code> e um construtor que recebe o preço e guarda no campo.",
`public class Produto {
    // campo e construtor
}`,[[/publicclassproduto\{/,"A classe deve se chamar Produto."],[/(public|private)?decimalpreco;/,"Declare o campo: public Decimal preco;"],[/publicproduto\(decimal(\w+)\)\{/,"Crie o construtor: public Produto(Decimal preco) {"],[/this\.preco=\w+;/,"Guarde o valor: this.preco = preco;"]],
`public class Produto {
    public Decimal preco;

    public Produto(Decimal preco) {
        this.preco = preco;
    }
}`,"O construtor tem o nome da classe e roda no new Produto(10).",{lv:2}),
C("Consulta com filtro","Busque o <code>Name</code> das contas da cidade guardada em <code>cidade</code> (campo <code>BillingCity</code>), numa lista chamada <code>contas</code>, e mostre quantas vieram.",
`String cidade = 'Recife';
// escreva a consulta
`,[[/list<account>contas=\[select/,"Guarde numa lista: List<Account> contas = [SELECT ..."],[/name/,"Traga o campo Name."],[/fromaccount/,"Busque no objeto Account: FROM Account"],[/wherebillingcity=:cidade/,"Filtre com bind: WHERE BillingCity = :cidade"],[/system\.debug\(contas\.size\(\)\)/,"Mostre a quantidade: System.debug(contas.size());"]],
`String cidade = 'Recife';
List<Account> contas = [SELECT Name FROM Account WHERE BillingCity = :cidade];
System.debug(contas.size());`,"Os dois pontos levam a variável do Apex para dentro do SOQL.",{lv:2}),
C("Atualização em massa","A lista <code>contas</code> já tem as contas. Mude o <code>Rating</code> de todas para <code>'Hot'</code> e salve com <b>um único</b> update, fora do laço.",
`List<Account> contas = [SELECT Id, Rating FROM Account LIMIT 200];
// altere e salve
`,[[/for\(account(\w+):contas\)\{/,"Percorra a lista: for (Account a : contas) {"],[/\.rating='hot';/,"Dentro do laço, altere: a.Rating = 'Hot';"],[/for\([^)]*\)\{[^}]*update/,"O update está dentro do laço! Isso gera um DML por conta. Mova para depois da chave de fechamento.",true],[/\}updatecontas;/,"Depois do laço, salve tudo de uma vez: update contas;"]],
`List<Account> contas = [SELECT Id, Rating FROM Account LIMIT 200];
for (Account a : contas) {
    a.Rating = 'Hot';
}
update contas;`,"Altere tudo na memória e faça um único DML: é a bulkificação.",{lv:3}),
C("Trigger que preenche campo","Crie o trigger <code>ContatoTrigger</code> no <code>Contact</code>, <b>antes de inserir</b>, que preenche <code>LeadSource</code> com <code>'Web'</code> quando estiver vazio.",
`// escreva o trigger
`,[[/triggercontatotriggeroncontact\(beforeinsert\)\{/,"Comece com: trigger ContatoTrigger on Contact (before insert) {"],[/for\(contact(\w+):trigger\.new\)/,"Percorra os registros: for (Contact c : Trigger.new)"],[/\.leadsource==null|string\.isblank\(\w+\.leadsource\)/,"Teste se está vazio: if (c.LeadSource == null)"],[/\.leadsource='web';/,"Preencha: c.LeadSource = 'Web';"],[/(insert|update)\w+;/,"Em before não precisa de insert nem update: a mudança é salva sozinha.",true]],
`trigger ContatoTrigger on Contact (before insert) {
    for (Contact c : Trigger.new) {
        if (c.LeadSource == null) {
            c.LeadSource = 'Web';
        }
    }
}`,"Em before, basta mudar os campos de Trigger.new.",{lv:3}),
C("Detectar mudança","Crie um trigger <code>OppTrigger</code> na <code>Opportunity</code>, <b>depois de atualizar</b>, que mostra no log o Id de cada oportunidade cuja <code>StageName</code> mudou.",
`// escreva o trigger
`,[[/triggeropptriggeronopportunity\(afterupdate\)\{/,"Comece com: trigger OppTrigger on Opportunity (after update) {"],[/for\(opportunity(\w+):trigger\.new\)/,"Percorra Trigger.new."],[/trigger\.oldmap\.get\(\w+\.id\)/,"Pegue a versão anterior: Trigger.oldMap.get(o.Id)"],[/stagename!=|!=\w+\.stagename/,"Compare a fase nova com a antiga usando !="],[/system\.debug\(\w+\.id\)/,"Mostre o Id: System.debug(o.Id);"]],
`trigger OppTrigger on Opportunity (after update) {
    for (Opportunity o : Trigger.new) {
        Opportunity antiga = Trigger.oldMap.get(o.Id);
        if (o.StageName != antiga.StageName) {
            System.debug(o.Id);
        }
    }
}`,"O oldMap guarda a foto de antes; compare com a de agora.",{lv:3}),
C("Primeiro teste","Escreva uma classe de teste que cria uma conta chamada 'Teste', insere e confere que existe 1 conta.",
`// escreva a classe de teste
`,[[/@istest(private)?class\w+\{/,"Marque a classe: @isTest private class ContaTest {"],[/@istest(private|public)?staticvoid\w+\(\)\{/,"Crie o método de teste: @isTest static void cria() {"],[/insert(newaccount\(name='teste'\)|\w+);/,"Insira a conta: insert new Account(Name = 'Teste');"],[/(system\.assertequals|assert\.areequal)\(1,/,"Confira: System.assertEquals(1, [SELECT COUNT() FROM Account]);"],[/selectcount\(\)fromaccount/,"Conte as contas com [SELECT COUNT() FROM Account]."]],
`@isTest
private class ContaTest {
    @isTest
    static void cria() {
        insert new Account(Name = 'Teste');
        System.assertEquals(1, [SELECT COUNT() FROM Account]);
    }
}`,"Teste = preparar, executar e conferir com assert.",{lv:3}),
C("Job na fila","Crie a classe <code>LimparJob</code> que implementa <code>Queueable</code>, com o método <code>execute</code>, e depois a linha que coloca o job na fila.",
`// classe e enfileiramento
`,[[/publicclasslimparjobimplementsqueueable\{/,"Declare: public class LimparJob implements Queueable {"],[/publicvoidexecute\(queueablecontext\w+\)\{/,"Crie: public void execute(QueueableContext ctx) {"],[/system\.enqueuejob\(newlimparjob\(\)\)/,"Enfileire: System.enqueueJob(new LimparJob());"]],
`public class LimparJob implements Queueable {
    public void execute(QueueableContext ctx) {
        System.debug('Limpando...');
    }
}

System.enqueueJob(new LimparJob());`,"Queueable roda depois, em segundo plano.",{lv:3}),
C("Tratando erro","Tente inserir a conta <code>c</code>. Se der <code>DmlException</code>, mostre a mensagem do erro.",
`Account c = new Account();
// try/catch aqui
`,[[/try\{/,"Abra o bloco: try {"],[/insertc;/,"Dentro do try: insert c;"],[/catch\(dmlexception(\w+)\)\{/,"Capture: catch (DmlException e) {"],[/\.getmessage\(\)/,"Mostre a mensagem: System.debug(e.getMessage());"]],
`Account c = new Account();
try {
    insert c;
} catch (DmlException e) {
    System.debug(e.getMessage());
}`,"try tenta, catch trata o erro sem derrubar o programa.",{lv:3}),
C("Consultar CEP","Monte uma requisição GET para <code>'callout:ViaCEP/ws/01001000/json/'</code>, envie e, se o status for 200, mostre o corpo da resposta.",
`// monte, envie e confira
`,[[/httprequest(\w+)=newhttprequest\(\);/,"Crie: HttpRequest req = new HttpRequest();"],[/\.setendpoint\('callout:viacep\/ws\/01001000\/json\/'\)/,"Defina o endereço: req.setEndpoint('callout:ViaCEP/ws/01001000/json/');"],[/\.setmethod\('get'\)/,"Defina o verbo: req.setMethod('GET');"],[/httpresponse(\w+)=newhttp\(\)\.send\(\w+\);/,"Envie: HttpResponse res = new Http().send(req);"],[/getstatuscode\(\)==200/,"Confira: if (res.getStatusCode() == 200)"],[/\.getbody\(\)/,"Mostre: System.debug(res.getBody());"]],
`HttpRequest req = new HttpRequest();
req.setEndpoint('callout:ViaCEP/ws/01001000/json/');
req.setMethod('GET');
HttpResponse res = new Http().send(req);
if (res.getStatusCode() == 200) {
    System.debug(res.getBody());
}`,"Monte o pedido, envie e confira o status antes de usar a resposta.",{lv:3}),
C("Componente com Apex","No JavaScript de um LWC, importe <code>api</code> e <code>wire</code>, importe o método <code>ContatosController.buscar</code>, declare <code>@api recordId</code> e ligue o wire passando <code>contaId: '$recordId'</code> para a propriedade <code>contatos</code>.",
`import { LightningElement } from 'lwc';

export default class ListaContatos extends LightningElement {
}`,[[/import\{(lightningelement,api,wire|lightningelement,wire,api|api,wire,lightningelement|wire,api,lightningelement|api,lightningelement,wire|wire,lightningelement,api)\}from'lwc'/,"Importe também api e wire: import { LightningElement, api, wire } from 'lwc';"],[/importbuscarfrom'@salesforce\/apex\/contatoscontroller\.buscar'/,"Importe o Apex: import buscar from '@salesforce/apex/ContatosController.buscar';"],[/@apirecordid;?/,"Declare: @api recordId;"],[/@wire\(buscar,\{contaid:'\$recordid'\}\)contatos;?/,"Ligue o wire: @wire(buscar, { contaId: '$recordId' }) contatos;"]],
`import { LightningElement, api, wire } from 'lwc';
import buscar from '@salesforce/apex/ContatosController.buscar';

export default class ListaContatos extends LightningElement {
    @api recordId;
    @wire(buscar, { contaId: '$recordId' }) contatos;
}`,"O $ deixa o parâmetro reativo: quando o recordId chega, o wire busca.",{lv:3})
];
window.APEXC.forEach((c,i)=>{c._dc=i});

/* ---------- miniprojetos ---------- */
const L=(h,p,b)=>({y:"learn",h,p,b});

addUnits("logica",[{t:"Projeto: média da turma",d:"Junte tudo num programa de verdade",L:[{t:"Calculadora de média",s:[
L("Seu primeiro projeto","Você vai escrever, em 3 etapas, um programa que calcula a média de 3 notas e diz se o aluno foi aprovado. Em cada etapa, o código anterior já vem pronto para você continuar.","Projetos juntam várias coisas que você aprendeu. Não tenha pressa: se errar, o corretor diz o que falta, e depois de 3 tentativas você pode ver a solução."),
C("Etapa 1: as notas","Crie três variáveis <code>Decimal</code>: <code>n1</code> = 7.5, <code>n2</code> = 8 e <code>n3</code> = 6.",
`// etapa 1
`,[[/decimaln1=7\.5;/,"Crie: Decimal n1 = 7.5;"],[/decimaln2=8(\.0)?;/,"Crie: Decimal n2 = 8;"],[/decimaln3=6(\.0)?;/,"Crie: Decimal n3 = 6;"]],
`Decimal n1 = 7.5;
Decimal n2 = 8;
Decimal n3 = 6;`,"Decimal guarda números com casas decimais."),
C("Etapa 2: a média","Calcule a média das três notas numa variável <code>Decimal media</code> e mostre no log. Lembre dos parênteses: primeiro soma, depois divide.",
`Decimal n1 = 7.5;
Decimal n2 = 8;
Decimal n3 = 6;
// etapa 2
`,[[/decimalmedia=\(n1\+n2\+n3\)\/3;/,"Calcule: Decimal media = (n1 + n2 + n3) / 3;"],[/system\.debug\(media\)/,"Mostre: System.debug(media);"]],
`Decimal n1 = 7.5;
Decimal n2 = 8;
Decimal n3 = 6;
Decimal media = (n1 + n2 + n3) / 3;
System.debug(media);`,"Sem parênteses, só o n3 seria dividido por 3."),
C("Etapa 3: o resultado","Mostre <code>'Aprovado'</code> se a média for 7 ou mais; senão, mostre <code>'Recuperação'</code>.",
`Decimal n1 = 7.5;
Decimal n2 = 8;
Decimal n3 = 6;
Decimal media = (n1 + n2 + n3) / 3;
// etapa 3
`,[[/if\((media>=7|7<=media)\)/,"Teste: if (media >= 7)"],[/'aprovado'/,"Mostre 'Aprovado' no if."],[/else/,"Use else para o outro caso."],[/'recuperacao'/,"Mostre 'Recuperação' no else."]],
`Decimal n1 = 7.5;
Decimal n2 = 8;
Decimal n3 = 6;
Decimal media = (n1 + n2 + n3) / 3;
if (media >= 7) {
    System.debug('Aprovado');
} else {
    System.debug('Recuperação');
}`,"Você juntou variáveis, contas e decisões num programa completo!")
]}]}]);

addUnits("apex",[{t:"Projetos",d:"Construa funcionalidades reais",L:[
{t:"Boas-vindas automáticas",s:[
L("O projeto","Toda conta nova deve ganhar a descrição 'Cliente novo' e a classificação 'Warm'. Você vai criar a classe handler, o trigger e o teste: o pacote completo que um dev entrega.","É exatamente o tipo de tarefa que um desenvolvedor Salesforce recebe no dia a dia."),
C("Etapa 1: a classe handler","Crie a classe <code>ContaHandler</code> com o método <code>public static void preencher(List&lt;Account&gt; contas)</code>, que põe <code>Description = 'Cliente novo'</code> e <code>Rating = 'Warm'</code> em cada conta.",
`public class ContaHandler {
}`,[[/publicclasscontahandler\{/,"A classe deve se chamar ContaHandler."],[/publicstaticvoidpreencher\(list<account>(\w+)\)\{/,"Crie: public static void preencher(List<Account> contas) {"],[/for\(account(\w+):\w+\)/,"Percorra a lista com for (Account a : contas)"],[/\.description='clientenovo';/,"Preencha: a.Description = 'Cliente novo';"],[/\.rating='warm';/,"Preencha: a.Rating = 'Warm';"]],
`public class ContaHandler {
    public static void preencher(List<Account> contas) {
        for (Account a : contas) {
            a.Description = 'Cliente novo';
            a.Rating = 'Warm';
        }
    }
}`,"A lógica fica na classe, fácil de testar e reutilizar."),
C("Etapa 2: o trigger","Crie o trigger <code>ContaTrigger</code> em <code>Account</code>, antes de inserir, que chama <code>ContaHandler.preencher(Trigger.new)</code>.",
`// trigger
`,[[/triggercontatriggeronaccount\(beforeinsert\)\{/,"Comece com: trigger ContaTrigger on Account (before insert) {"],[/contahandler\.preencher\(trigger\.new\);/,"Chame: ContaHandler.preencher(Trigger.new);"]],
`trigger ContaTrigger on Account (before insert) {
    ContaHandler.preencher(Trigger.new);
}`,"O trigger só encaminha: toda a lógica está no handler."),
C("Etapa 3: o teste","Crie o teste: insira uma conta 'Acme', busque de novo o <code>Rating</code> dela e confira que é 'Warm'.",
`@isTest
private class ContaHandlerTest {
    @isTest
    static void preencheCampos() {
        // teste aqui
    }
}`,[[/insert(\w+);|insertnewaccount\(/,"Insira a conta: Account a = new Account(Name = 'Acme'); insert a;"],[/\[selectrating(,\w+)*fromaccount/,"Busque de novo: [SELECT Rating FROM Account WHERE Id = :a.Id]"],[/(system\.assertequals|assert\.areequal)\('warm',/,"Confira: System.assertEquals('Warm', conta.Rating);"]],
`@isTest
private class ContaHandlerTest {
    @isTest
    static void preencheCampos() {
        Account a = new Account(Name = 'Acme');
        insert a;
        Account salva = [SELECT Rating FROM Account WHERE Id = :a.Id];
        System.assertEquals('Warm', salva.Rating);
    }
}`,"Depois do insert, busque de novo para ler o que o trigger gravou.")
]},
{t:"Reajuste em massa",s:[
L("O projeto","A diretoria pediu: aumentar em 10% o valor (Amount) de todas as oportunidades abertas de uma lista de contas. Precisa funcionar com milhares de registros, sem estourar limites.","Aqui você vai usar tudo de bulkificação: Set de Ids, uma consulta com IN, alteração em laço e um único update."),
C("Etapa 1: o serviço","Crie <code>public static void reajustar(Set&lt;Id&gt; contaIds)</code> na classe <code>OportunidadeService</code>: busque as oportunidades com <code>AccountId IN :contaIds</code> e <code>IsClosed = false</code>, multiplique o <code>Amount</code> por 1.1 e salve com um único update.",
`public class OportunidadeService {
}`,[[/publicstaticvoidreajustar\(set<id>(\w+)\)\{/,"Crie: public static void reajustar(Set<Id> contaIds) {"],[/list<opportunity>(\w+)=\[select/,"Busque numa lista: List<Opportunity> opps = [SELECT ..."],[/accountidin:contaids/,"Filtre com: WHERE AccountId IN :contaIds"],[/isclosed=false/,"Só as abertas: AND IsClosed = false"],[/\.amount=\w+\.amount\*1\.1;|\.amount\*=1\.1;/,"Reajuste: o.Amount = o.Amount * 1.1;"],[/for\([^)]*\)\{[^}]*update/,"O update está dentro do laço. Faça um único update depois dele.",true],[/\}update\w+;/,"Depois do laço: update opps;"]],
`public class OportunidadeService {
    public static void reajustar(Set<Id> contaIds) {
        List<Opportunity> opps = [SELECT Id, Amount FROM Opportunity
                                  WHERE AccountId IN :contaIds AND IsClosed = false];
        for (Opportunity o : opps) {
            o.Amount = o.Amount * 1.1;
        }
        update opps;
    }
}`,"Uma consulta, um laço na memória, um update: funciona com 10 ou 10 mil registros."),
C("Etapa 2: teste com 200 registros","No teste, crie uma conta e 200 oportunidades abertas com Amount 100 (use um laço e insira a lista de uma vez). Chame o serviço entre <code>Test.startTest()</code> e <code>Test.stopTest()</code>.",
`@isTest
private class OportunidadeServiceTest {
    @isTest
    static void reajustaEmMassa() {
        Account a = new Account(Name = 'Acme');
        insert a;
        // crie as 200 oportunidades e chame o serviço
    }
}`,[[/list<opportunity>(\w+)=newlist<opportunity>\(\);/,"Crie a lista: List<Opportunity> opps = new List<Opportunity>();"],[/for\(integer(\w+)=0;\1<200;\1\+\+\)/,"Laço de 200: for (Integer i = 0; i < 200; i++)"],[/\.add\(newopportunity\(/,"Adicione: opps.add(new Opportunity(Name = 'Opp ' + i, AccountId = a.Id, StageName = 'Prospecting', CloseDate = Date.today(), Amount = 100));"],[/for\([^)]*\)\{[^}]*insert/,"O insert está dentro do laço. Insira a lista inteira depois dele.",true],[/insert\w+;/,"Insira a lista: insert opps;"],[/test\.starttest\(\);/,"Abra: Test.startTest();"],[/oportunidadeservice\.reajustar\(/,"Chame: OportunidadeService.reajustar(new Set<Id>{a.Id});"],[/test\.stoptest\(\);/,"Feche: Test.stopTest();"]],
`@isTest
private class OportunidadeServiceTest {
    @isTest
    static void reajustaEmMassa() {
        Account a = new Account(Name = 'Acme');
        insert a;
        List<Opportunity> opps = new List<Opportunity>();
        for (Integer i = 0; i < 200; i++) {
            opps.add(new Opportunity(Name = 'Opp ' + i, AccountId = a.Id,
                StageName = 'Prospecting', CloseDate = Date.today(), Amount = 100));
        }
        insert opps;
        Test.startTest();
        OportunidadeService.reajustar(new Set<Id>{a.Id});
        Test.stopTest();
    }
}`,"Testar com 200 registros prova que o código está bulkificado.")
]}]}]);

addUnits("lwc",[{t:"Projeto: lista de contas",d:"Do Apex até a tela",L:[{t:"Componente completo",s:[
L("O projeto","Você vai construir um componente que lista contas: o método Apex que busca os dados, o JavaScript que se conecta a ele e o HTML que mostra a lista.","São as três peças de quase todo componente LWC com dados do Salesforce."),
C("Etapa 1: o Apex","Crie a classe <code>ContaController</code> com sharing e o método <code>@AuraEnabled(cacheable=true)</code> <code>public static List&lt;Account&gt; listar()</code>, que devolve Id e Name de até 10 contas.",
`// classe Apex
`,[[/publicwithsharingclasscontacontroller\{/,"Declare: public with sharing class ContaController {"],[/@auraenabled\(cacheable=true\)/,"Use: @AuraEnabled(cacheable=true)"],[/publicstaticlist<account>listar\(\)\{/,"Crie: public static List<Account> listar() {"],[/return\[selectid,namefromaccount(withuser_mode)?limit10\]/,"Devolva: return [SELECT Id, Name FROM Account LIMIT 10];"]],
`public with sharing class ContaController {
    @AuraEnabled(cacheable=true)
    public static List<Account> listar() {
        return [SELECT Id, Name FROM Account LIMIT 10];
    }
}`,"cacheable=true permite usar o método com @wire."),
C("Etapa 2: o JavaScript","No componente <code>listaContas</code>, importe <code>wire</code>, importe <code>listar</code> do Apex e ligue o wire na propriedade <code>contas</code>.",
`import { LightningElement } from 'lwc';

export default class ListaContas extends LightningElement {
}`,[[/import\{[^}]*wire[^}]*\}from'lwc'/,"Importe wire: import { LightningElement, wire } from 'lwc';"],[/importlistarfrom'@salesforce\/apex\/contacontroller\.listar'/,"Importe: import listar from '@salesforce/apex/ContaController.listar';"],[/@wire\(listar\)contas;?/,"Ligue: @wire(listar) contas;"]],
`import { LightningElement, wire } from 'lwc';
import listar from '@salesforce/apex/ContaController.listar';

export default class ListaContas extends LightningElement {
    @wire(listar) contas;
}`,"O wire chama o Apex e entrega o resultado em contas.data."),
C("Etapa 3: o HTML","Mostre os nomes: dentro de <code>&lt;template lwc:if={contas.data}&gt;</code>, use <code>for:each</code> em <code>contas.data</code>, com <code>key={c.Id}</code>.",
`<template>
    <!-- seu HTML -->
</template>`,[[/<templatelwc:if=\{contas\.data\}>/,"Use: <template lwc:if={contas.data}>"],[/for:each=\{contas\.data\}/,"Repita com: for:each={contas.data}"],[/for:item="(\w+)"/,"Nomeie o item: for:item=\"c\""],[/key=\{\w+\.id\}/,"Coloque a key: key={c.Id}"],[/\{\w+\.name\}/,"Mostre o nome: {c.Name}"]],
`<template>
    <template lwc:if={contas.data}>
        <template for:each={contas.data} for:item="c">
            <p key={c.Id}>{c.Name}</p>
        </template>
    </template>
</template>`,"Componente completo: dados do Apex, ligação no JS e exibição no HTML.")
]}]}]);

addUnits("integracao",[{t:"Projeto: busca de CEP",d:"Integração ponta a ponta",L:[{t:"Serviço de CEP",s:[
L("O projeto","Você vai criar um serviço que consulta um CEP numa API externa (via Named Credential ViaCEP) e um teste com mock, como se faz em projetos reais.","Integração é uma das habilidades mais valorizadas no mercado Salesforce."),
C("Etapa 1: o serviço","Crie <code>public static String cidade(String cep)</code> na classe <code>CepService</code>: faça um GET em <code>'callout:ViaCEP/ws/' + cep + '/json/'</code> e devolva o valor de <code>localidade</code> do JSON.",
`public class CepService {
}`,[[/publicstaticstringcidade\(string(\w+)\)\{/,"Crie: public static String cidade(String cep) {"],[/\.setendpoint\('callout:viacep\/ws\/'\+\w+\+'\/json\/'\)/,"Monte o endereço: req.setEndpoint('callout:ViaCEP/ws/' + cep + '/json/');"],[/\.setmethod\('get'\)/,"Use GET: req.setMethod('GET');"],[/newhttp\(\)\.send\(/,"Envie: HttpResponse res = new Http().send(req);"],[/json\.deserializeuntyped\(\w+\.getbody\(\)\)/,"Leia o JSON: JSON.deserializeUntyped(res.getBody())"],[/\.get\('localidade'\)/,"Pegue a cidade: dados.get('localidade')"],[/return/,"Devolva o resultado com return."]],
`public class CepService {
    public static String cidade(String cep) {
        HttpRequest req = new HttpRequest();
        req.setEndpoint('callout:ViaCEP/ws/' + cep + '/json/');
        req.setMethod('GET');
        HttpResponse res = new Http().send(req);
        Map<String, Object> dados = (Map<String, Object>) JSON.deserializeUntyped(res.getBody());
        return (String) dados.get('localidade');
    }
}`,"Monte, envie, leia o JSON e devolva o campo que interessa."),
C("Etapa 2: o teste com mock","Complete o teste: registre o mock com <code>Test.setMock</code>, chame <code>CepService.cidade('01001000')</code> e confira que devolve 'São Paulo'.",
`@isTest
private class CepServiceTest {
    private class Mock implements HttpCalloutMock {
        public HttpResponse respond(HttpRequest req) {
            HttpResponse r = new HttpResponse();
            r.setStatusCode(200);
            r.setBody('{"localidade":"São Paulo"}');
            return r;
        }
    }
    @isTest
    static void buscaCidade() {
        // registre o mock, chame e confira
    }
}`,[[/test\.setmock\(httpcalloutmock\.class,newmock\(\)\);/,"Registre: Test.setMock(HttpCalloutMock.class, new Mock());"],[/cepservice\.cidade\('01001000'\)/,"Chame: CepService.cidade('01001000')"],[/(system\.assertequals|assert\.areequal)\('saopaulo',/,"Confira: System.assertEquals('São Paulo', resultado);"]],
`@isTest
private class CepServiceTest {
    private class Mock implements HttpCalloutMock {
        public HttpResponse respond(HttpRequest req) {
            HttpResponse r = new HttpResponse();
            r.setStatusCode(200);
            r.setBody('{"localidade":"São Paulo"}');
            return r;
        }
    }
    @isTest
    static void buscaCidade() {
        Test.setMock(HttpCalloutMock.class, new Mock());
        String resultado = CepService.cidade('01001000');
        System.assertEquals('São Paulo', resultado);
    }
}`,"Com o mock, o teste não depende da internet e sempre dá o mesmo resultado.")
]}]}]);
})();
