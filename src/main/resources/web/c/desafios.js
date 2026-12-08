// Desafios de código: "encontre o erro" (bug) e "digite o código" (type)
addUnits("logica",[
{t:"Desafios de lógica",d:"Encontre erros e escreva código",L:[
{t:"Caçando erros",s:[
{y:"learn",h:"Dois novos tipos de exercício",p:"Agora você vai praticar como um programador de verdade. Em <b>Encontre o erro</b>, toque na linha que tem o problema. Em <b>Digite</b>, escreva o pedaço de código que falta.",b:"Achar erros é uma das tarefas mais comuns no dia a dia de quem programa. Ler o código devagar, linha por linha, é o segredo."},
{y:"bug",q:"Uma destas linhas tem um erro. Qual?",l:["Integer a = 5;","Integer b = 3","Integer soma = a + b;"],a:1,w:"Faltou o ponto e vírgula no fim da linha 2. Toda instrução do Apex termina com ;."},
{y:"bug",q:"Encontre a linha com erro:",l:["String nome = Ana;","System.debug(nome);"],a:0,w:"Textos precisam de aspas simples: 'Ana'. Sem aspas, o Apex acha que Ana é o nome de uma variável que não existe."},
{y:"type",q:"Guarde o valor 10 na variável pontos:",c:`Integer pontos ___ 10;`,a:["="],w:"Um único = guarda o valor na variável (atribuição)."},
{y:"type",q:"Complete para repetir enquanto i for menor que 5:",c:`for (Integer i = 0; i ___ 5; i++) {`,a:["<"],w:"O sinal < significa 'menor que'. O laço roda com i valendo 0, 1, 2, 3 e 4."},
{y:"type",q:"Faça o teste de mesa e digite o valor que aparece no log:",c:`Integer x = 2;
x = x * 3;
x = x + 1;
System.debug(x); // ___`,a:["7"],w:"2 × 3 = 6, depois 6 + 1 = 7."}]}]}
]);

addUnits("apex",[
{t:"Desafios de código",d:"Leia, corrija e escreva Apex",L:[
{t:"Encontre o erro",s:[
{y:"bug",q:"Qual linha tem erro?",l:["String cidade = \"Recife\";","System.debug(cidade);"],a:0,w:"No Apex, textos usam aspas simples: 'Recife'. Aspas duplas não são aceitas."},
{y:"bug",q:"Qual linha vai causar erro quando rodar?",l:["List<Integer> n = new List<Integer>{1, 2, 3};","System.debug(n[3]);"],a:1,w:"A lista tem os índices 0, 1 e 2. n[3] está fora dos limites e lança ListException."},
{y:"bug",q:"Qual linha é a errada?",l:["Integer nota = 8;","if (nota = 10) {","    System.debug('Nota máxima');","}"],a:1,w:"Para comparar, use ==. Um único = é atribuição, e o Apex não aceita isso numa condição."},
{y:"bug",q:"Este código funciona com 5 contatos, mas quebra com 200. Qual linha é o problema?",l:["for (Contact c : contatos) {","    Account a = [SELECT Name FROM Account WHERE Id = :c.AccountId];","    System.debug(a.Name);","}"],a:1,w:"Uma consulta SOQL dentro do laço gera uma consulta por contato. Com 200 contatos, passa do limite de 100 consultas. Junte os Ids e faça uma consulta só."},
{y:"bug",q:"Qual linha vai dar erro neste trigger?",l:["trigger ContaTrigger on Account (before insert) {","    for (Account a : Trigger.new) {","        a.Description = 'Nova conta';","        update a;","    }","}"],a:3,w:"Em um trigger before, as mudanças em Trigger.new são salvas sozinhas. Fazer update nesses registros causa erro."},
{y:"bug",q:"Qual linha pode lançar NullPointerException?",l:["Map<String, Integer> estoque = new Map<String, Integer>();","estoque.put('caneta', 12);","Integer lapis = estoque.get('lápis');","Integer total = lapis + 1;"],a:3,w:"Como a chave 'lápis' não existe, get devolve null. Somar null + 1 lança NullPointerException. Confira antes com containsKey."}]},
{t:"Escreva o código",s:[
{y:"type",q:"Complete para escrever no log:",c:`System.___('Olá');`,a:["debug"],w:"System.debug escreve a mensagem no log."},
{y:"type",q:"Declare uma variável de número inteiro:",c:`___ idade = 30;`,a:["Integer"],w:"Integer é o tipo para números inteiros."},
{y:"type",q:"Adicione 'uva' ao fim da lista:",c:`frutas.___('uva');`,a:["add"],w:"O método add coloca o item no fim da lista."},
{y:"type",q:"Escreva a palavra que filtra a consulta:",c:`[SELECT Name FROM Account ___ Industry = 'Retail']`,a:["WHERE"],w:"WHERE define a condição do filtro."},
{y:"type",q:"Grave a conta nova no banco:",c:`Account conta = new Account(Name = 'Acme');
___ conta;`,a:["insert"],w:"insert cria o registro no banco."},
{y:"type",q:"Escreva a condição: nota maior ou igual a 7",c:`if (___) {
    System.debug('Aprovado');
}`,a:["nota >= 7","nota>=7","7 <= nota"],w:"nota >= 7 é verdadeiro para 7, 8, 9 e 10."},
{y:"type",q:"Devolva a soma no método:",c:`public static Integer somar(Integer a, Integer b) {
    ___ a + b;
}`,a:["return"],w:"return devolve o resultado para quem chamou o método."}]}]}
]);
