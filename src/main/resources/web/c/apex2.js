// Explicações detalhadas para as lições de Apex [unidade, lição, passo, texto]
[
[0,0,0,"Apex é fortemente tipado: toda variável tem um tipo definido na declaração, e o compilador confere isso antes de rodar. Ele também não diferencia maiúsculas de minúsculas em nomes: <code>string</code> e <code>String</code> são iguais. Mesmo assim, siga o padrão: classes com inicial maiúscula e variáveis em camelCase."],
[0,0,2,"Pense na variável como uma caixa com etiqueta: o tipo diz o que cabe na caixa, e o nome é a etiqueta. Depois de declarada, você pode trocar o valor, mas não o tipo. Por isso, <code>Integer idade = 'trinta';</code> nem compila."],
[0,1,0,"Na dúvida entre Double e Decimal, prefira Decimal: Double pode gerar pequenos erros de arredondamento (0.1 + 0.2), o que é inaceitável com dinheiro. Id é um tipo especial que valida o formato de 15 ou 18 caracteres dos Ids da Salesforce."],
[0,1,2,"Como == em String ignora maiúsculas, use <code>equals()</code> quando a diferença importar, por exemplo ao comparar códigos ou senhas. Para checar texto vazio, use <code>String.isBlank(s)</code>, que trata null, '' e espaços de uma vez."],
[1,0,0,"A ordem importa: o Apex testa de cima para baixo e para no primeiro bloco verdadeiro. Por isso, coloque as condições mais específicas primeiro. As chaves são opcionais com uma única linha, mas use sempre: evitam bugs quando alguém adiciona uma segunda linha."],
[1,0,3,"O switch on funciona com Integer, Long, String, enums e até com sObjects, para checar o tipo do registro. Ele deixa o código mais legível que uma longa cadeia de else if."],
[1,1,0,"No dia a dia Salesforce, o for-each é o mais usado, porque quase sempre você percorre listas de registros. Existe também o <b>SOQL for loop</b>, <code>for (Account a : [SELECT ...])</code>, que busca em blocos de 200 e economiza memória com grandes volumes."],
[2,0,0,"Lista é a coleção mais usada no Apex, porque as consultas SOQL devolvem listas e o DML aceita listas. Trabalhar sempre com listas, e nunca registro a registro, é o segredo da bulkificação."],
[2,1,1,"O padrão Map&lt;Id, sObject&gt; é usadíssimo: você passa uma lista do SOQL direto no construtor e ganha busca instantânea por Id. Isso evita laços dentro de laços, que gastam CPU."],
[3,0,0,"Uma classe é o molde, e o objeto (a instância) é o que você cria com new. Em Salesforce, é comum organizar o código em <b>services</b> (regras de negócio), <b>selectors</b> (consultas) e <b>controllers</b> (atendem telas)."],
[3,0,2,"Use static para utilitários e métodos que não dependem de estado, como os métodos chamados por triggers, Flows e LWC. Variáveis static duram a transação inteira, um truque comum para evitar recursão em triggers."],
[3,1,0,"Encapsulamento: deixe os campos private e exponha apenas o necessário por métodos. Use global somente quando o código precisar ser visto fora do seu namespace, como em pacotes gerenciados e serviços REST."],
[4,0,0,"SOQL lembra SQL, mas só tem SELECT: não há INSERT nem UPDATE, que são feitos com DML. Não existe SELECT *; liste os campos que precisa. Acessar um campo que não foi consultado gera um erro em tempo de execução."],
[4,0,3,"Variáveis de bind também protegem contra <b>SOQL injection</b>. Nunca monte consultas concatenando texto digitado pelo usuário. Se precisar de SOQL dinâmico, use <code>Database.queryWithBinds</code> ou escape com <code>String.escapeSingleQuotes</code>."],
[4,1,0,"O nome do relacionamento filho aparece em Setup, no campo de relacionamento. Em objetos padrão costuma ser o plural (Contacts, Opportunities, Cases). Em personalizados, termina em __r, como Visitas__r."],
[5,0,0,"Depois do insert, o Id é preenchido automaticamente na variável. O upsert decide sozinho entre inserir e atualizar, usando o Id ou um campo External Id, o que é ótimo para integrações."],
[5,1,0,"Os limites existem porque a Salesforce é multi-tenant: milhares de empresas dividem os mesmos servidores, e nenhum código pode monopolizar recursos. <code>Limits.getQueries()</code> e <code>Limits.getLimitQueries()</code> mostram quanto você já gastou."],
[5,1,2,"O padrão é sempre o mesmo: 1) percorra os registros e junte Ids num Set; 2) faça uma consulta só com IN; 3) monte um Map; 4) percorra de novo usando o Map; 5) faça um DML só com a lista. Esse padrão aparece em quase toda prova e entrevista."],
[6,0,0,"Triggers sempre recebem até 200 registros por vez, por exemplo numa importação de dados. Por isso, todo trigger precisa ser bulkificado. Use before para alterar campos do próprio registro e validar; use after para mexer em outros registros ou quando precisar do Id."],
[6,1,0,"Ter um único trigger por objeto importa porque a Salesforce não garante a ordem de execução entre vários triggers do mesmo objeto. Frameworks de trigger (handler pattern) também facilitam desligar a lógica em cargas de dados."],
[7,0,0,"Cobertura é só o mínimo: um bom teste verifica o <b>resultado</b> com asserts. Teste o caminho feliz, os casos de erro e um cenário com 200 registros, para provar que o código está bulkificado."],
[8,0,0,"Use assíncrono quando a tarefa é demorada, precisa de limites maiores (200 SOQL e 60 s de CPU) ou faz chamadas externas a partir de um trigger, onde callouts síncronos não são permitidos."],
[8,1,0,"Cada execução do execute é uma transação separada, com limites próprios. Implemente <code>Database.Stateful</code> se precisar manter valores, como contadores, entre os lotes."]
].forEach(([u,l,s,m])=>{const st=TRACKS.apex.U[u].L[l].s[s];if(st)st.m=m});

addUnits("apex",[
{t:"Exceções e Strings",d:"Erros sob controle",L:[
{t:"Tratando exceções",s:[
{y:"learn",h:"try, catch e finally",p:"Capture erros esperados com <code>try/catch</code>. O bloco <code>finally</code> sempre executa. As mais comuns são NullPointerException, DmlException, QueryException e ListException.",c:`try {
    insert conta;
} catch (DmlException e) {
    System.debug('Falhou: ' + e.getMessage());
} finally {
    System.debug('Sempre executa');
}`,m:"Só capture o que você sabe tratar. Engolir exceções com um catch vazio esconde bugs. Em telas LWC, é comum capturar e relançar como <code>AuraHandledException</code>, para a mensagem chegar limpa ao usuário."},
{y:"mc",q:"É possível capturar uma LimitException com catch?",o:["Sim","Não, ela encerra a transação"],a:1,w:"Estouro de governor limit não pode ser capturado. A solução é escrever código bulkificado."},
{y:"learn",h:"Exceções personalizadas",p:"Crie sua própria exceção estendendo <code>Exception</code>. O nome da classe precisa terminar em <code>Exception</code>.",c:`public class SaldoException extends Exception {}

if (saldo < valor) {
    throw new SaldoException('Saldo insuficiente');
}`},
{y:"fill",q:"Declare uma exceção personalizada:",c:`public class PedidoException ___ Exception {}`,o:["extends","implements","throws","inherits"],a:["extends"],w:"Exceções personalizadas estendem a classe Exception."},
{y:"mc",q:"Qual destes nomes é válido para uma exceção personalizada?",o:["ErroPedido","PedidoException","PedidoError","PedidoFalha"],a:1,w:"O Apex exige que o nome de uma classe de exceção termine em Exception."}]},
{t:"Strings e null",s:[
{y:"learn",h:"Métodos úteis de String",p:"Os mais usados: <code>String.isBlank()</code>, <code>contains()</code>, <code>split()</code>, <code>toUpperCase()</code>, <code>trim()</code>, <code>substring()</code> e <code>String.format()</code>.",c:`String csv = 'a,b,c';
List<String> partes = csv.split(','); // [a, b, c]
String msg = String.format('Olá, {0}!', new List<Object>{'Ana'});`},
{y:"mc",q:"O que aparece no log?",c:`String s = null;
System.debug(String.isBlank(s));`,o:["true","false","null","NullPointerException"],a:0,w:"String.isBlank é estático e trata null, texto vazio e espaços como em branco."},
{y:"learn",h:"Operador de navegação segura",p:"<code>?.</code> devolve null em vez de lançar NullPointerException quando o objeto é null.",c:`Account conta = null;
String cidade = conta?.BillingCity; // null, sem erro`,m:"NullPointerException é o erro mais comum de iniciantes. Antes de usar um valor que pode faltar, como um Map.get sem a chave ou um relacionamento vazio, verifique se é null ou use ?."},
{y:"fill",q:"Acesse o nome do dono sem risco de NullPointerException:",c:`String dono = conta___Owner.Name;`,o:["?.","!.","..","->"],a:["?."],w:"O ?. interrompe a navegação e devolve null se algo no caminho for null."}]}]}
]);
