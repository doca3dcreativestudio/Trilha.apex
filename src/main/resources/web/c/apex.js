addTrack({id:"apex",t:"Apex",d:"A linguagem de programação da Salesforce",U:[
{t:"Primeiros passos",d:"Sintaxe, variáveis e tipos",L:[
{t:"Olá, Apex",s:[
{y:"learn",h:"O que é Apex?",p:"Apex é a linguagem de programação da Salesforce. A sintaxe lembra Java e o código roda nos servidores da Salesforce. Toda instrução termina com <code>;</code>",c:`System.debug('Olá, Apex!');`},
{y:"mc",q:"O que System.debug faz?",o:["Escreve uma mensagem no log de depuração","Mostra um pop-up para o usuário","Salva um registro no banco","Cria uma nova classe"],a:0,w:"System.debug grava no Debug Log, onde você confere valores enquanto programa."},
{y:"learn",h:"Variáveis",p:"Uma variável tem <b>tipo</b>, <b>nome</b> e <b>valor</b>. Textos (String) usam <b>aspas simples</b>.",c:`String nome = 'Ana';
Integer idade = 30;
Boolean ativo = true;`},
{y:"fill",q:"Declare uma variável de texto:",c:`___ cidade = 'Recife';`,o:["String","Integer","Boolean","Text"],a:["String"],w:"Textos são do tipo String."},
{y:"mc",q:"Qual linha é válida em Apex?",o:[`String s = "oi";`,`String s = 'oi';`,`String s = 'oi'`,`String s = oi;`],a:1,w:"Apex usa aspas simples para texto e exige ponto e vírgula no fim."}]},
{t:"Tipos e operadores",s:[
{y:"learn",h:"Tipos primitivos",p:"Os mais usados: <code>Integer</code>, <code>Long</code>, <code>Decimal</code> (dinheiro), <code>Double</code>, <code>Boolean</code>, <code>Date</code>, <code>Datetime</code> e <code>Id</code>. Variável sem valor vale <code>null</code>.",c:`Decimal preco = 19.90;
Integer qtd = 3;
Decimal total = preco * qtd; // 59.70
Integer x;
System.debug(x); // null`},
{y:"mc",q:"O que aparece no log?",c:`Integer a = 7;
Integer b = 2;
System.debug(a / b);`,o:["3.5","3","4","Erro de compilação"],a:1,w:"Divisão entre dois Integer descarta a parte decimal: 7 / 2 = 3."},
{y:"learn",h:"Comparações",p:"Operadores: <code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&amp;&amp;</code> (e), <code>||</code> (ou), <code>!</code> (não). Curiosidade: <code>==</code> entre Strings ignora maiúsculas e minúsculas.",c:`String a = 'APEX';
String b = 'apex';
System.debug(a == b);      // true
System.debug(a.equals(b)); // false`},
{y:"mc",q:"Qual tipo é o recomendado para valores em dinheiro?",o:["Integer","Double","Decimal","Long"],a:2,w:"Decimal guarda casas decimais com precisão; campos de moeda da Salesforce usam Decimal."},
{y:"fill",q:"As duas condições precisam ser verdadeiras:",c:`Boolean podeComprar = idade >= 18 ___ temSaldo;`,o:["&&","||","==","+="],a:["&&"],w:"&& (E lógico) só resulta true se os dois lados forem true."}]}]},
{t:"Controle de fluxo",d:"Decisões e repetições",L:[
{t:"if, else e switch",s:[
{y:"learn",h:"if / else",p:"Executa blocos diferentes conforme uma condição.",c:`if (nota >= 7) {
    System.debug('Aprovado');
} else if (nota >= 5) {
    System.debug('Recuperação');
} else {
    System.debug('Reprovado');
}`},
{y:"mc",q:"Com o código acima e nota = 5, o que é impresso?",o:["Aprovado","Recuperação","Reprovado","Nada"],a:1,w:"5 não é >= 7, mas é >= 5, então cai no else if."},
{y:"fill",q:"Complete a decisão:",c:`___ (saldo < 0) {
    System.debug('Negativo');
}`,o:["if","when","for","case"],a:["if"],w:"if testa a condição entre parênteses."},
{y:"learn",h:"switch on",p:"Compara um valor com vários casos. <code>when else</code> cobre todo o resto.",c:`switch on status {
    when 'Novo' {
        System.debug('Começando');
    }
    when 'Ganho', 'Perdido' {
        System.debug('Encerrado');
    }
    when else {
        System.debug('Em andamento');
    }
}`},
{y:"mc",q:"No switch do Apex, o que cobre qualquer outro caso?",o:["default","when else","otherwise","else"],a:1,w:"Apex usa when else, e não default como em Java."}]},
{t:"Laços",s:[
{y:"learn",h:"for",p:"O for tradicional usa um contador. O for-each percorre cada item de uma coleção.",c:`for (Integer i = 0; i < 3; i++) {
    System.debug(i); // 0, 1, 2
}
for (String fruta : frutas) {
    System.debug(fruta);
}`},
{y:"mc",q:"O que aparece no log?",c:`Integer total = 0;
for (Integer i = 1; i <= 3; i++) {
    total += i;
}
System.debug(total);`,o:["3","5","6","10"],a:2,w:"1 + 2 + 3 = 6."},
{y:"order",q:"Monte um for-each que imprime cada nome:",l:[`List<String> nomes = new List<String>{'Ana', 'Bia'};`,`for (String n : nomes) {`,`    System.debug(n);`,`}`],w:"Primeiro a lista, depois o for, o corpo e o fechamento."},
{y:"learn",h:"while",p:"Repete enquanto a condição for verdadeira. Atualize a variável para não criar um laço infinito.",c:`Integer i = 3;
while (i > 0) {
    System.debug(i);
    i--;
}`},
{y:"mc",q:"Quantas vezes o System.debug é executado?",c:`Integer i = 0;
while (i < 4) {
    i += 2;
    System.debug(i);
}`,o:["1","2","3","4"],a:1,w:"Imprime 2 e depois 4. Com i = 4, a condição i < 4 falha."}]}]},
{t:"Coleções",d:"List, Set e Map",L:[
{t:"List",s:[
{y:"learn",h:"Listas",p:"Uma List é ordenada, aceita repetidos e começa no índice 0.",c:`List<String> cores = new List<String>{'azul', 'verde'};
cores.add('rosa');
System.debug(cores[0]);     // azul
System.debug(cores.size()); // 3`},
{y:"mc",q:"O que aparece no log?",c:`List<Integer> n = new List<Integer>{10, 20, 30};
System.debug(n[1]);`,o:["10","20","30","Erro"],a:1,w:"O índice 1 é o segundo item, porque a contagem começa em 0."},
{y:"fill",q:"Adicione um item ao fim da lista:",c:`cores.___('roxo');`,o:["add","push","append","insert"],a:["add"],w:"List.add() coloca o item no fim."},
{y:"mc",q:"Uma lista tem 3 itens. O que acontece ao ler n[3]?",o:["Retorna null","Lança ListException","Retorna 0","Cria um item novo"],a:1,w:"Os índices válidos são 0, 1 e 2. Fora disso, Apex lança ListException (List index out of bounds)."}]},
{t:"Set e Map",s:[
{y:"learn",h:"Set",p:"Um Set não guarda repetidos e não tem índice. É ótimo para juntar Ids.",c:`Set<String> tags = new Set<String>{'a', 'b', 'a'};
System.debug(tags.size());        // 2
System.debug(tags.contains('b')); // true`},
{y:"learn",h:"Map",p:"Um Map liga cada <b>chave</b> a um <b>valor</b>.",c:`Map<String, Integer> estoque = new Map<String, Integer>();
estoque.put('caneta', 12);
System.debug(estoque.get('caneta'));      // 12
System.debug(estoque.containsKey('lápis')); // false`},
{y:"mc",q:"Qual coleção usar para guardar Ids sem repetição?",o:["List<Id>","Set<Id>","Map<Id, Id>","String"],a:1,w:"Set descarta duplicados automaticamente."},
{y:"fill",q:"Busque a conta pelo Id:",c:`Map<Id, Account> contas = new Map<Id, Account>(listaDeContas);
Account c = contas.___(algumId);`,o:["get","find","put","index"],a:["get"],w:"Map.get(chave) devolve o valor, ou null se a chave não existir."},
{y:"mc",q:"O que aparece no log?",c:`Map<String, Integer> m = new Map<String, Integer>();
m.put('x', 1);
m.put('x', 5);
System.debug(m.get('x'));`,o:["1","5","6","Erro"],a:1,w:"Um put com a mesma chave substitui o valor anterior."}]}]},
{t:"Classes e métodos",d:"Organize seu código",L:[
{t:"Classes",s:[
{y:"learn",h:"Sua primeira classe",p:"Uma classe agrupa dados e métodos. Para usar um método de instância, crie um objeto com <code>new</code>.",c:`public class Calculadora {
    public Integer somar(Integer a, Integer b) {
        return a + b;
    }
}

Calculadora calc = new Calculadora();
System.debug(calc.somar(2, 3)); // 5`},
{y:"fill",q:"Declare uma classe:",c:`public ___ Saudacao {
}`,o:["class","object","void","new"],a:["class"],w:"A palavra-chave é class."},
{y:"learn",h:"static",p:"Um método <code>static</code> pertence à classe e é chamado sem <code>new</code>.",c:`public class Util {
    public static String limpar(String s) {
        return s.trim().toLowerCase();
    }
}

String r = Util.limpar('  OLÁ  '); // 'olá'`},
{y:"mc",q:"Como chamar o método static limpar da classe Util?",o:["Util.limpar(x)","new Util.limpar(x)","Util->limpar(x)","limpar.Util(x)"],a:0,w:"Métodos static são chamados como NomeDaClasse.metodo()."},
{y:"mc",q:"Qual palavra indica que um método não retorna nada?",o:["null","void","empty","none"],a:1,w:"void significa sem retorno."}]},
{t:"Acesso e construtores",s:[
{y:"learn",h:"Modificadores e construtor",p:"Acesso: <code>private</code> (padrão), <code>protected</code>, <code>public</code> e <code>global</code>. O construtor tem o mesmo nome da classe e roda no <code>new</code>.",c:`public class Pedido {
    private Decimal valor;

    public Pedido(Decimal valor) {
        this.valor = valor;
    }

    public Decimal getValor() {
        return valor;
    }
}`},
{y:"mc",q:"Qual é o acesso padrão quando nenhum modificador é informado?",o:["public","global","private","protected"],a:2,w:"Sem modificador, métodos e variáveis são private."},
{y:"order",q:"Monte uma classe com construtor:",l:[`public class Cliente {`,`    public String nome;`,`    public Cliente(String nome) {`,`        this.nome = nome;`,`    }`,`}`],w:"this.nome é o campo; nome sozinho é o parâmetro."},
{y:"learn",h:"Compartilhamento",p:"<code>with sharing</code> faz a classe respeitar as regras de compartilhamento do usuário atual. <code>without sharing</code> ignora essas regras.",c:`public with sharing class ContaService {
}`},
{y:"mc",q:"O que with sharing faz?",o:["Aplica as regras de compartilhamento do usuário atual","Deixa a classe visível em outras orgs","Torna todos os métodos públicos","Compartilha variáveis entre classes"],a:0,w:"Com with sharing, a classe só enxerga os registros que o usuário pode ver."}]}]},
{t:"SOQL",d:"Consultando dados",L:[
{t:"Consultas básicas",s:[
{y:"learn",h:"SOQL no Apex",p:"SOQL é a linguagem de consulta da Salesforce. No Apex, ela vai entre colchetes e devolve uma lista de registros.",c:`List<Account> contas = [
    SELECT Id, Name
    FROM Account
    WHERE Industry = 'Banking'
    LIMIT 10
];`},
{y:"fill",q:"Complete a consulta:",c:`List<Contact> cs = [___ Id, Email FROM Contact];`,o:["SELECT","GET","FIND","FETCH"],a:["SELECT"],w:"Toda consulta SOQL começa com SELECT."},
{y:"mc",q:"Em que cláusula vai o filtro?",o:["FILTER","WHERE","IF","HAVING"],a:1,w:"WHERE filtra os registros. HAVING existe, mas filtra agrupamentos."},
{y:"learn",h:"Variáveis de bind",p:"Para usar uma variável do Apex na consulta, coloque <code>:</code> antes do nome.",c:`String setor = 'Retail';
List<Account> r = [
    SELECT Name FROM Account
    WHERE Industry = :setor
];`},
{y:"fill",q:"Use a variável idsDasContas na consulta:",c:`[SELECT Name FROM Account WHERE Id IN ___idsDasContas]`,o:[":","@","$","#"],a:[":"],w:"O bind usa dois pontos e funciona com variáveis e coleções."}]},
{t:"Relacionamentos",s:[
{y:"learn",h:"Pai e filhos",p:"Do filho para o pai, use ponto. Do pai para os filhos, faça uma subconsulta com o nome do relacionamento, que costuma estar no plural.",c:`// filho -> pai
SELECT Name, Account.Name FROM Contact

// pai -> filhos
SELECT Name, (SELECT LastName FROM Contacts)
FROM Account`},
{y:"mc",q:"Como trazer o nome da conta ao consultar Contact?",o:["Account.Name","AccountName","Contacts.Name","(SELECT Name FROM Account)"],a:0,w:"Do filho para o pai, use o campo de relacionamento com ponto: Account.Name."},
{y:"learn",h:"Um único registro",p:"Você pode atribuir o resultado direto a um sObject, mas, se nada for encontrado, o Apex lança um erro.",c:`Account a = [
    SELECT Id FROM Account
    WHERE Name = 'Acme' LIMIT 1
];`},
{y:"mc",q:"Se a consulta acima não encontrar nada, o que acontece?",o:["a recebe null","Lança QueryException","a vira uma lista vazia","Um registro novo é criado"],a:1,w:"O erro é 'List has no rows for assignment to SObject'. Para evitar, consulte em uma List e verifique se ela está vazia."},
{y:"mc",q:"Como ordenar do mais recente para o mais antigo?",o:["ORDER BY CreatedDate DESC","SORT CreatedDate DOWN","ORDER CreatedDate ASC","BY CreatedDate REVERSE"],a:0,w:"ORDER BY campo DESC ordena de forma decrescente."}]}]},
{t:"DML e limites",d:"Salvando dados do jeito certo",L:[
{t:"DML",s:[
{y:"learn",h:"insert, update, delete",p:"As instruções DML gravam no banco: <code>insert</code>, <code>update</code>, <code>upsert</code>, <code>delete</code> e <code>undelete</code>.",c:`Account a = new Account(Name = 'Acme');
insert a;
System.debug(a.Id); // Id já preenchido

a.Phone = '11 4000-0000';
update a;`},
{y:"fill",q:"Grave o novo contato:",c:`Contact c = new Contact(LastName = 'Silva');
___ c;`,o:["insert","save","create","commit"],a:["insert"],w:"insert cria o registro e preenche o Id."},
{y:"learn",h:"Métodos Database",p:"Com <code>allOrNone = false</code>, os registros válidos são salvos mesmo que outros falhem.",c:`Database.SaveResult[] res = Database.insert(lista, false);
for (Database.SaveResult sr : res) {
    if (!sr.isSuccess()) {
        System.debug(sr.getErrors());
    }
}`},
{y:"mc",q:"Com insert lista; e um registro inválido, o que acontece?",o:["Só o inválido falha","A operação inteira falha com DmlException","Nada é validado","O inválido é ignorado em silêncio"],a:1,w:"A instrução DML é tudo ou nada. Use Database.insert(lista, false) para sucesso parcial."}]},
{t:"Limites e bulkificação",s:[
{y:"learn",h:"Governor limits",p:"A Salesforce divide servidores entre muitas empresas, por isso impõe limites por transação. Numa transação síncrona: <b>100</b> consultas SOQL, <b>150</b> instruções DML e <b>50.000</b> linhas consultadas.",c:`// Regra de ouro:
// nada de SOQL ou DML dentro de laço!`},
{y:"mc",q:"Quantas consultas SOQL cabem numa transação síncrona?",o:["20","100","150","1000"],a:1,w:"São 100 síncronas (200 em contexto assíncrono)."},
{y:"learn",h:"Código bulkificado",p:"Junte os Ids primeiro e faça uma só consulta.",c:`// Ruim: 1 consulta por contato
for (Contact c : contatos) {
    Account a = [SELECT Name FROM Account WHERE Id = :c.AccountId];
}

// Bom: 1 consulta no total
Set<Id> ids = new Set<Id>();
for (Contact c : contatos) {
    ids.add(c.AccountId);
}
Map<Id, Account> contas = new Map<Id, Account>(
    [SELECT Name FROM Account WHERE Id IN :ids]
);`},
{y:"mc",q:"Qual o problema de colocar update conta; dentro de um for com 200 contas?",o:["Nenhum","Passa do limite de 150 instruções DML","O update fica mais rápido","Só a última conta é salva"],a:1,w:"Cada volta executa uma instrução DML: 200 passa do limite de 150."},
{y:"order",q:"Monte um update bulkificado:",l:[`List<Account> paraAtualizar = new List<Account>();`,`for (Account a : contas) {`,`    a.Rating = 'Hot';`,`    paraAtualizar.add(a);`,`}`,`update paraAtualizar;`],w:"Altere no laço e faça um único update depois."}]}]},
{t:"Triggers",d:"Automação no banco",L:[
{t:"Primeiro trigger",s:[
{y:"learn",h:"Anatomia de um trigger",p:"Um trigger roda antes (<code>before</code>) ou depois (<code>after</code>) de eventos como insert e update. <code>Trigger.new</code> traz os registros.",c:`trigger ContaTrigger on Account (before insert, before update) {
    for (Account a : Trigger.new) {
        if (a.Industry == null) {
            a.Industry = 'Other';
        }
    }
}`},
{y:"mc",q:"Num trigger before insert, você precisa de update para salvar o que mudou em Trigger.new?",o:["Sim, sempre","Não, mudanças em before são salvas automaticamente","Só se for mais de um registro","Só em produção"],a:1,w:"Em before, os registros ainda vão ser gravados, então basta alterar os campos."},
{y:"fill",q:"Você precisa do Id já gerado. Escolha o momento certo:",c:`trigger OppTrigger on Opportunity (___ insert) {
}`,o:["before","after","during","on"],a:["after"],w:"Em before insert o Id ainda não existe; em after, sim."},
{y:"learn",h:"Variáveis de contexto",p:"<code>Trigger.new</code>, <code>Trigger.old</code>, <code>Trigger.newMap</code>, <code>Trigger.oldMap</code>, <code>Trigger.isInsert</code>, <code>Trigger.isUpdate</code>, <code>Trigger.isBefore</code>, <code>Trigger.isAfter</code>.",c:`if (Trigger.isAfter && Trigger.isUpdate) {
    // lógica pós-atualização
}`},
{y:"mc",q:"Qual variável traz os valores anteriores numa atualização?",o:["Trigger.new","Trigger.old","Trigger.prev","Trigger.last"],a:1,w:"Trigger.old (e Trigger.oldMap) trazem a versão de antes da alteração."}]},
{t:"Boas práticas",s:[
{y:"learn",h:"Um trigger, uma classe handler",p:"Mantenha um trigger por objeto e coloque a lógica em uma classe. Fica mais fácil testar e reutilizar.",c:`trigger ContaTrigger on Account (before insert, after update) {
    if (Trigger.isBefore && Trigger.isInsert) {
        ContaHandler.preencherPadroes(Trigger.new);
    }
}`},
{y:"mc",q:"Por que usar uma classe handler?",o:["É obrigatório para compilar","Organiza, facilita testes e reutilização","Aumenta os governor limits","Faz o trigger rodar mais vezes"],a:1,w:"É uma boa prática de organização; o Apex não exige."},
{y:"learn",h:"Detectando mudanças",p:"Compare o valor novo com o antigo usando <code>Trigger.oldMap</code>.",c:`for (Account a : Trigger.new) {
    Account antiga = Trigger.oldMap.get(a.Id);
    if (a.Rating != antiga.Rating) {
        System.debug('Rating mudou!');
    }
}`},
{y:"fill",q:"Busque a versão anterior do registro:",c:`Account antiga = Trigger.___.get(a.Id);`,o:["oldMap","newList","old","map"],a:["oldMap"],w:"Trigger.oldMap é um Map<Id, sObject>; Trigger.old é uma List e não tem get por Id."},
{y:"mc",q:"Trigger.oldMap tem valor num before insert?",o:["Sim","Não, é null"],a:1,w:"Num insert não existe versão anterior, então old e oldMap são null."}]}]},
{t:"Testes",d:"Garanta que funciona",L:[
{t:"Classes de teste",s:[
{y:"learn",h:"@isTest",p:"Para implantar em produção, pelo menos <b>75%</b> do seu Apex precisa estar coberto por testes.",c:`@isTest
private class CalculadoraTest {
    @isTest
    static void somaDoisNumeros() {
        Calculadora c = new Calculadora();
        System.assertEquals(5, c.somar(2, 3));
    }
}`},
{y:"mc",q:"Qual a cobertura mínima para implantar em produção?",o:["50%","75%","90%","100%"],a:1,w:"75% da organização, e todo trigger precisa ter alguma cobertura."},
{y:"fill",q:"Marque a classe como teste:",c:`___
private class ContaServiceTest {
}`,o:["@isTest","@test","@future","@TestClass"],a:["@isTest"],w:"A anotação é @isTest."},
{y:"learn",h:"startTest e stopTest",p:"Os testes não enxergam os dados da org por padrão: crie os seus. Entre <code>Test.startTest()</code> e <code>Test.stopTest()</code> os limites recomeçam, e o código assíncrono roda no <code>stopTest</code>.",c:`Account a = new Account(Name = 'Teste');
insert a;

Test.startTest();
System.enqueueJob(new AtualizarJob());
Test.stopTest(); // o job roda aqui`},
{y:"mc",q:"Quando um Queueable enfileirado entre startTest e stopTest é executado?",o:["Nunca, em testes","Ao chamar Test.stopTest()","Depois que o teste termina","Na hora do enqueueJob"],a:1,w:"Test.stopTest() força a execução do código assíncrono pendente."}]},
{t:"Asserts e exceções",s:[
{y:"learn",h:"Verificações",p:"Os asserts comparam o esperado com o real. A classe <code>Assert</code>, mais nova, tem nomes mais claros.",c:`System.assertEquals(esperado, real, 'mensagem');
System.assert(lista.isEmpty());

Assert.areEqual(5, total);
Assert.isTrue(conta.Id != null);`},
{y:"mc",q:"Qual é a ordem dos argumentos em System.assertEquals?",o:["(real, esperado)","(esperado, real)","(mensagem, valor)","Tanto faz, não existe ordem"],a:1,w:"Primeiro o esperado, depois o real. A ordem certa deixa a mensagem de erro clara."},
{y:"order",q:"Monte um teste que espera uma exceção:",l:[`try {`,`    insert new Account();`,`    Assert.fail('Deveria ter falhado');`,`} catch (DmlException e) {`,`    Assert.isTrue(e.getMessage().contains('REQUIRED_FIELD_MISSING'));`,`}`],w:"Account sem Name falha. Assert.fail garante que o teste quebra se o erro não acontecer."},
{y:"mc",q:"Por padrão, um teste enxerga os registros que já existem na org?",o:["Sim","Não, só com SeeAllData=true"],a:1,w:"Os testes são isolados. Crie os dados no próprio teste ou num @testSetup."}]}]},
{t:"Apex assíncrono",d:"Trabalho em segundo plano",L:[
{t:"@future e Queueable",s:[
{y:"learn",h:"@future",p:"Roda depois, em outra transação. O método precisa ser <code>static void</code> e receber só tipos primitivos ou coleções deles.",c:`public class Integracao {
    @future(callout=true)
    public static void enviar(Set<Id> ids) {
        // chamada HTTP externa
    }
}`},
{y:"mc",q:"Dá para passar uma List<Account> para um método @future?",o:["Sim","Não, só primitivos ou coleções de primitivos"],a:1,w:"Passe os Ids e consulte os registros dentro do método."},
{y:"learn",h:"Queueable",p:"É mais flexível que @future: aceita objetos, devolve o Id do job e permite encadear jobs.",c:`public class AtualizarJob implements Queueable {
    public void execute(QueueableContext ctx) {
        // trabalho pesado
    }
}

Id jobId = System.enqueueJob(new AtualizarJob());`},
{y:"fill",q:"Coloque o job na fila:",c:`System.___(new AtualizarJob());`,o:["enqueueJob","schedule","executeBatch","runLater"],a:["enqueueJob"],w:"System.enqueueJob envia um Queueable para a fila."}]},
{t:"Batch e agendamento",s:[
{y:"learn",h:"Batch Apex",p:"Processa grandes volumes em lotes. São três métodos: <code>start</code>, <code>execute</code> e <code>finish</code>.",c:`public class LimparLeads implements Database.Batchable<sObject> {
    public Database.QueryLocator start(Database.BatchableContext bc) {
        return Database.getQueryLocator('SELECT Id FROM Lead WHERE IsConverted = false');
    }
    public void execute(Database.BatchableContext bc, List<Lead> escopo) {
        delete escopo;
    }
    public void finish(Database.BatchableContext bc) {}
}

Database.executeBatch(new LimparLeads(), 200);`},
{y:"mc",q:"Qual é o tamanho padrão de cada lote?",o:["50","200","2000","10000"],a:1,w:"O padrão é 200 e o máximo, 2000 registros por execute."},
{y:"learn",h:"Schedulable",p:"Agenda a execução com uma expressão cron: segundos, minutos, horas, dia, mês, dia da semana.",c:`public class LimpezaAgendada implements Schedulable {
    public void execute(SchedulableContext sc) {
        Database.executeBatch(new LimparLeads());
    }
}

// todo dia às 2h
System.schedule('Limpeza diária', '0 0 2 * * ?', new LimpezaAgendada());`},
{y:"mc",q:"Qual interface serve para processar milhões de registros em lotes?",o:["Queueable","Schedulable","Database.Batchable","@future"],a:2,w:"Batch Apex foi feito para grandes volumes; com QueryLocator chega a 50 milhões de registros."}]}]}
]});
