addTrack({id:"js",t:"JavaScript",d:"O JavaScript moderno que o LWC usa",U:[
{t:"Fundamentos",d:"Variáveis, funções e comparação",L:[
{t:"Variáveis e funções",s:[
{y:"learn",h:"const e let",p:"Use <code>const</code> para valores que não serão reatribuídos e <code>let</code> para os que mudam. Evite <code>var</code>. Textos podem usar aspas simples, duplas ou crase; a crase permite inserir variáveis com <code>${}</code>.",c:`const nome = 'Ana';
let pontos = 10;
pontos = pontos + 5;
const msg = \`Olá, \${nome}! Você tem \${pontos} pontos.\`;`,m:"Diferente do Apex, o JavaScript não declara tipos: a mesma variável pode guardar número ou texto. Isso dá liberdade, mas pede atenção. <code>const</code> impede só a reatribuição: o conteúdo de um objeto ou array const ainda pode mudar."},
{y:"mc",q:"Este código funciona?",c:`const nomes = [];
nomes.push('Ana');`,o:["Sim, const impede só a reatribuição","Não, const não pode mudar"],a:0,w:"push altera o conteúdo, não a variável. Já nomes = [] daria erro."},
{y:"learn",h:"Funções e arrow functions",p:"Arrow functions são a forma curta de escrever funções, muito usadas em callbacks.",c:`function dobro(n) {
    return n * 2;
}
const triplo = n => n * 3;
const soma = (a, b) => a + b;`},
{y:"fill",q:"Complete a arrow function:",c:`const soma = (a, b) ___ a + b;`,o:["=>","->",":","=="],a:["=>"],w:"Arrow functions usam =>. Com uma única expressão, o return é implícito."},
{y:"mc",q:"O que aparece no console?",c:`console.log(1 + '2');`,o:["3","'12'","Erro","NaN"],a:1,w:"Com um texto na soma, o JavaScript converte o número em texto e concatena: '12'."}]},
{t:"Comparações",s:[
{y:"learn",h:"=== em vez de ==",p:"<code>==</code> converte os tipos antes de comparar e pode surpreender. <code>===</code> compara valor e tipo. Use sempre <code>===</code> e <code>!==</code>.",c:`0 == '0'    // true  (converteu)
0 === '0'   // false (tipos diferentes)
null == undefined  // true
null === undefined // false`},
{y:"mc",q:"Qual o resultado de 5 === '5'?",o:["true","false"],a:1,w:"Número e texto são tipos diferentes, então === dá false."},
{y:"learn",h:"Valores falsy",p:"Em condições, estes valores contam como falso: <code>false</code>, <code>0</code>, <code>''</code>, <code>null</code>, <code>undefined</code> e <code>NaN</code>. Todo o resto é verdadeiro, inclusive <code>[]</code> e <code>{}</code>.",c:`if (lista.length) { /* tem itens */ }
const titulo = dados?.titulo ?? 'Sem título';`,m:"O <code>??</code> (nullish coalescing) usa o valor da direita só quando o da esquerda é null ou undefined, ao contrário de <code>||</code>, que também troca 0 e ''. O <code>?.</code> funciona como no Apex."},
{y:"mc",q:"Qual destes valores é verdadeiro (truthy)?",o:["0","''","[]","null"],a:2,w:"Um array vazio é um objeto, e objetos são sempre truthy. Para saber se está vazio, use lista.length."}]}]},
{t:"Arrays e objetos",d:"Transformando dados",L:[
{t:"Métodos de array",s:[
{y:"learn",h:"map, filter e find",p:"<code>map</code> transforma cada item, <code>filter</code> seleciona itens, <code>find</code> devolve o primeiro que combina e <code>reduce</code> acumula um resultado.",c:`const nums = [1, 2, 3, 4];
const dobros = nums.map(n => n * 2);         // [2, 4, 6, 8]
const pares  = nums.filter(n => n % 2 === 0); // [2, 4]
const maior3 = nums.find(n => n > 3);         // 4
const total  = nums.reduce((s, n) => s + n, 0); // 10`,m:"map e filter não alteram o array original: criam um novo. Isso combina com o LWC, onde reatribuir arrays novos garante que a tela atualize. No LWC, você vai usar map para preparar os dados que chegam do Apex antes de exibir."},
{y:"mc",q:"O que aparece no console?",c:`console.log([5, 10, 15].map(n => n / 5));`,o:["[5, 10, 15]","[1, 2, 3]","3","[25, 50, 75]"],a:1,w:"map aplica a função a cada item: 5/5, 10/5 e 15/5."},
{y:"fill",q:"Selecione só as contas ativas:",c:`const ativas = contas.___(c => c.ativa);`,o:["filter","map","find","forEach"],a:["filter"],w:"filter mantém os itens em que a função retorna true."}]},
{t:"Desestruturação e spread",s:[
{y:"learn",h:"Pegando e copiando valores",p:"A desestruturação extrai propriedades em variáveis. O spread (<code>...</code>) copia arrays e objetos.",c:`const pessoa = { nome: 'Ana', idade: 30 };
const { nome, idade } = pessoa;

const copia = { ...pessoa, idade: 31 };
const lista = [...antigos, novoItem];`},
{y:"fill",q:"Crie um novo array com o item no fim:",c:`const novos = [___antigos, item];`,o:["...","**","&&","=>"],a:["..."],w:"O spread espalha os itens do array antigo dentro do novo."},
{y:"mc",q:"No LWC, por que se cria um array novo com spread em vez de usar push?",o:["push não existe no LWC","Reatribuir um array novo garante que o componente renderize de novo","Spread é mais rápido","É uma exigência do Apex"],a:1,w:"O LWC reage à reatribuição do campo. Mudanças internas num array só são observadas com @track."}]}]},
{t:"Assíncrono e módulos",d:"Promises, async/await e import",L:[
{t:"Promises e async/await",s:[
{y:"learn",h:"Esperando resultados",p:"Chamadas ao servidor levam tempo e devolvem uma <b>Promise</b>. Dentro de uma função <code>async</code>, use <code>await</code> para esperar o resultado, e <code>try/catch</code> para tratar erros.",c:`async function carregar() {
    try {
        const resp = await fetch('/api/dados');
        const dados = await resp.json();
        console.log(dados);
    } catch (erro) {
        console.error(erro);
    }
}`,m:"Uma Promise está pendente, cumprida ou rejeitada. O await pausa só aquela função, não a página inteira. No LWC, as chamadas imperativas ao Apex devolvem Promises, então async/await deixa o código parecido com o Apex síncrono."},
{y:"fill",q:"Declare a função para poder usar await:",c:`___ function buscar() {
    const r = await getDados();
}`,o:["async","await","promise","sync"],a:["async"],w:"Só dá para usar await dentro de uma função async."},
{y:"mc",q:"Como tratar um erro de uma chamada com await?",o:["Com try/catch","Com if (erro)","Não é possível","Com finally apenas"],a:0,w:"Uma Promise rejeitada vira uma exceção, que o catch captura."}]},
{t:"Módulos e classes",s:[
{y:"learn",h:"import e export",p:"Cada arquivo é um módulo. Exporte o que quer compartilhar e importe onde precisar. Todo componente LWC é uma classe exportada.",c:`import { LightningElement } from 'lwc';

export default class Ola extends LightningElement {
    nome = 'Ana';
    get saudacao() {
        return 'Olá, ' + this.nome;
    }
}`},
{y:"fill",q:"Importe a classe base do LWC:",c:`import { LightningElement } ___ 'lwc';`,o:["from","of","in","import"],a:["from"],w:"A sintaxe é import { algo } from 'módulo'."},
{y:"mc",q:"Para que servem getters (get) num componente LWC?",o:["Para calcular valores que o template exibe","Para chamar o Apex","Para criar eventos","Para declarar CSS"],a:0,w:"O template não aceita expressões; um getter calcula o valor, e o template só lê {saudacao}."}]}]}
]});
