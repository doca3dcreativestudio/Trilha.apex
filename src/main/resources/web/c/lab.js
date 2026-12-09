// Laboratório de JavaScript: 40 desafios em 3 níveis. "expect" é a saída exata do console.log.
// O console.log mostra textos como estão e o resto em JSON (arrays como [1,2,3]).
window.LAB=[
// ---------- Nível 1: primeiros passos ----------
{lv:1,t:"Olá, mundo",d:"Mostre a frase Olá, mundo! no console.",start:`console.log('...');`,expect:"Olá, mundo!",dica:"Troque os três pontos pelo texto, mantendo as aspas.",sol:`console.log('Olá, mundo!');`},
{lv:1,t:"Duas linhas",d:"Mostre seu primeiro nome numa linha e a palavra Salesforce na linha de baixo. Use o nome Ana.",start:`// dois console.log`,expect:"Ana\nSalesforce",dica:"Cada console.log mostra uma linha.",sol:`console.log('Ana');
console.log('Salesforce');`},
{lv:1,t:"Conta simples",d:"Guarde 7 em a e 5 em b. Mostre a soma.",start:`const a = 7;
const b = 5;
// mostre a soma`,expect:"12",dica:"console.log(a + b);",sol:`const a = 7;
const b = 5;
console.log(a + b);`},
{lv:1,t:"Variável que muda",d:"Comece pontos em 10, some 5, depois dobre o valor e mostre.",start:`let pontos = 10;
// some 5 e depois dobre
console.log(pontos);`,expect:"30",dica:"pontos = pontos + 5; depois pontos = pontos * 2;",sol:`let pontos = 10;
pontos = pontos + 5;
pontos = pontos * 2;
console.log(pontos);`},
{lv:1,t:"Juntando textos",d:"Com nome = 'Ana' e cidade = 'Recife', mostre: Ana mora em Recife",start:`const nome = 'Ana';
const cidade = 'Recife';
// monte a frase`,expect:"Ana mora em Recife",dica:"Use + ou crase: `${nome} mora em ${cidade}`",sol:"const nome = 'Ana';\nconst cidade = 'Recife';\nconsole.log(`${nome} mora em ${cidade}`);"},
{lv:1,t:"Contagem",d:"Mostre os números de 1 a 5, um por linha, usando um laço for.",start:`for (let i = 1; i <= 5; i++) {
  // seu código aqui
}`,expect:"1\n2\n3\n4\n5",dica:"Dentro do laço, mostre i.",sol:`for (let i = 1; i <= 5; i++) {
  console.log(i);
}`},
{lv:1,t:"Contagem regressiva",d:"Mostre 3, 2, 1 e depois Já!, um por linha.",start:`// laço que conta para trás`,expect:"3\n2\n1\nJá!",dica:"for (let i = 3; i >= 1; i--) e, depois do laço, console.log('Já!').",sol:`for (let i = 3; i >= 1; i--) {
  console.log(i);
}
console.log('Já!');`},
{lv:1,t:"Par ou ímpar",d:"Para n = 7, mostre par se for par ou ímpar se for ímpar.",start:`const n = 7;
// use if/else e o operador %`,expect:"ímpar",dica:"n % 2 dá o resto da divisão por 2. Resto 0 é par.",sol:`const n = 7;
if (n % 2 === 0) {
  console.log('par');
} else {
  console.log('ímpar');
}`},
{lv:1,t:"Maior de idade",d:"Para idade = 17, mostre Pode votar se for 16 ou mais, senão Não pode votar.",start:`const idade = 17;
// decida`,expect:"Pode votar",dica:"if (idade >= 16)",sol:`const idade = 17;
if (idade >= 16) {
  console.log('Pode votar');
} else {
  console.log('Não pode votar');
}`},
{lv:1,t:"Tabuada do 3",d:"Mostre a tabuada do 3 de 1 a 5 no formato 3 x 1 = 3, uma por linha.",start:`for (let i = 1; i <= 5; i++) {
  // mostre a linha da tabuada
}`,expect:"3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15",dica:"console.log('3 x ' + i + ' = ' + (3 * i));",sol:"for (let i = 1; i <= 5; i++) {\n  console.log(`3 x ${i} = ${3 * i}`);\n}"},
{lv:1,t:"Primeiro e último",d:"Mostre o primeiro e o último item da lista de cores, um por linha.",start:`const cores = ['azul', 'verde', 'rosa', 'roxo'];
// primeiro e último`,expect:"azul\nroxo",dica:"O último índice é cores.length - 1.",sol:`const cores = ['azul', 'verde', 'rosa', 'roxo'];
console.log(cores[0]);
console.log(cores[cores.length - 1]);`},
{lv:1,t:"Tamanho da lista",d:"Adicione 'uva' à lista com push e mostre quantos itens ela tem.",start:`const frutas = ['maçã', 'banana'];
// adicione e mostre o tamanho`,expect:"3",dica:"frutas.push('uva'); e depois frutas.length.",sol:`const frutas = ['maçã', 'banana'];
frutas.push('uva');
console.log(frutas.length);`},
{lv:1,t:"Função de saudação",d:"Complete a função ola(nome), que devolve 'Olá, ' + nome + '!'. A chamada já está pronta.",start:`function ola(nome) {
  // devolva a saudação
}
console.log(ola('Bia'));`,expect:"Olá, Bia!",dica:"return 'Olá, ' + nome + '!';",sol:`function ola(nome) {
  return 'Olá, ' + nome + '!';
}
console.log(ola('Bia'));`},
// ---------- Nível 2: listas, funções e objetos ----------
{lv:2,t:"Soma da lista",d:"Some todos os números da lista e mostre o total.",start:`const nums = [4, 8, 15, 16, 23, 42];
let total = 0;
// some aqui
console.log(total);`,expect:"108",dica:"for (const n of nums) { total += n; }",sol:`const nums = [4, 8, 15, 16, 23, 42];
let total = 0;
for (const n of nums) {
  total += n;
}
console.log(total);`},
{lv:2,t:"Só os pares",d:"Use filter para mostrar só os números pares.",start:`const nums = [1, 2, 3, 4, 5, 6];
const pares = nums; // troque por um filter
console.log(pares);`,expect:"[2,4,6]",dica:"nums.filter(n => n % 2 === 0)",sol:`const nums = [1, 2, 3, 4, 5, 6];
const pares = nums.filter(n => n % 2 === 0);
console.log(pares);`},
{lv:2,t:"Dobro de cada",d:"Use map para criar uma lista com o dobro de cada número e mostre.",start:`const nums = [1, 2, 3];
// use map`,expect:"[2,4,6]",dica:"const dobros = nums.map(n => n * 2);",sol:`const nums = [1, 2, 3];
const dobros = nums.map(n => n * 2);
console.log(dobros);`},
{lv:2,t:"Aprovado ou não",d:"Complete a função situacao(nota): devolve 'Aprovado' para nota 7 ou mais e 'Reprovado' para o resto.",start:`function situacao(nota) {
  // seu código aqui
}
console.log(situacao(8));
console.log(situacao(5));`,expect:"Aprovado\nReprovado",dica:"Use if (nota >= 7) return 'Aprovado'; e depois return 'Reprovado';",sol:`function situacao(nota) {
  if (nota >= 7) return 'Aprovado';
  return 'Reprovado';
}
console.log(situacao(8));
console.log(situacao(5));`},
{lv:2,t:"Maior número",d:"Encontre o maior número da lista sem usar Math.max.",start:`const nums = [12, 7, 31, 4, 19];
let maior = nums[0];
// percorra a lista e atualize maior
console.log(maior);`,expect:"31",dica:"Para cada n, se n > maior, então maior = n.",sol:`const nums = [12, 7, 31, 4, 19];
let maior = nums[0];
for (const n of nums) {
  if (n > maior) maior = n;
}
console.log(maior);`},
{lv:2,t:"Média",d:"Calcule e mostre a média das notas.",start:`const notas = [7, 8, 9, 6];
// some e divida pela quantidade`,expect:"7.5",dica:"Some com reduce ou um for e divida por notas.length.",sol:`const notas = [7, 8, 9, 6];
const soma = notas.reduce((s, n) => s + n, 0);
console.log(soma / notas.length);`},
{lv:2,t:"Contar letras a",d:"Conte quantas letras a existem na palavra banana.",start:`const palavra = 'banana';
let conta = 0;
// percorra as letras
console.log(conta);`,expect:"3",dica:"for (const letra of palavra) { if (letra === 'a') conta++; }",sol:`const palavra = 'banana';
let conta = 0;
for (const letra of palavra) {
  if (letra === 'a') conta++;
}
console.log(conta);`},
{lv:2,t:"Inverter texto",d:"Mostre a palavra apex de trás para frente.",start:`const p = 'apex';
// inverta`,expect:"xepa",dica:"p.split('').reverse().join('')",sol:`const p = 'apex';
console.log(p.split('').reverse().join(''));`},
{lv:2,t:"Objeto de conta",d:"Crie um objeto conta com Name 'Acme' e Industry 'Banking'. Mostre: Acme (Banking)",start:`// crie o objeto e mostre`,expect:"Acme (Banking)",dica:"const conta = { Name: 'Acme', Industry: 'Banking' };",sol:"const conta = { Name: 'Acme', Industry: 'Banking' };\nconsole.log(`${conta.Name} (${conta.Industry})`);"},
{lv:2,t:"Contas ativas",d:"A lista simula registros da Salesforce. Mostre os nomes das contas ativas, separados por vírgula e espaço.",start:`const contas = [
  { Name: 'Acme', Ativa: true },
  { Name: 'Globex', Ativa: false },
  { Name: 'Initech', Ativa: true }
];
// use filter, map e join(', ')
`,expect:"Acme, Initech",dica:"contas.filter(c => c.Ativa).map(c => c.Name).join(', ')",sol:`const contas = [
  { Name: 'Acme', Ativa: true },
  { Name: 'Globex', Ativa: false },
  { Name: 'Initech', Ativa: true }
];
console.log(contas.filter(c => c.Ativa).map(c => c.Name).join(', '));`},
{lv:2,t:"Total do pedido",d:"Calcule o total do pedido (preço vezes quantidade de cada item) e mostre.",start:`const itens = [
  { produto: 'Caneta', preco: 2, qtd: 10 },
  { produto: 'Caderno', preco: 15, qtd: 2 },
  { produto: 'Mochila', preco: 80, qtd: 1 }
];
// calcule o total`,expect:"130",dica:"itens.reduce((s, i) => s + i.preco * i.qtd, 0)",sol:`const itens = [
  { produto: 'Caneta', preco: 2, qtd: 10 },
  { produto: 'Caderno', preco: 15, qtd: 2 },
  { produto: 'Mochila', preco: 80, qtd: 1 }
];
console.log(itens.reduce((s, i) => s + i.preco * i.qtd, 0));`},
{lv:2,t:"Achar o contato",d:"Use find para achar o contato com email 'bia@acme.com' e mostre o nome dele.",start:`const contatos = [
  { nome: 'Ana', email: 'ana@acme.com' },
  { nome: 'Bia', email: 'bia@acme.com' }
];
// use find`,expect:"Bia",dica:"contatos.find(c => c.email === 'bia@acme.com').nome",sol:`const contatos = [
  { nome: 'Ana', email: 'ana@acme.com' },
  { nome: 'Bia', email: 'bia@acme.com' }
];
console.log(contatos.find(c => c.email === 'bia@acme.com').nome);`},
{lv:2,t:"Existe algum?",d:"Mostre true se alguma oportunidade tiver valor acima de 1000, senão false.",start:`const opps = [300, 800, 1500, 200];
// use some`,expect:"true",dica:"opps.some(v => v > 1000)",sol:`const opps = [300, 800, 1500, 200];
console.log(opps.some(v => v > 1000));`},
{lv:2,t:"Nomes em maiúsculas",d:"Mostre a lista de nomes com todas as letras maiúsculas.",start:`const nomes = ['ana', 'bia', 'caio'];
// use map e toUpperCase`,expect:"[\"ANA\",\"BIA\",\"CAIO\"]",dica:"nomes.map(n => n.toUpperCase())",sol:`const nomes = ['ana', 'bia', 'caio'];
console.log(nomes.map(n => n.toUpperCase()));`},
// ---------- Nível 3: lógica de negócio ----------
{lv:3,t:"FizzBuzz",d:"De 1 a 15: mostre Fizz para múltiplos de 3, Buzz para múltiplos de 5, FizzBuzz para os dois e o número nos outros casos. Um por linha.",start:`for (let i = 1; i <= 15; i++) {
  // decida o que mostrar
}`,expect:"1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz",dica:"Teste primeiro o caso dos dois: i % 15 === 0.",sol:`for (let i = 1; i <= 15; i++) {
  if (i % 15 === 0) console.log('FizzBuzz');
  else if (i % 3 === 0) console.log('Fizz');
  else if (i % 5 === 0) console.log('Buzz');
  else console.log(i);
}`},
{lv:3,t:"Contar por setor",d:"Conte quantas contas há em cada setor e mostre o objeto resultante.",start:`const contas = [
  { Name: 'A', Industry: 'Banking' },
  { Name: 'B', Industry: 'Retail' },
  { Name: 'C', Industry: 'Banking' }
];
const porSetor = {};
// conte aqui
console.log(porSetor);`,expect:"{\"Banking\":2,\"Retail\":1}",dica:"porSetor[c.Industry] = (porSetor[c.Industry] || 0) + 1;",sol:`const contas = [
  { Name: 'A', Industry: 'Banking' },
  { Name: 'B', Industry: 'Retail' },
  { Name: 'C', Industry: 'Banking' }
];
const porSetor = {};
for (const c of contas) {
  porSetor[c.Industry] = (porSetor[c.Industry] || 0) + 1;
}
console.log(porSetor);`},
{lv:3,t:"Sem repetidos",d:"Mostre a lista de Ids sem repetições, na ordem em que aparecem.",start:`const ids = ['001', '002', '001', '003', '002'];
// remova os repetidos`,expect:"[\"001\",\"002\",\"003\"]",dica:"[...new Set(ids)] cria um array sem repetidos.",sol:`const ids = ['001', '002', '001', '003', '002'];
console.log([...new Set(ids)]);`},
{lv:3,t:"Mapa por Id",d:"Monte um objeto em que a chave é o Id e o valor é o nome. Depois, mostre o nome do Id 'b2'.",start:`const contas = [
  { Id: 'a1', Name: 'Acme' },
  { Id: 'b2', Name: 'Globex' }
];
const porId = {};
// preencha porId
console.log(porId['b2']);`,expect:"Globex",dica:"for (const c of contas) porId[c.Id] = c.Name;",sol:`const contas = [
  { Id: 'a1', Name: 'Acme' },
  { Id: 'b2', Name: 'Globex' }
];
const porId = {};
for (const c of contas) porId[c.Id] = c.Name;
console.log(porId['b2']);`},
{lv:3,t:"Ordenar por valor",d:"Ordene as oportunidades do maior para o menor valor e mostre só os nomes, separados por vírgula e espaço.",start:`const opps = [
  { nome: 'Opp A', valor: 500 },
  { nome: 'Opp B', valor: 1200 },
  { nome: 'Opp C', valor: 800 }
];
// ordene e mostre`,expect:"Opp B, Opp C, Opp A",dica:"opps.sort((a, b) => b.valor - a.valor)",sol:`const opps = [
  { nome: 'Opp A', valor: 500 },
  { nome: 'Opp B', valor: 1200 },
  { nome: 'Opp C', valor: 800 }
];
opps.sort((a, b) => b.valor - a.valor);
console.log(opps.map(o => o.nome).join(', '));`},
{lv:3,t:"Validar e-mail",d:"Complete valido(email): devolve true se o texto tem @ e um ponto depois do @.",start:`function valido(email) {
  // seu código
}
console.log(valido('ana@acme.com'));
console.log(valido('ana.acme.com'));
console.log(valido('ana@acme'));`,expect:"true\nfalse\nfalse",dica:"Ache a posição do @ com indexOf e veja se existe um ponto depois dela.",sol:`function valido(email) {
  const arroba = email.indexOf('@');
  return arroba > 0 && email.indexOf('.', arroba) > arroba + 1;
}
console.log(valido('ana@acme.com'));
console.log(valido('ana.acme.com'));
console.log(valido('ana@acme'));`},
{lv:3,t:"Desconto progressivo",d:"Complete preco(valor): acima de 1000 dá 10% de desconto; acima de 500, 5%; senão, nenhum. Mostre os três resultados.",start:`function preco(valor) {
  // aplique o desconto
}
console.log(preco(2000));
console.log(preco(600));
console.log(preco(100));`,expect:"1800\n570\n100",dica:"Teste do maior para o menor: if (valor > 1000) return valor * 0.9;",sol:`function preco(valor) {
  if (valor > 1000) return valor * 0.9;
  if (valor > 500) return valor * 0.95;
  return valor;
}
console.log(preco(2000));
console.log(preco(600));
console.log(preco(100));`},
{lv:3,t:"Fases do funil",d:"Some o valor das oportunidades por fase e mostre o objeto.",start:`const opps = [
  { fase: 'Prospecção', valor: 100 },
  { fase: 'Fechada', valor: 300 },
  { fase: 'Prospecção', valor: 50 }
];
// some por fase`,expect:"{\"Prospecção\":150,\"Fechada\":300}",dica:"Use um objeto vazio e acumule: total[o.fase] = (total[o.fase] || 0) + o.valor;",sol:`const opps = [
  { fase: 'Prospecção', valor: 100 },
  { fase: 'Fechada', valor: 300 },
  { fase: 'Prospecção', valor: 50 }
];
const total = {};
for (const o of opps) {
  total[o.fase] = (total[o.fase] || 0) + o.valor;
}
console.log(total);`},
{lv:3,t:"Palíndromo",d:"Complete palindromo(t): devolve true se o texto é igual de trás para frente (ignore maiúsculas).",start:`function palindromo(t) {
  // seu código
}
console.log(palindromo('Arara'));
console.log(palindromo('Apex'));`,expect:"true\nfalse",dica:"Deixe tudo minúsculo e compare com a versão invertida.",sol:`function palindromo(t) {
  const s = t.toLowerCase();
  return s === s.split('').reverse().join('');
}
console.log(palindromo('Arara'));
console.log(palindromo('Apex'));`},
{lv:3,t:"Lotes de 200",d:"Divida 450 registros em lotes de até 200 e mostre o tamanho de cada lote, um por linha.",start:`const total = 450;
const tamanho = 200;
// mostre o tamanho de cada lote`,expect:"200\n200\n50",dica:"for (let i = 0; i < total; i += tamanho) e Math.min(tamanho, total - i).",sol:`const total = 450;
const tamanho = 200;
for (let i = 0; i < total; i += tamanho) {
  console.log(Math.min(tamanho, total - i));
}`},
{lv:3,t:"Fatorial",d:"Complete fatorial(n), que multiplica todos os números de 1 até n. Mostre fatorial(5).",start:`function fatorial(n) {
  // seu código
}
console.log(fatorial(5));`,expect:"120",dica:"Comece com resultado = 1 e multiplique de 2 até n.",sol:`function fatorial(n) {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}
console.log(fatorial(5));`},
{lv:3,t:"Iniciais",d:"Mostre as iniciais do nome completo em maiúsculas.",start:`const nome = 'maria clara souza';
// mostre MCS`,expect:"MCS",dica:"Separe por espaço, pegue a primeira letra de cada parte e junte.",sol:`const nome = 'maria clara souza';
console.log(nome.split(' ').map(p => p[0].toUpperCase()).join(''));`},
{lv:3,t:"Async na prática",d:"Complete a função async: espere buscarConta() e mostre o nome que ela devolve.",start:`function buscarConta() {
  return Promise.resolve({ Name: 'Acme' });
}
async function main() {
  // espere e mostre
}
main();`,expect:"Acme",dica:"const conta = await buscarConta(); console.log(conta.Name);",sol:`function buscarConta() {
  return Promise.resolve({ Name: 'Acme' });
}
async function main() {
  const conta = await buscarConta();
  console.log(conta.Name);
}
main();`},
{lv:3,t:"Livre",d:"Escreva qualquer código JavaScript e veja o resultado. Este não vale XP.",start:`// Experimente!
const nome = 'Dev';
console.log('Olá, ' + nome);`,expect:null,dica:"",sol:""}
];
