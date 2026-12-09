// Exercícios de fixação: acrescentados ao fim de cada lição.
// Tipos: mc (escolha), fill (complete), bug (encontre o erro), type (digite), write (escreva a linha), order (organize).
// Em "write", a resposta é comparada sem espaços e sem diferenciar maiúsculas (rx = formas aceitas).
(function () {
const M=(q,o,a,w,c)=>Object.assign({y:"mc",q,o,a,w},c?{c}:{});
const F=(q,c,o,a,w)=>({y:"fill",q,c,o,a,w});
const B=(q,l,a,w)=>({y:"bug",q,l,a,w});
const T=(q,c,a,w)=>({y:"type",q,c,a,w});
const W=(q,rx,sol,w,c)=>Object.assign({y:"write",q,rx,sol,w},c?{c}:{});
const O=(q,l,w)=>({y:"order",q,l,w});
const FIX={
"logica:0-0":[
M("Por que a ordem das instruções importa?",["O computador executa na ordem escrita, sem adivinhar","Não importa, ele reorganiza sozinho","Só importa em jogos","Porque o computador é lento"],0,"O computador segue a sequência exatamente como está escrita."),
O("Ordene o algoritmo para fazer um sanduíche:",["Pegar duas fatias de pão","Passar manteiga numa fatia","Colocar o queijo","Fechar com a outra fatia"],"Cada passo depende do anterior, assim como no código."),
M("Como se chama um erro num programa?",["Bug","Byte","Loop","Log"],0,"Bug é o nome dado a um erro no programa.")],
"logica:0-1":[
B("Qual linha está errada?",["System.debug('Bom dia');","System.debug('Boa tarde')","System.debug('Boa noite');"],1,"Faltou o ponto e vírgula no fim da linha 2."),
W("Escreva a instrução que mostra o texto Oi no log:",[/^system\.debug\('oi'\);$/],"System.debug('Oi');","Use System.debug, o texto entre aspas simples e o ; no fim."),
M("Qual destes é um comentário?",["// lembrar de testar","System.debug('teste');","'comentário'","debug();"],0,"Tudo depois de // é comentário.")],
"logica:1-0":[
M("O que aparece no log?",["5","8","3","Erro"],1,"pontos começa em 5 e recebe 5 + 3 = 8.",`Integer pontos = 5;
pontos = pontos + 3;
System.debug(pontos);`),
W("Crie uma variável Integer chamada vidas com o valor 3:",[/^integervidas=3;$/],"Integer vidas = 3;","Tipo, nome, = valor e ponto e vírgula."),
T("Faça o teste de mesa e digite o valor final de a:",`Integer a = 10;
a = a - 4;
a = a * 2;
// a vale ___`,["12"],"10 - 4 = 6, depois 6 × 2 = 12.")],
"logica:1-1":[
M("Qual tipo guarda o preço 49.90?",["Integer","Decimal","Boolean","String"],1,"Números com casas decimais usam Decimal."),
B("Qual linha tem erro de tipo?",["Integer idade = 30;","Boolean ativo = true;","Integer altura = 1.75;"],2,"1.75 tem casas decimais e não cabe num Integer. Use Decimal."),
W("Crie uma String chamada cidade com o valor Recife:",[/^stringcidade='recife';$/],"String cidade = 'Recife';","Textos ficam entre aspas simples.")],
"logica:2-0":[
M("Qual o resultado de 10 >= 10?",["true","false"],0,">= é 'maior ou igual'. 10 é igual a 10, então true."),
M("Qual o resultado de (5 > 3) && (2 > 4)?",["true","false"],1,"A primeira parte é true, mas a segunda é false. Com &&, o resultado é false."),
T("Complete a comparação 'é diferente de':",`Boolean mudou = antes ___ depois;`,["!="],"!= significa diferente.")],
"logica:2-1":[
M("O que aparece no log?",["Par","Ímpar"],0,"Math.mod(n, 2) dá o resto da divisão por 2. Para 10, o resto é 0, então a condição é verdadeira.",`Integer n = 10;
if (Math.mod(n, 2) == 0) {
    System.debug('Par');
} else {
    System.debug('Ímpar');
}`),
W("Escreva a primeira linha do if que testa se idade é maior ou igual a 18 (com a chave):",[/^if\(idade>=18\)\{$/],"if (idade >= 18) {","A condição vai entre parênteses, e a chave abre o bloco."),
O("Monte o código que mostra 'Frio' se temp for menor que 15, senão 'Ok':",["Integer temp = 10;","if (temp < 15) {","    System.debug('Frio');","} else {","    System.debug('Ok');","}"],"if, o bloco verdadeiro, o else e o bloco falso.")],
"logica:3-0":[
M("Quantas vezes o laço roda?",["2","3","4","Infinitas"],1,"i vale 2, 4 e 6. Quando vira 8, o laço para.",`for (Integer i = 2; i <= 6; i += 2) {
    System.debug(i);
}`),
W("Escreva a primeira linha de um for que conta de 1 a 10 usando i (com a chave):",[/^for\(integeri=1;i<=10;i\+\+\)\{$/,/^for\(integeri=1;i<11;i\+\+\)\{$/],"for (Integer i = 1; i <= 10; i++) {","Começa em 1, continua enquanto i <= 10 e soma 1 a cada volta."),
B("Este laço nunca termina. Qual linha é o problema?",["Integer i = 0;","while (i < 5) {","    System.debug(i);","    i = i - 1;","}"],3,"i diminui a cada volta e nunca chega a 5. O certo seria i = i + 1.")],
"logica:3-1":[
M("O que aparece no log?",["3","4","2","Erro"],0,"A lista tem 3 itens.",`List<String> cores = new List<String>{'azul', 'verde', 'rosa'};
System.debug(cores.size());`),
T("Digite o índice do item 'uva' na lista {'maçã', 'banana', 'uva'}:",`System.debug(frutas[___]); // uva`,["2"],"A contagem começa em 0: maçã 0, banana 1, uva 2."),
W("Escreva a primeira linha do for que percorre cada String nome da lista nomes (com a chave):",[/^for\(stringnome:nomes\)\{$/],"for (String nome : nomes) {","Formato: for (Tipo variavel : lista) {")],
"logica:4-0":[
M("O que aparece no log?",["7","12","5","Erro"],1,"soma(5, 7) devolve 12.",`public static Integer soma(Integer a, Integer b) {
    return a + b;
}
System.debug(soma(5, 7));`),
F("Complete o tipo de retorno: o método devolve um texto.",`public static ___ saudacao(String nome) {
    return 'Olá, ' + nome;
}`,["String","Integer","void","Boolean"],["String"],"O método devolve um texto, então o retorno é String."),
W("Escreva a linha que devolve n vezes 3:",[/^returnn\*3;$/,/^return3\*n;$/],"return n * 3;","Use return, a conta e o ponto e vírgula.")],
"logica:4-1":[
M("Qual destes é um erro de execução?",["Somar um número com uma variável vazia (null)","Esquecer o ponto e vírgula","Escrever Integr em vez de Integer","Esquecer de fechar uma chave"],0,"Os outros impedem o código de compilar. Usar null só falha quando o código roda."),
B("Qual linha impede o código de compilar?",["Integer a = 1;","Integr b = 2;","System.debug(a + b);"],1,"Integr está escrito errado: o tipo é Integer."),
M("Para que serve colocar System.debug no meio do código ao procurar um erro?",["Para ver os valores das variáveis naquele ponto","Para corrigir o erro sozinho","Para apagar o erro","Para deixar o código mais rápido"],0,"System.debug mostra o que está acontecendo, como pistas para um detetive.")],

"plataforma:0-0":[
M("Qual é o nome de API correto de um campo personalizado chamado 'Area'?",["Area__c","Area","Area__r","Area_c"],0,"Campos personalizados terminam em __c."),
M("Qual tipo de campo guarda verdadeiro ou falso?",["Checkbox","Picklist","Text","Number"],0,"Checkbox é a caixinha de marcar: verdadeiro ou falso."),
W("Escreva a consulta que busca Id e Name do objeto personalizado Curso__c:",[/^selectid,namefromcurso__c$/,/^selectname,idfromcurso__c$/],"SELECT Id, Name FROM Curso__c","SELECT, os campos separados por vírgula, FROM e o objeto.")],
"plataforma:0-1":[
M("O que acontece com os filhos de um Master-Detail quando o pai é excluído?",["São excluídos junto","Ficam sem pai","Viram Lookup","Nada"],0,"Master-Detail exclui em cascata."),
M("Um aluno faz vários cursos e um curso tem vários alunos. Como ligar Aluno__c e Curso__c?",["Com um objeto de junção, como Matricula__c","Com um campo de texto","Com uma picklist","Com um relatório"],0,"Muitos-para-muitos usa um objeto de junção com dois Master-Detail."),
T("Complete para trazer o nome do curso a partir da matrícula:",`SELECT Name, Curso___.Name FROM Matricula__c`,["__r"],"Para navegar até o pai, use __r.")],
"plataforma:1-0":[
M("Qual configuração define o acesso mínimo aos registros de um objeto para toda a empresa?",["OWD (Org-Wide Defaults)","Page Layout","Perfil","Validation Rule"],0,"O OWD é a base; o resto só amplia."),
M("Um gerente precisa ver os registros da equipe dele. Qual recurso faz isso?",["Hierarquia de papéis","Page Layout","Validation Rule","Screen Flow"],0,"A hierarquia de papéis dá acesso aos registros dos subordinados."),
M("Onde se dá permissão para um usuário editar o objeto Contrato?",["No Perfil ou num Permission Set","No OWD","Num relatório","No Page Layout"],0,"Permissões de objeto (criar, ler, editar e apagar) ficam no Perfil e nos Permission Sets.")],
"plataforma:1-1":[
W("Escreva a consulta de Name em Contact respeitando as permissões do usuário:",[/^selectnamefromcontactwithuser_mode$/],"SELECT Name FROM Contact WITH USER_MODE","Acrescente WITH USER_MODE depois do FROM."),
M("Qual instrução grava um registro respeitando as permissões do usuário?",["insert as user conta;","insert conta;","insert with sharing conta;","insert secure conta;"],0,"insert as user aplica as permissões do usuário."),
M("with sharing controla:",["O acesso aos registros (compartilhamento)","As permissões de campo","O layout da página","Os governor limits"],0,"with sharing trata dos registros que o usuário pode ver. Para permissões de campo, use o modo de usuário.")],
"plataforma:2-0":[
M("Qual tipo de Flow mostra telas para o usuário preencher?",["Screen Flow","Record-Triggered","Schedule-Triggered","Platform Event-Triggered"],0,"O Screen Flow tem telas interativas."),
M("Qual tipo de Flow roda todo dia às 6h?",["Schedule-Triggered","Screen Flow","Record-Triggered","Nenhum"],0,"O Schedule-Triggered roda num horário agendado."),
F("Complete a anotação que expõe o método ao Flow:",`@___
public static List<String> executar(List<String> entradas) {}`,["InvocableMethod","AuraEnabled","future","isTest"],["InvocableMethod"],"@InvocableMethod transforma o método numa ação do Flow.")],
"plataforma:2-1":[
M("Esta regra de validação bloqueia o salvamento quando:",["O telefone está vazio","O telefone está preenchido","Sempre","Nunca"],0,"ISBLANK retorna TRUE quando o campo está vazio, e TRUE bloqueia.",`ISBLANK(Telefone__c)`),
M("Qual função de fórmula exige que duas condições sejam verdadeiras?",["AND()","OR()","NOT()","IF()"],0,"AND exige que todas sejam verdadeiras."),
W("Escreva a fórmula que bloqueia quando Desconto__c for maior que 0.3:",[/^desconto__c>0\.3$/,/^0\.3<desconto__c$/],"Desconto__c > 0.3","A fórmula retorna TRUE (bloqueia) quando o desconto passa de 30%.")],
"plataforma:3-0":[
M("Qual sandbox copia os metadados e uma amostra dos dados?",["Partial Copy","Developer","Full","Scratch org"],0,"A Partial Copy leva uma amostra definida por um modelo."),
M("Qual org gratuita serve para estudar?",["Developer Edition","Produção","Full Sandbox","Enterprise"],0,"A Developer Edition é gratuita."),
M("Qual destes é um dado, e não um metadado?",["Um registro de conta chamado Acme","Um campo novo","Uma classe Apex","Um Flow"],0,"Registros são dados; configurações são metadados.")],

"apex:0-0":[
W("Escreva a linha que mostra Olá, mundo! no log:",[/^system\.debug\('olá,mundo!'\);$/],"System.debug('Olá, mundo!');","System.debug, o texto entre aspas simples e o ;."),
B("Qual linha tem erro?",["String nome = 'Ana';","Integer idade = '30';","Boolean ativo = false;"],1,"'30' entre aspas é texto. Para Integer, escreva 30 sem aspas."),
M("O Apex diferencia maiúsculas de minúsculas nos nomes das variáveis?",["Não: idade e IDADE são a mesma variável","Sim, sempre"],0,"O Apex não diferencia. Mesmo assim, use um padrão consistente.")],
"apex:0-1":[
M("O que aparece no log?",["2","2.5","3","Erro"],0,"Integer dividido por Integer descarta a parte decimal: 10 / 4 = 2.",`Integer a = 10;
Integer b = 4;
System.debug(a / b);`),
M("O que aparece no log?",["true","false"],0,"O == entre Strings ignora maiúsculas.",`System.debug('Salesforce' == 'SALESFORCE');`),
W("Declare um Decimal chamado total com o valor 99.90:",[/^decimaltotal=99\.90?;$/],"Decimal total = 99.90;","Decimal, o nome, = o valor com ponto e o ;.")],
"apex:1-0":[
M("O que aparece no log?",["B","A","C","Nada"],0,"75 não é >= 90, mas é >= 70.",`Integer pontos = 75;
if (pontos >= 90) {
    System.debug('A');
} else if (pontos >= 70) {
    System.debug('B');
} else {
    System.debug('C');
}`),
F("Complete o switch:",`switch ___ status {
    when 'Novo' { System.debug('novo'); }
    when ___ { System.debug('outro'); }
}`,["on","else","default","case"],["on","else"],"A sintaxe é switch on valor, e when else cobre o resto."),
W("Escreva a primeira linha do if que testa se status é igual a 'Fechado' (com a chave):",[/^if\(status=='fechado'\)\{$/],"if (status == 'Fechado') {","Compare com == e coloque o texto entre aspas simples.")],
"apex:1-1":[
M("O que aparece no log?",["10","15","5","0"],1,"5 + 4 + 3 + 2 + 1 = 15.",`Integer total = 0;
for (Integer i = 5; i > 0; i--) {
    total += i;
}
System.debug(total);`),
W("Escreva a primeira linha do for que percorre cada Account a da lista contas (com a chave):",[/^for\(accounta:contas\)\{$/],"for (Account a : contas) {","for (Tipo variavel : lista) {"),
O("Monte um while que mostra 1, 2 e 3:",["Integer i = 1;","while (i <= 3) {","    System.debug(i);","    i++;","}"],"Inicialize, teste a condição, faça o trabalho e avance o contador.")],
"apex:2-0":[
M("O que aparece no log? (o log mostra listas entre parênteses)",["(a, b, c)","(a, c)","(b, c)","Erro"],1,"remove(1) tira o item da posição 1, que é 'b'.",`List<String> l = new List<String>{'a', 'b', 'c'};
l.remove(1);
System.debug(l);`),
W("Escreva a linha que cria uma lista de Integer vazia chamada numeros:",[/^list<integer>numeros=newlist<integer>\(\);$/,/^list<integer>numeros=newlist<integer>\{\};$/,/^integer\[\]numeros=newinteger\[\]\{\};$/],"List<Integer> numeros = new List<Integer>();","List<Tipo> nome = new List<Tipo>();"),
T("Digite o método que diz se a lista está sem itens:",`if (contas.___()) {
    System.debug('Nenhuma conta');
}`,["isEmpty"],"isEmpty() devolve true quando a lista está vazia.")],
"apex:2-1":[
M("O que aparece no log?",["3","4","5","2"],0,"O Set ignora os repetidos: sobram a, b e c.",`Set<String> s = new Set<String>{'a', 'b'};
s.add('a');
s.add('c');
System.debug(s.size());`),
M("O que aparece no log?",["null","0","Erro","''"],0,"get de uma chave que não existe devolve null.",`Map<String, Integer> m = new Map<String, Integer>();
System.debug(m.get('x'));`),
W("Escreva a linha que guarda no mapa precos a chave 'caneta' com o valor 2.5:",[/^precos\.put\('caneta',2\.50?\);$/],"precos.put('caneta', 2.5);","put(chave, valor).")],
"apex:3-0":[
F("Complete para criar o objeto:",`Carro c = ___ Carro();`,["new","create","make","this"],["new"],"new cria um objeto a partir da classe."),
M("Como chamar o método de instância acelerar do objeto c?",["c.acelerar();","Carro.acelerar();","acelerar(c);","new acelerar();"],0,"Métodos de instância são chamados pelo objeto: objeto.metodo()."),
W("Escreva a assinatura de um método public static chamado dobrar que recebe Integer n e devolve Integer (com a chave):",[/^publicstaticintegerdobrar\(integern\)\{$/],"public static Integer dobrar(Integer n) {","Modificadores, tipo de retorno, nome, parâmetros e a chave.")],
"apex:3-1":[
M("Qual é o nome do construtor da classe Produto?",["Produto","construtor","init","new"],0,"O construtor tem exatamente o nome da classe."),
M("Uma classe exposta como serviço REST para outros sistemas precisa ser:",["global","private","protected","static"],0,"global deixa a classe visível fora do namespace, o que @RestResource exige."),
W("Escreva a linha do construtor que guarda o parâmetro nome no campo nome:",[/^this\.nome=nome;$/],"this.nome = nome;","this.campo = parametro;")],
"apex:4-0":[
W("Escreva a consulta que busca Name e Email de Contact:",[/^selectname,emailfromcontact$/,/^selectemail,namefromcontact$/],"SELECT Name, Email FROM Contact","SELECT campos FROM objeto."),
M("Como trazer só as 5 oportunidades de maior valor?",["ORDER BY Amount DESC LIMIT 5","LIMIT 5 ORDER BY Amount","TOP 5 Amount","ORDER BY Amount ASC LIMIT 5"],0,"Ordene do maior para o menor e limite a 5. O LIMIT vem depois do ORDER BY."),
F("Complete o filtro com a variável cidade:",`[SELECT Name FROM Account WHERE BillingCity = ___cidade]`,[":","@","$","&"],[":"],"Variáveis do Apex entram no SOQL com dois pontos.")],
"apex:4-1":[
M("Qual consulta traz cada conta com seus contatos?",["SELECT Name, (SELECT LastName FROM Contacts) FROM Account","SELECT Name, Contacts.LastName FROM Account","SELECT Name FROM Account, Contact","SELECT Account.Contacts FROM Account"],0,"Do pai para os filhos, use uma subconsulta com o nome do relacionamento."),
W("Escreva a consulta que busca LastName de Contact e o Name da conta dele:",[/^selectlastname,account\.namefromcontact$/,/^selectaccount\.name,lastnamefromcontact$/],"SELECT LastName, Account.Name FROM Contact","Do filho para o pai, use ponto: Account.Name."),
M("Como evitar erro quando a consulta pode não encontrar nada?",["Guardar o resultado numa List e verificar se está vazia","Usar LIMIT 0","Usar try sem catch","Não há como"],0,"Uma List vazia não lança erro. Depois, confira com isEmpty().")],
"apex:5-0":[
M("Qual comando cria ou atualiza usando um campo External Id?",["upsert","insert","merge","undelete"],0,"upsert decide sozinho entre inserir e atualizar."),
W("Escreva a linha que apaga do banco a lista antigos:",[/^deleteantigos;$/],"delete antigos;","delete seguido da variável."),
O("Monte o código que cria um contato e mostra o Id:",["Contact c = new Contact(LastName = 'Souza');","insert c;","System.debug(c.Id);"],"Primeiro monta, depois insere: o Id só existe depois do insert.")],
"apex:5-1":[
M("Quantas linhas uma transação pode afetar com DML?",["10.000","150","50.000","1.000"],0,"150 é o limite de instruções; 10.000 é o de linhas."),
B("Qual linha deixa o código não bulkificado?",["List<Contact> mudar = new List<Contact>();","for (Contact c : contatos) {","    c.Email = c.Email.toLowerCase();","    update c;","}"],3,"O update dentro do laço gera uma instrução DML por contato. Junte numa lista e faça o update fora."),
W("Escreva a consulta que busca Id e Name das contas cujos Ids estão no Set ids:",[/^selectid,namefromaccountwhereidin:ids$/,/^selectname,idfromaccountwhereidin:ids$/],"SELECT Id, Name FROM Account WHERE Id IN :ids","Use IN com a variável de bind.")],
"apex:6-0":[
W("Escreva a primeira linha de um trigger chamado CasoTrigger no objeto Case, antes de inserir (com a chave):",[/^triggercasotriggeroncase\(beforeinsert\)\{$/],"trigger CasoTrigger on Case (before insert) {","trigger Nome on Objeto (eventos) {"),
M("Em qual contexto você pode alterar campos de Trigger.new sem DML?",["before","after","Nos dois","Em nenhum"],0,"Só em before, porque os registros ainda vão ser salvos."),
F("Complete o laço do trigger:",`for (Account a : Trigger.___) {
    a.Rating = 'Warm';
}`,["new","old","list","records"],["new"],"Trigger.new traz os registros sendo salvos.")],
"apex:6-1":[
M("Quantos triggers por objeto são recomendados?",["Um","Um por evento","Quantos quiser","Nenhum"],0,"Um trigger por objeto, com a lógica em classes handler."),
W("Escreva a condição que testa se é antes e é inserção (só o que vai dentro do if):",[/^trigger\.isbefore&&trigger\.isinsert$/,/^trigger\.isinsert&&trigger\.isbefore$/],"Trigger.isBefore && Trigger.isInsert","Junte as duas variáveis de contexto com &&."),
M("Num after update, como saber o valor anterior de Status__c do registro c?",["Trigger.oldMap.get(c.Id).Status__c","c.Status__c","Trigger.new.get(c.Id)","c.oldStatus__c"],0,"O oldMap guarda a versão anterior de cada registro, pelo Id.")],
"apex:7-0":[
W("Escreva a linha que confere se resultado é igual a 10 (esperado primeiro):",[/^system\.assertequals\(10,resultado\);$/,/^assert\.areequal\(10,resultado\);$/],"System.assertEquals(10, resultado);","System.assertEquals(esperado, real);"),
M("Por que os testes precisam criar os próprios dados?",["Por padrão eles não enxergam os dados da org","Porque fica mais bonito","Porque a org não tem dados","Porque os testes apagam dados reais"],0,"Testes são isolados: crie os registros no teste ou num @testSetup."),
O("Monte a estrutura básica de um teste:",["@isTest","private class SomaTest {","    @isTest","    static void soma() {","        System.assertEquals(4, 2 + 2);","    }","}"],"Anotação da classe, classe, anotação do método, método com assert e as chaves.")],
"apex:7-1":[
M("O que Assert.isTrue(lista.isEmpty()) verifica?",["Que a lista está vazia","Que a lista tem itens","Que a lista é null","Nada"],0,"isTrue passa quando a expressão é verdadeira."),
W("Escreva a linha que faz o teste falhar de propósito com a mensagem 'Não deveria chegar aqui':",[/^assert\.fail\('nãodeveriachegaraqui'\);$/,/^system\.assert\(false,'nãodeveriachegaraqui'\);$/],"Assert.fail('Não deveria chegar aqui');","Assert.fail(mensagem) faz o teste falhar na hora."),
M("Para testar um código rodando como um usuário específico, use:",["System.runAs(usuario)","Test.asUser()","with sharing","Assert.user()"],0,"System.runAs executa o bloco com as permissões do usuário informado.")],
"apex:8-0":[
B("Qual linha impede este método @future de compilar?",["@future","public static void processar(List<Account> contas) {","    // ...","}"],1,"@future só aceita primitivos ou coleções de primitivos. Use List<Id>."),
W("Escreva a linha que enfileira o job new LimparJob():",[/^system\.enqueuejob\(newlimparjob\(\)\);$/,/^idjobid=system\.enqueuejob\(newlimparjob\(\)\);$/],"System.enqueueJob(new LimparJob());","System.enqueueJob(objeto)."),
F("Complete a declaração do Queueable:",`public class MeuJob implements ___ {
    public void execute(QueueableContext ctx) {}
}`,["Queueable","Schedulable","Batchable","Runnable"],["Queueable"],"Jobs da fila implementam Queueable.")],
"apex:8-1":[
M("Quais são os três métodos de um Batch?",["start, execute e finish","init, run e end","begin, process e close","open, loop e done"],0,"start define os registros, execute processa cada lote e finish roda no fim."),
W("Escreva a linha que roda o batch new AjustarPrecos() em lotes de 100:",[/^database\.executebatch\(newajustarprecos\(\),100\);$/,/^idjobid=database\.executebatch\(newajustarprecos\(\),100\);$/],"Database.executeBatch(new AjustarPrecos(), 100);","Database.executeBatch(objeto, tamanho)."),
M("A expressão cron '0 30 8 * * ?' roda:",["Todo dia às 8h30","Todo dia às 0h30","A cada 30 minutos","Às 8h de domingo"],0,"Segundos 0, minutos 30, hora 8, todos os dias.")],
"apex:9-0":[
O("Monte o tratamento de erro:",["try {","    insert conta;","} catch (DmlException e) {","    System.debug(e.getMessage());","}"],"try, a operação, o catch com o tipo de exceção e o tratamento."),
W("Escreva a linha que lança uma nova SaldoException com a mensagem 'Saldo baixo':",[/^thrownewsaldoexception\('saldobaixo'\);$/],"throw new SaldoException('Saldo baixo');","throw new Tipo(mensagem);"),
M("Quando o bloco finally roda?",["Sempre, com ou sem erro","Só quando há erro","Só quando não há erro","Nunca"],0,"O finally sempre executa.")],
"apex:9-1":[
M("O que aparece no log?",["3","2","1","0"],0,"split(',') separa o texto em 3 partes.",`String s = 'a,b,c';
System.debug(s.split(',').size());`),
M("O que aparece no log?",["APEX","apex","Apex","Erro"],0,"toUpperCase deixa tudo maiúsculo.",`System.debug('apex'.toUpperCase());`),
W("Escreva a expressão que é verdadeira quando nome está vazio ou nulo:",[/^string\.isblank\(nome\)$/],"String.isBlank(nome)","String.isBlank trata null, texto vazio e espaços.")],

"js:0-0":[
M("O que aparece no console?",["15","510","Erro","5"],1,"'5' é texto, então o + concatena: '510'.",`console.log('5' + 10);`),
W("Escreva uma arrow function chamada quadrado que recebe n e devolve n * n:",[/^constquadrado=\(?n\)?=>n\*n;?$/,/^constquadrado=\(?n\)?=>\{returnn\*n;?\};?$/],"const quadrado = n => n * n;","const nome = parametro => expressão;"),
B("Qual linha dá erro?",["const total = 10;","let bonus = 5;","total = total + bonus;"],2,"total é const e não pode ser reatribuída. Use let.")],
"js:0-1":[
M("O que aparece no console?",["true","false"],1,"=== compara o tipo também: número e texto são diferentes.",`console.log(1 === '1');`),
M("O que aparece no console?",["0","padrão","null","undefined"],0,"?? só troca null ou undefined. O 0 continua.",`const x = 0;
console.log(x ?? 'padrão');`),
W("Escreva a condição que testa se nome é exatamente igual a 'Ana':",[/^nome==='ana'$/,/^nome==="ana"$/],"nome === 'Ana'","Use === para comparar valor e tipo.")],
"js:1-0":[
M("O que aparece no console?",["[2, 4, 6]","[1, 2, 3]","6","12"],3,"reduce soma tudo: 2 + 4 + 6 = 12.",`console.log([2, 4, 6].reduce((s, n) => s + n, 0));`),
W("Escreva a linha que cria nomes com o Name de cada conta da lista contas, usando map:",[/^constnomes=contas\.map\(\(?(\w+)\)?=>\1\.name\);?$/],"const nomes = contas.map(c => c.Name);","map recebe uma função que transforma cada item."),
F("Complete para achar a primeira conta ativa:",`const primeira = contas.___(c => c.ativa);`,["find","filter","map","some"],["find"],"find devolve o primeiro item que combina.")],
"js:1-1":[
M("O que aparece no console?",["Ana 30","Ana undefined","undefined 30","Erro"],0,"A desestruturação pega nome e idade do objeto.",`const p = { nome: 'Ana', idade: 30 };
const { nome, idade } = p;
console.log(nome, idade);`),
W("Escreva a linha que cria copia como um array novo com todos os itens de lista:",[/^constcopia=\[\.\.\.lista\];?$/],"const copia = [...lista];","O spread espalha os itens num array novo."),
M("O que aparece no console?",["{ a: 1, b: 3 }","{ a: 1, b: 2 }","{ b: 3 }","Erro"],0,"O spread copia, e depois o b é sobrescrito com 3.",`const o = { a: 1, b: 2 };
console.log({ ...o, b: 3 });`)],
"js:2-0":[
M("Em que ordem aparecem as mensagens?",["A, C, B","A, B, C","B, A, C","C, B, A"],0,"O setTimeout agenda o B para depois; o código continua e mostra o C antes.",`console.log('A');
setTimeout(() => console.log('B'), 0);
console.log('C');`),
W("Escreva a linha que espera a Promise buscarContas() e guarda o resultado em contas:",[/^constcontas=awaitbuscarcontas\(\);?$/,/^letcontas=awaitbuscarcontas\(\);?$/],"const contas = await buscarContas();","Use await antes da chamada, dentro de uma função async."),
O("Monte a função assíncrona com tratamento de erro:",["async function carregar() {","    try {","        const dados = await buscar();","    } catch (e) {","        console.error(e);","    }","}"],"async, try com await, catch e as chaves de fechamento.")],
"js:2-1":[
F("Complete a exportação padrão:",`___ default class Painel extends LightningElement {}`,["export","import","public","module"],["export"],"export default disponibiliza a classe para outros arquivos."),
W("Escreva a primeira linha de um getter chamado total (com a chave):",[/^gettotal\(\)\{$/],"get total() {","get nome() {"),
M("Como se chama o método especial que roda ao criar um objeto de uma classe JavaScript?",["constructor","init","new","create"],0,"O constructor roda no new. No LWC, chame super() primeiro.")],

"lwc:0-0":[
M("Qual o nome da pasta do componente usado como <c-lista-de-contas>?",["listaDeContas","lista-de-contas","ListaDeContas","c-lista-de-contas"],0,"A pasta usa camelCase; o HTML usa kebab-case com c-."),
M("Qual arquivo é opcional num componente LWC?",["O .css","O .html","O .js","O .js-meta.xml"],0,"O CSS é opcional; os outros fazem parte do componente."),
W("Escreva a linha de import da classe base do LWC:",[/^import\{lightningelement\}from'lwc';?$/,/^import\{lightningelement\}from"lwc";?$/],"import { LightningElement } from 'lwc';","import { Classe } from 'modulo';")],
"lwc:0-1":[
B("Qual linha está errada no template?",["<template>","  <p>{nome}</p>","  <p>{quantidade + 1}</p>","</template>"],2,"Templates não aceitam expressões. Crie um getter no JS."),
F("Complete a lista:",`<template for:each={contas} for:item="c">
    <p ___={c.Id}>{c.Name}</p>
</template>`,["key","id","index","ref"],["key"],"Cada item precisa de key."),
M("Qual diretiva mostra um bloco quando a condição anterior é falsa?",["lwc:else","lwc:not","lwc:if={!x}","else"],0,"lwc:else complementa o lwc:if.")],
"lwc:1-0":[
W("Escreva a linha que declara a propriedade pública titulo:",[/^@apititulo;?$/],"@api titulo;","@api nome;"),
W("Escreva a linha que dispara o evento 'salvar' sem detalhes:",[/^this\.dispatchevent\(newcustomevent\('salvar'\)\);?$/,/^this\.dispatchevent\(newcustomevent\("salvar"\)\);?$/],"this.dispatchEvent(new CustomEvent('salvar'));","this.dispatchEvent(new CustomEvent(nome));"),
M("No pai, como ler os dados enviados no evento?",["event.detail","event.data","event.value","this.detail"],0,"Os dados vão em detail.")],
"lwc:1-1":[
M("Qual hook roda quando o componente sai da página?",["disconnectedCallback","connectedCallback","renderedCallback","constructor"],0,"O disconnectedCallback é o lugar de limpar timers e assinaturas."),
W("Escreva a linha que adiciona novo ao fim de this.itens criando um array novo:",[/^this\.itens=\[\.\.\.this\.itens,novo\];?$/],"this.itens = [...this.itens, novo];","Reatribuir um array novo atualiza a tela."),
M("Por que evitar mudar campos reativos no renderedCallback?",["Pode criar renderizações em laço","Porque dá erro de compilação","Porque o componente some","Não há problema"],0,"Cada mudança causa nova renderização, que chama o hook de novo.")],
"lwc:2-0":[
W("Escreva o import do método buscar da classe Apex ContaController:",[/^importbuscarfrom'@salesforce\/apex\/contacontroller\.buscar';?$/,/^importbuscarfrom"@salesforce\/apex\/contacontroller\.buscar";?$/],"import buscar from '@salesforce/apex/ContaController.buscar';","import nome from '@salesforce/apex/Classe.metodo';"),
M("Onde chegam os dados de @wire(buscar) contas?",["contas.data","contas.result","contas.value","contas.records"],0,"O wire preenche data ou error."),
B("Qual linha impede o @wire de funcionar?",["public with sharing class ContaController {","    @AuraEnabled","    public static List<Account> buscar() {","        return [SELECT Name FROM Account];","    }","}"],1,"Para usar com @wire, o método precisa de @AuraEnabled(cacheable=true).")],
"lwc:2-1":[
M("Qual componente base mostra uma tabela de registros?",["lightning-datatable","lightning-table","lightning-grid","lightning-list"],0,"lightning-datatable exibe dados em tabela."),
W("Escreva o valor do variant de um toast vermelho de erro (só a palavra):",[/^'?error'?$/],"error","As variantes são info, success, warning e error."),
M("Qual import dá acesso ao getRecord?",["lightning/uiRecordApi","lightning/platformShowToastEvent","lightning/navigation","@salesforce/schema"],0,"getRecord vem de lightning/uiRecordApi.")],

"integracao:0-0":[
M("Qual verbo HTTP atualiza só uma parte de um recurso?",["PATCH","GET","POST","HEAD"],0,"PATCH atualiza parcialmente; PUT costuma substituir o recurso inteiro."),
M("O status 500 significa:",["Erro no servidor","Sucesso","Não autorizado","Não encontrado"],0,"A família 5xx indica falha do servidor."),
M("Qual formato de dados é o mais usado em APIs REST?",["JSON","CSV","PDF","DOCX"],0,"JSON é um texto leve com chaves e valores.")],
"integracao:0-1":[
W("Escreva a linha que define o método da requisição req como POST:",[/^req\.setmethod\('post'\);$/,/^req\.setmethod\("post"\);$/],"req.setMethod('POST');","req.setMethod(verbo);"),
W("Escreva a linha que envia req e guarda a resposta em res:",[/^httpresponseres=newhttp\(\)\.send\(req\);$/],"HttpResponse res = new Http().send(req);","new Http().send(requisicao) devolve a resposta."),
M("Onde guardar com segurança a URL e o login de um serviço externo?",["Numa Named Credential","Numa variável no código","Num campo de texto","No nome da classe"],0,"Nada de senha no código: use Named Credential.")],
"integracao:1-0":[
W("Escreva a anotação que expõe a classe no caminho /clientes/*:",[/^@restresource\(urlmapping='\/clientes\/\*'\)$/],"@RestResource(urlMapping='/clientes/*')","@RestResource(urlMapping='/caminho/*')"),
M("Como ler o corpo de uma requisição POST no Apex REST?",["RestContext.request.requestBody","RestContext.body","Request.get()","HttpRequest.body"],0,"RestContext.request dá acesso ao corpo, aos cabeçalhos e à URL."),
F("Complete para responder ao verbo DELETE:",`@Http___
global static void apagar() {}`,["Delete","Remove","Erase","Drop"],["Delete"],"A anotação é @HttpDelete.")],
"integracao:1-1":[
W("Escreva a linha que publica o evento ev:",[/^eventbus\.publish\(ev\);$/,/^database\.saveresultsr=eventbus\.publish\(ev\);$/],"EventBus.publish(ev);","EventBus.publish(evento);"),
M("Qual interface o mock de callout implementa?",["HttpCalloutMock","CalloutMock","HttpMock","Mockable"],0,"HttpCalloutMock tem o método respond."),
M("Quem pode assinar um Platform Event?",["Triggers, Flows, LWC e sistemas externos","Só triggers","Só sistemas externos","Ninguém"],0,"Vários tipos de assinante podem reagir ao mesmo evento.")],

"devops:0-0":[
W("Escreva o comando que traz as classes Apex da org para o projeto:",[/^sfprojectretrievestart--metadataapexclass$/,/^sfprojectretrievestart-mapexclass$/],"sf project retrieve start --metadata ApexClass","sf project retrieve start --metadata Tipo"),
M("Qual extensão do VS Code é feita para a Salesforce?",["Salesforce Extension Pack","Java Pack","Python","Docker"],0,"O Salesforce Extension Pack traz Apex, LWC, SOQL e a integração com a CLI."),
M("Qual comando mostra os logs em tempo real?",["sf apex tail log","sf log show","sf apex debug","sf org logs"],0,"sf apex tail log acompanha os logs enquanto você usa a org.")],
"devops:0-1":[
O("Monte a ordem para salvar e enviar uma mudança com Git:",["git add .","git commit -m \"Ajusta trigger\"","git push"],"Prepare, registre e envie."),
W("Escreva o comando que cria a branch feature/login e muda para ela:",[/^gitcheckout-bfeature\/login$/,/^gitswitch-cfeature\/login$/],"git checkout -b feature/login","git checkout -b nome-da-branch"),
M("Por que usar branches?",["Para trabalhar sem bagunçar o código principal","Para deixar o código mais rápido","Porque a Salesforce exige","Para apagar código"],0,"Cada funcionalidade fica isolada até ser revisada e integrada.")],

"agentforce:0-0":[
M("O que um agente usa para escolher a ação certa?",["As instruções, os tópicos e as descrições das ações","Um sorteio","A ordem alfabética","O nome do usuário"],0,"O motor de raciocínio lê as instruções e as descrições para decidir."),
M("Qual destes é um bom exemplo de tópico para um agente de loja?",["Status de pedidos","Classe Apex","Sandbox","Campo fórmula"],0,"Tópicos são assuntos de negócio que o agente atende."),
M("O mascaramento de dados sensíveis é função da:",["Einstein Trust Layer","Flow","Change Set","SOQL"],0,"A Trust Layer protege os dados enviados ao modelo.")],
"agentforce:0-1":[
W("Escreva a anotação de um método de ação com o label 'Criar caso':",[/^@invocablemethod\(label='criarcaso'\)$/,/^@invocablemethod\(label='criarcaso',description='[^']*'\)$/],"@InvocableMethod(label='Criar caso')","@InvocableMethod(label='Nome da ação')"),
M("Um método @InvocableMethod recebe e devolve:",["Listas","Um único valor","Nada","Mapas"],0,"Ações recebem listas para funcionar em lote."),
M("Qual descrição de ação ajuda mais o agente?",["Cria um caso de suporte com o assunto e a descrição informados pelo cliente","Ação 1","Faz coisas","Caso"],0,"Descrições claras dizem o que a ação faz e quando usar.")]
};
for (const k in FIX) {
  const [tk, ul] = k.split(":"), [u, l] = ul.split("-").map(Number);
  const L = TRACKS[tk] && TRACKS[tk].U[u] && TRACKS[tk].U[u].L[l];
  if (!L) { console.warn("fixacao: lição inválida", k); continue; }
  FIX[k].forEach(s => { s.fx = 1; L.s.push(s); });
}
})();
