addTrack({id:"logica",t:"Lógica",d:"Do zero: como pensar e ler código, sem precisar saber nada antes",U:[
{t:"O que é programar",d:"Instruções, ordem e o primeiro código",L:[
{t:"Computadores seguem instruções",s:[
{y:"learn",h:"Programar é dar instruções",p:"Programar é escrever instruções para o computador seguir. O computador é muito rápido, mas não adivinha nada: ele faz <b>exatamente</b> o que está escrito, na ordem em que está escrito.",b:"Pense numa receita de bolo. Se a receita disser 'coloque no forno' antes de 'misture os ovos', o bolo dá errado, mesmo que cada passo esteja certo. Com o computador é igual: a ordem e a clareza das instruções fazem toda a diferença.",c:`// Receita de café: um algoritmo
1. Ferver a água
2. Colocar o pó no filtro
3. Despejar a água quente no pó
4. Servir na xícara`,m:"Uma sequência de passos para resolver um problema tem um nome: <b>algoritmo</b>. Você já usa algoritmos todos os dias, sem perceber: o caminho até o trabalho, a forma de amarrar o sapato, o jeito de organizar a mochila. Programar é escrever algoritmos numa linguagem que o computador entende."},
{y:"mc",q:"O que é um algoritmo?",o:["Uma sequência de passos para resolver um problema","Uma peça do computador","Um tipo de vírus","Um programa da Salesforce"],a:0,w:"Algoritmo é uma receita: passos em ordem que levam a um resultado."},
{y:"order",q:"Coloque os passos para trocar uma lâmpada na ordem certa:",l:["Desligar o interruptor","Tirar a lâmpada queimada","Colocar a lâmpada nova","Ligar o interruptor"],w:"Desligar primeiro evita choque, e ligar no fim mostra se deu certo. A ordem importa, e no código também."},
{y:"learn",h:"O computador não interpreta",p:"Se a instrução estiver errada, o computador executa o erro do mesmo jeito, ou para e avisa que não entendeu. Um erro num programa se chama <b>bug</b>.",b:"Imagine pedir a alguém: 'compre pão; se tiver ovos, traga 6'. Uma pessoa entende que são 6 ovos. Um computador poderia trazer 6 pães! Ele segue a letra, não a intenção. Por isso, programar é aprender a ser bem claro."},
{y:"mc",q:"O que acontece quando o código tem uma instrução errada?",o:["O computador adivinha o que você quis dizer","O computador segue exatamente o que está escrito, ou mostra um erro","O computador corrige sozinho","Nada, o código é ignorado"],a:1,w:"O computador não entende intenções, só instruções. Erros no código se chamam bugs, e corrigi-los faz parte do trabalho."}]},
{t:"Lendo seu primeiro código",s:[
{y:"learn",h:"Uma linha de Apex",p:"Código é texto escrito com regras. Essas regras se chamam <b>sintaxe</b>, como a gramática de um idioma. Esta linha manda a Salesforce escrever uma mensagem no registro de acompanhamento, o <b>log</b>:",b:"Leia como uma frase: 'Sistema, anote no registro: Olá!'. O ponto e vírgula no fim é como o ponto final de uma frase: avisa que a instrução terminou.",c:`System.debug('Olá!');`,ll:[["System.debug","System é a 'caixa de ferramentas' do sistema. O ponto entra na caixa, e debug é a ferramenta que escreve no log. Entre parênteses vai o que entregamos à ferramenta: o texto 'Olá!', entre aspas simples por ser um texto. O ; encerra a instrução."]]},
{y:"mc",q:"Para que serve o ponto e vírgula no fim da linha?",o:["Enfeitar o código","Marcar o fim de uma instrução","Separar palavras","Começar um comentário"],a:1,w:"No Apex, toda instrução termina com ;, assim como uma frase termina com ponto final."},
{y:"learn",h:"Comentários",p:"Tudo que vem depois de <code>//</code> numa linha é um <b>comentário</b>: o computador ignora. Comentários servem para pessoas, para explicar o código.",c:`// Isto é um comentário: o computador ignora
System.debug('Isto é executado'); // explicação ao lado`,b:"Comentários são como bilhetes adesivos colados no código: ajudam você e seus colegas a lembrar por que algo foi feito daquele jeito."},
{y:"mc",q:"O que o computador faz com a linha // calcular o desconto?",o:["Calcula o desconto","Ignora, porque é um comentário","Mostra um erro","Escreve no log"],a:1,w:"Linhas que começam com // são comentários, só para humanos lerem."},
{y:"fill",q:"Termine a instrução corretamente:",c:`System.debug('Oi')___`,o:[";",".",",",":"],a:[";"],w:"Sem o ;, o Apex não sabe onde a instrução termina e mostra um erro."}]}]},
{t:"Guardando informações",d:"Variáveis e tipos de dados",L:[
{t:"Variáveis",s:[
{y:"learn",h:"Caixas com etiqueta",p:"Uma <b>variável</b> guarda um valor para usar depois. Ela tem um <b>tipo</b> (o que pode guardar), um <b>nome</b> (a etiqueta) e um <b>valor</b> (o conteúdo).",b:"Pense numa caixa de mudança com uma etiqueta escrita 'idade' e, dentro dela, o número 25. Sempre que o programa precisar da idade, ele procura a caixa pela etiqueta.",c:`Integer idade = 25;`,ll:[["Integer idade = 25","Integer é o tipo: esta caixa só guarda números inteiros. idade é o nome, a etiqueta da caixa. O = significa 'recebe': a caixa idade recebe o valor 25. Atenção: = não quer dizer 'é igual'. O ; termina a instrução."]]},
{y:"mc",q:"Em Integer idade = 25; qual é o nome da variável?",o:["Integer","idade","25","="],a:1,w:"Integer é o tipo, idade é o nome e 25 é o valor guardado."},
{y:"learn",h:"Mudando o valor",p:"O valor de uma variável pode mudar. Para trocar, escreva o nome, o <code>=</code> e o novo valor. O tipo só aparece na primeira vez, quando a caixa é criada.",c:`Integer pontos = 10;
pontos = pontos + 5;
System.debug(pontos); // 15`,b:"A linha pontos = pontos + 5 parece estranha, mas leia da direita para a esquerda: 'pegue o valor atual de pontos (10), some 5 e guarde o resultado de volta na caixa pontos'.",ll:[["Integer pontos = 10","Cria a caixa pontos com 10 dentro."],["pontos = pontos + 5","Primeiro calcula o lado direito: pontos + 5 = 15. Depois guarda 15 na caixa pontos. O 10 antigo é substituído."],["System.debug(pontos)","Mostra no log o valor atual: 15."]]},
{y:"mc",q:"O que aparece no log?",c:`Integer moedas = 3;
moedas = moedas + 2;
moedas = moedas + 1;
System.debug(moedas);`,o:["3","5","6","1"],a:2,w:"3, depois 3 + 2 = 5, depois 5 + 1 = 6. Cada linha usa o valor deixado pela anterior."},
{y:"fill",q:"Guarde o valor 30 na caixa idade:",c:`Integer idade ___ 30;`,o:["=","==",":","->"],a:["="],w:"Um único = significa 'recebe'. O == é usado para comparar, como você verá mais adiante."}]},
{t:"Tipos de dados",s:[
{y:"learn",h:"Cada caixa tem um formato",p:"Os tipos mais comuns: <code>Integer</code> (números inteiros, como 7), <code>Decimal</code> (números com casas decimais, como 19.90), <code>String</code> (textos, entre aspas simples, como 'Ana') e <code>Boolean</code> (só verdadeiro ou falso: <code>true</code> ou <code>false</code>).",b:"Uma caixa de ovos só serve para ovos; uma garrafa só serve para líquidos. Se você tentar guardar um texto numa caixa de número, o Apex reclama antes mesmo de rodar.",c:`Integer quantidade = 7;
Decimal preco = 19.90;
String nome = 'Ana';
Boolean ativo = true;`,ll:[["Integer quantidade","Número inteiro, sem vírgula."],["Decimal preco","Número com casas decimais. No código, a vírgula vira ponto: 19.90."],["String nome","Texto. Sempre entre aspas simples."],["Boolean ativo","Só aceita true (verdadeiro) ou false (falso). Ótimo para perguntas de sim ou não."]]},
{y:"mc",q:"Qual tipo usar para guardar o nome de uma pessoa?",o:["Integer","Boolean","String","Decimal"],a:2,w:"Nomes são textos, e textos são do tipo String."},
{y:"mc",q:"Qual tipo usar para guardar a resposta de 'o cliente está ativo?'",o:["String","Boolean","Integer","Decimal"],a:1,w:"Perguntas de sim ou não viram Boolean: true ou false."},
{y:"mc",q:"Como escrever dezenove reais e noventa centavos no código?",o:["19,90","19.90","'19,90'","R$19,90"],a:1,w:"No código, a casa decimal usa ponto. Com aspas, viraria texto, e não número."},
{y:"learn",h:"Juntando textos",p:"O <code>+</code> soma números, mas com textos ele <b>cola</b> um texto no outro.",c:`String nome = 'Ana';
String saudacao = 'Olá, ' + nome + '!';
System.debug(saudacao); // Olá, Ana!`,ll:[["String nome","Guarda o texto Ana."],["String saudacao","Cola três pedaços: 'Olá, ' + o conteúdo de nome + '!'. Repare no espaço depois da vírgula, dentro das aspas."],["System.debug(saudacao)","Mostra o resultado: Olá, Ana!"]]},
{y:"mc",q:"O que aparece no log?",c:`String a = 'Bom';
String b = ' dia';
System.debug(a + b);`,o:["Bom dia","Bomdia","a + b","Erro"],a:0,w:"O + cola os textos. O espaço está no começo de ' dia', por isso fica 'Bom dia'."}]}]},
{t:"Tomando decisões",d:"Comparações e se/senão",L:[
{t:"Comparações",s:[
{y:"learn",h:"Perguntas de sim ou não",p:"Comparações são perguntas que o computador responde com <code>true</code> ou <code>false</code>: maior <code>&gt;</code>, menor <code>&lt;</code>, maior ou igual <code>&gt;=</code>, menor ou igual <code>&lt;=</code>, igual <code>==</code> e diferente <code>!=</code>.",b:"A regra de ouro: um = GUARDA (a caixa recebe um valor); dois == PERGUNTAM (estes valores são iguais?). Confundir os dois é um dos erros mais comuns de quem está começando.",c:`Integer idade = 20;
Boolean adulto = idade >= 18;  // true
Boolean crianca = idade < 12;  // false
Boolean vinte = idade == 20;   // true`,ll:[["Integer idade","Guarda 20 em idade."],["idade >= 18","Pergunta: 20 é maior ou igual a 18? Sim, então adulto recebe true."],["idade < 12","Pergunta: 20 é menor que 12? Não, então crianca recebe false."],["idade == 20","Pergunta: idade é igual a 20? Sim: true."]]},
{y:"mc",q:"Qual a diferença entre = e ==?",o:["Nenhuma","= guarda um valor; == compara dois valores","= compara; == guarda","== é só para textos"],a:1,w:"= é atribuição (a caixa recebe); == é comparação (são iguais?)."},
{y:"mc",q:"Qual o resultado de 5 != 3?",o:["true","false"],a:0,w:"!= pergunta 'são diferentes?'. 5 e 3 são diferentes, então é true."},
{y:"learn",h:"E, OU e NÃO",p:"Junte perguntas com <code>&amp;&amp;</code> (E: as duas precisam ser verdadeiras), <code>||</code> (OU: basta uma ser verdadeira) e <code>!</code> (NÃO: inverte a resposta).",b:"Para entrar no show, você precisa ter ingresso E ser maior de idade: faltou um, não entra. Para ganhar desconto, basta ser estudante OU idoso: um dos dois já serve.",c:`Boolean temIngresso = true;
Boolean maiorDeIdade = false;
Boolean entra = temIngresso && maiorDeIdade; // false
Boolean desconto = temIngresso || maiorDeIdade; // true
Boolean semIngresso = !temIngresso; // false`,ll:[["Boolean temIngresso","Tem ingresso: verdadeiro."],["Boolean maiorDeIdade","É maior de idade: falso."],["&&","E: as duas precisam ser verdadeiras. Uma é falsa, então o resultado é false."],["||","OU: basta uma ser verdadeira. temIngresso é true, então o resultado é true."],["!temIngresso","NÃO: inverte. true vira false."]]},
{y:"mc",q:"Qual o resultado de true && false?",o:["true","false"],a:1,w:"Com &&, as duas partes precisam ser verdadeiras. Uma é falsa, então dá false."},
{y:"mc",q:"Qual o resultado de true || false?",o:["true","false"],a:0,w:"Com ||, basta uma parte ser verdadeira."}]},
{t:"Se... senão",s:[
{y:"learn",h:"if e else",p:"O <code>if</code> (se) executa um bloco de código só quando a condição é verdadeira. O <code>else</code> (senão) executa quando ela é falsa. As chaves <code>{ }</code> marcam onde cada bloco começa e termina.",b:"É o que você faz todo dia: SE estiver chovendo, levo guarda-chuva; SENÃO, levo óculos de sol. O computador olha a condição e escolhe um dos caminhos, nunca os dois.",c:`Integer temperatura = 32;
if (temperatura > 30) {
    System.debug('Está calor!');
} else {
    System.debug('Temperatura agradável');
}`,ll:[["Integer temperatura","Guarda 32 em temperatura."],["if (temperatura > 30)","SE a temperatura for maior que 30... A pergunta vai entre parênteses, e a chave { abre o bloco."],["Está calor","Esta linha só roda se a resposta for sim. Com 32, roda."],["} else {","Fecha o bloco do if e abre o SENÃO: o que fazer quando a resposta for não."],["Temperatura agradável","Só roda se a temperatura NÃO for maior que 30."]]},
{y:"mc",q:"Com o código acima e temperatura = 25, o que aparece?",o:["Está calor!","Temperatura agradável","As duas mensagens","Nada"],a:1,w:"25 > 30 é falso, então o if é pulado e o else executa."},
{y:"order",q:"Monte um código que mostra 'Aprovado' quando a nota for 7 ou mais:",l:["Integer nota = 8;","if (nota >= 7) {","    System.debug('Aprovado');","}"],w:"Primeiro a variável, depois o if com a condição, a ação dentro do bloco e a chave que fecha."},
{y:"mc",q:"Para que servem as chaves { }?",o:["Para enfeitar","Para agrupar as instruções de um bloco","Para fazer comentários","Para guardar textos"],a:1,w:"Tudo entre { e } pertence ao mesmo bloco, e executa junto."}]}]},
{t:"Repetindo tarefas",d:"Laços e listas",L:[
{t:"Laços",s:[
{y:"learn",h:"Repetir sem reescrever",p:"Um <b>laço</b> (loop, em inglês) repete instruções. Sem laço, para mostrar os números de 1 a 100 você escreveria 100 linhas. Com o <code>for</code>, bastam três.",b:"Pense em dar 3 voltas numa pista: você conta 'volta 1, volta 2, volta 3' e para. O for faz isso: tem um contador, uma regra para continuar e um jeito de avançar a contagem.",c:`for (Integer i = 1; i <= 3; i++) {
    System.debug(i);
}`,ll:[["for (Integer i = 1; i <= 3; i++)","Três partes, separadas por ;. 1) Integer i = 1: cria o contador i começando em 1. 2) i <= 3: continua enquanto i for menor ou igual a 3. 3) i++: no fim de cada volta, soma 1 ao contador."],["System.debug(i)","O que se repete: mostra o contador. Aparece 1, depois 2, depois 3. Quando i vira 4, a regra i <= 3 é falsa e o laço para."]]},
{y:"mc",q:"Quantas vezes o bloco executa?",c:`for (Integer i = 0; i < 5; i++) {
    System.debug('oi');
}`,o:["4","5","6","Infinitas"],a:1,w:"i vale 0, 1, 2, 3 e 4: são 5 voltas. Com i = 5, a condição i < 5 fica falsa."},
{y:"learn",h:"Teste de mesa",p:"Quando um laço confundir você, faça um <b>teste de mesa</b>: anote no papel o valor de cada variável a cada volta.",c:`Integer soma = 0;
for (Integer i = 1; i <= 3; i++) {
    soma = soma + i;
}
// volta 1: i = 1, soma = 0 + 1 = 1
// volta 2: i = 2, soma = 1 + 2 = 3
// volta 3: i = 3, soma = 3 + 3 = 6`,b:"Programadores experientes também fazem isso. Simular o código à mão é a melhor forma de entender o que ele faz e de achar erros."},
{y:"mc",q:"O que aparece no log? (faça o teste de mesa)",c:`Integer soma = 0;
for (Integer i = 1; i <= 4; i++) {
    soma = soma + i;
}
System.debug(soma);`,o:["4","6","10","0"],a:2,w:"0+1 = 1, 1+2 = 3, 3+3 = 6, 6+4 = 10."},
{y:"mc",q:"O que é um laço infinito?",o:["Um laço muito rápido","Um laço cuja condição nunca fica falsa, então não para","Um laço com 1.000 voltas","Um tipo de lista"],a:1,w:"Se a condição nunca vira false, o laço não termina. Na Salesforce, o código é interrompido por exceder o limite de tempo de CPU."}]},
{t:"Listas",s:[
{y:"learn",h:"Vários valores numa variável",p:"Uma <b>lista</b> guarda vários valores em ordem. Cada item tem uma posição, chamada <b>índice</b>, e a contagem começa em <b>0</b>.",b:"Pense numa fileira de armários numerados, mas o primeiro armário tem o número 0. Por isso, o terceiro item fica na posição 2.",c:`List<String> frutas = new List<String>{'maçã', 'banana', 'uva'};
System.debug(frutas[0]);     // maçã
System.debug(frutas[2]);     // uva
System.debug(frutas.size()); // 3`,ll:[["List<String> frutas","Cria uma lista de textos chamada frutas, já com três itens. A palavra new significa 'criar um novo'. Posições: maçã = 0, banana = 1, uva = 2."],["frutas[0]","Os colchetes pegam o item de uma posição. A posição 0 é a primeira: maçã."],["frutas[2]","Posição 2: o terceiro item, uva."],["frutas.size()","size() conta quantos itens a lista tem: 3."]]},
{y:"mc",q:"Na lista {'maçã', 'banana', 'uva'}, o que é frutas[1]?",o:["maçã","banana","uva","Erro"],a:1,w:"A contagem começa em 0: maçã é 0, banana é 1."},
{y:"learn",h:"Percorrendo uma lista",p:"Para fazer algo com cada item, use o for no formato 'para cada'.",c:`for (String fruta : frutas) {
    System.debug('Eu gosto de ' + fruta);
}`,ll:[["String fruta : frutas","Leia como: 'para cada fruta dentro da lista frutas'. A cada volta, a variável fruta recebe o próximo item: maçã, depois banana, depois uva."],["Eu gosto de","Cola o texto com a fruta da vez e mostra no log. Roda uma vez para cada item."]],b:"É como um professor fazendo a chamada: passa por cada aluno da lista, um de cada vez, do primeiro ao último."},
{y:"mc",q:"Com a lista de 3 frutas, quantas mensagens o código acima mostra?",o:["1","2","3","Infinitas"],a:2,w:"O 'para cada' roda uma vez por item."}]}]},
{t:"Funções",d:"Blocos reutilizáveis e erros",L:[
{t:"Métodos",s:[
{y:"learn",h:"Blocos com nome",p:"Um <b>método</b> (também chamado de função) é um bloco de código com nome, que você pode usar quantas vezes quiser. Ele pode receber <b>entradas</b> (parâmetros) e devolver uma <b>saída</b> com <code>return</code>.",b:"Pense numa máquina de suco: você coloca laranjas (entrada) e sai suco (saída). Você não precisa saber como a máquina funciona por dentro toda vez: só aperta o botão. Chamar um método é apertar o botão.",c:`public static Integer dobro(Integer numero) {
    return numero * 2;
}

Integer resultado = dobro(5);
System.debug(resultado); // 10`,ll:[["public static Integer dobro(Integer numero)","Cria o método dobro. O primeiro Integer diz o tipo da saída (devolve um número inteiro). Entre parênteses fica a entrada: um Integer chamado numero. public static você vai entender mais tarde; por enquanto, faz parte do jeito de escrever."],["return numero * 2","Calcula numero vezes 2 e devolve o resultado. O return encerra o método."],["Integer resultado = dobro(5)","Chama o método, entregando 5. Dentro dele, numero vale 5, e volta 10. O 10 é guardado em resultado."],["System.debug(resultado)","Mostra 10."]]},
{y:"mc",q:"Em dobro(5), o que é o 5?",o:["O nome do método","A entrada (parâmetro) enviada ao método","O resultado","Um comentário"],a:1,w:"O valor entre parênteses na chamada é a entrada que o método vai usar."},
{y:"mc",q:"O que o return faz?",o:["Repete o método","Devolve o resultado e encerra o método","Apaga a variável","Mostra no log"],a:1,w:"return entrega o valor a quem chamou o método."},
{y:"fill",q:"Faça o método devolver a soma:",c:`public static Integer somar(Integer a, Integer b) {
    ___ a + b;
}`,o:["return","debug","give","send"],a:["return"],w:"return a + b devolve a soma para quem chamou."}]},
{t:"Erros fazem parte",s:[
{y:"learn",h:"Dois tipos de erro",p:"<b>Erro de compilação</b>: o código está mal escrito (faltou um ponto e vírgula, um nome errado) e nem chega a rodar. <b>Erro de execução</b>: o código está bem escrito, mas algo dá errado enquanto roda, como usar uma caixa vazia.",b:"Errar faz parte de programar, até para quem trabalha há anos com isso. A diferença é que, com prática, você aprende a ler a mensagem de erro com calma: ela quase sempre diz a linha e o motivo.",c:`Integer x = 10   // erro de compilação: faltou ;

Integer y;        // y está vazio (null)
Integer z = y + 1; // erro de execução: não dá para somar com vazio`},
{y:"mc",q:"Esqueceu o ; no fim da linha. Que tipo de erro é?",o:["Erro de compilação","Erro de execução","Não é erro"],a:0,w:"O código nem roda. O editor mostra o erro e a linha onde ele está."},
{y:"learn",h:"Investigando com System.debug",p:"Quando algo não sai como esperado, mostre os valores no log para ver o que está acontecendo. Isso se chama <b>depurar</b> (debug).",c:`Integer total = calcularTotal();
System.debug('total = ' + total); // confira o valor aqui`,b:"É como um detetive deixando pistas: você coloca System.debug em pontos importantes e confere se cada valor é o que você esperava. Onde o valor ficar estranho, está o problema."},
{y:"mc",q:"Qual a melhor atitude ao ver uma mensagem de erro?",o:["Apagar todo o código","Ler a mensagem com calma, ver a linha indicada e investigar","Desistir","Ignorar e rodar de novo"],a:1,w:"A mensagem de erro é sua aliada: ela diz o que e onde. Leia, investigue com System.debug e corrija."}]}]}
]});
