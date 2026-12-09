// Gerador de exercícios: cria questões novas a cada vez, com números e nomes sorteados.
// Usado no "Treino infinito" da aba Praticar.
(function () {
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const P=a=>a[Math.floor(Math.random()*a.length)];
function mc(q,c,certa,erradas,w,tema){
  const op=[String(certa)];
  for(const e of erradas){const s=String(e);if(!op.includes(s))op.push(s);if(op.length===4)break}
  let k=1;while(op.length<4&&!isNaN(Number(certa))){const s=String(Number(certa)+k*(k%2?1:-1)*3);if(!op.includes(s))op.push(s);k++}
  return {y:"mc",q,c,o:op,a:0,w,_gen:1,_tema:tema};
}
const NOMES=["Ana","Bia","Caio","Davi","Eva","Gil","Iara","Leo","Malu","Rui"];
const FRUTAS=["maçã","banana","uva","pera","manga","kiwi","limão","caju"];
window.GEN=[
// divisão inteira
()=>{const b=R(2,6),a=R(b+1,40);return mc("O que aparece no log?",`Integer a = ${a};\nInteger b = ${b};\nSystem.debug(a / b);`,Math.floor(a/b),[(a/b).toFixed(1).replace(/\.0$/,".5"),Math.ceil(a/b)+(a%b?0:1),a%b],`Integer dividido por Integer descarta a parte decimal: ${a} / ${b} = ${Math.floor(a/b)}.`,"Operadores")},
// resto
()=>{const b=R(2,7),a=R(b+1,50);return mc("O que aparece no log?",`System.debug(Math.mod(${a}, ${b}));`,a%b,[Math.floor(a/b),b-(a%b)||b+1,a%b+1],`Math.mod dá o resto da divisão: ${a} dividido por ${b} sobra ${a%b}.`,"Operadores")},
// atribuições em sequência
()=>{let x=R(1,9);const m=R(2,4),s=R(1,9),d=R(1,5);const r=(x*m+s)-d;return mc("Faça o teste de mesa. O que aparece no log?",`Integer x = ${x};\nx = x * ${m};\nx = x + ${s};\nx = x - ${d};\nSystem.debug(x);`,r,[x*m+s,x*m-d,(x+s)*m-d],`${x} × ${m} = ${x*m}; + ${s} = ${x*m+s}; - ${d} = ${r}.`,"Variáveis")},
// soma em laço
()=>{const a=R(1,4),b=R(a+2,a+6);let t=0;for(let i=a;i<=b;i++)t+=i;return mc("O que aparece no log?",`Integer total = 0;\nfor (Integer i = ${a}; i <= ${b}; i++) {\n    total += i;\n}\nSystem.debug(total);`,t,[t-b,t+b+1,b-a+1],`Soma de ${a} até ${b}: ${t}.`,"Laços")},
// quantas voltas
()=>{const a=R(0,3),b=R(a+3,a+9),p=P([1,2,3]);let n=0;for(let i=a;i<b;i+=p)n++;return mc("Quantas vezes o System.debug é executado?",`for (Integer i = ${a}; i < ${b}; i += ${p}) {\n    System.debug(i);\n}`,n,[n+1,n-1,b-a],`i começa em ${a}, soma ${p} a cada volta e para quando chega a ${b} ou mais: ${n} voltas.`,"Laços")},
// while contando
()=>{const ini=R(10,40),d=P([3,4,5,7]);let i=ini,n=0;while(i>0){i-=d;n++}return mc("Quantas vezes o laço roda?",`Integer i = ${ini};\nwhile (i > 0) {\n    i = i - ${d};\n}`,n,[n+1,n-1,Math.floor(ini/d)+2],`De ${ini}, tirando ${d} até ficar 0 ou menos, são ${n} voltas.`,"Laços")},
// índice de lista
()=>{const l=[...FRUTAS].sort(()=>Math.random()-.5).slice(0,4),k=R(0,3);return mc("O que aparece no log?",`List<String> f = new List<String>{${l.map(x=>"'"+x+"'").join(", ")}};\nSystem.debug(f[${k}]);`,l[k],[l[(k+1)%4],l[(k+3)%4],l[(k+2)%4]],`A contagem começa em 0: a posição ${k} é '${l[k]}'.`,"Listas")},
// tamanho depois de add/remove
()=>{const n=R(2,5),add=R(1,3),rem=R(0,1);const r=n+add-rem;const ini=Array.from({length:n},(_,i)=>i+1).join(", ");return mc("O que aparece no log?",`List<Integer> l = new List<Integer>{${ini}};\n${Array.from({length:add},(_,i)=>`l.add(${n+i+1});`).join("\n")}${rem?"\nl.remove(0);":""}\nSystem.debug(l.size());`,r,[n,r+1,n+add],`Começa com ${n}, adiciona ${add}${rem?" e remove 1":""}: ${r}.`,"Listas")},
// set com repetidos
()=>{const base=FRUTAS.slice(0,R(2,4));const extra=base.slice(0,R(1,base.length));const all=[...base,...extra].sort(()=>Math.random()-.5);return mc("O que aparece no log?",`Set<String> s = new Set<String>{${all.map(x=>"'"+x+"'").join(", ")}};\nSystem.debug(s.size());`,base.length,[all.length,base.length+1,extra.length],`O Set guarda cada valor uma vez só: ${base.length} diferentes.`,"Coleções")},
// map sobrescreve
()=>{const k=P(FRUTAS),v1=R(1,20),v2=R(21,60);return mc("O que aparece no log?",`Map<String, Integer> m = new Map<String, Integer>();\nm.put('${k}', ${v1});\nm.put('${k}', ${v2});\nSystem.debug(m.get('${k}'));`,v2,[v1,v1+v2,"null"],`O segundo put na mesma chave substitui o valor: ${v2}.`,"Coleções")},
// concatenação
()=>{const n=P(NOMES),k=R(2,9);return mc("O que aparece no log?",`String nome = '${n}';\nInteger nivel = ${k};\nSystem.debug(nome + ' nível ' + nivel);`,`${n} nível ${k}`,[`${n}nível${k}`,`nome nível nivel`,`Erro`],`O + cola os textos, e o número vira texto.`,"Textos")},
// tamanho de texto
()=>{const w=P(["Apex","Trigger","Salesforce","Flow","Batch","Lightning","SOQL"]);return mc("O que aparece no log?",`System.debug('${w}'.length());`,w.length,[w.length+1,w.length-1,w.length*2],`'${w}' tem ${w.length} letras.`,"Textos")},
// lógica booleana
()=>{const a=R(1,9),b=R(1,9),c=R(1,9),d=R(1,9);const op=P(["&&","||"]);const r=op==="&&"?(a>b&&c<d):(a>b||c<d);return mc("Qual é o resultado?",`Boolean r = (${a} > ${b}) ${op} (${c} < ${d});\nSystem.debug(r);`,String(r),[String(!r)],`${a} > ${b} é ${a>b}; ${c} < ${d} é ${c<d}. Com ${op}, o resultado é ${r}.`,"Lógica")},
// if/else if
()=>{const p=R(40,100);const r=p>=90?"A":p>=70?"B":p>=50?"C":"D";return mc("O que aparece no log?",`Integer pontos = ${p};\nif (pontos >= 90) {\n    System.debug('A');\n} else if (pontos >= 70) {\n    System.debug('B');\n} else if (pontos >= 50) {\n    System.debug('C');\n} else {\n    System.debug('D');\n}`,r,["A","B","C","D"].filter(x=>x!==r),`Com ${p} pontos, a primeira condição verdadeira leva a '${r}'.`,"Decisões")},
// ternário
()=>{const e=R(1,40),lim=R(5,30);const r=e>=lim?"sim":"não";return mc("O que aparece no log?",`Integer estoque = ${e};\nString pedir = estoque < ${lim} ? 'sim' : 'não';\nSystem.debug(pedir);`,e<lim?"sim":"não",[e<lim?"não":"sim"],`${e} < ${lim} é ${e<lim}. O ? escolhe o primeiro valor se for verdade e o segundo se for falso.`,"Decisões")},
// limites SOQL em laço
()=>{const n=P([5,20,50,120,150,200]);return mc(`Com ${n} contatos na lista, quantas consultas SOQL este código faz?`,`for (Contact c : contatos) {\n    Account a = [SELECT Name FROM Account WHERE Id = :c.AccountId];\n}`,n,[1,n+1,Math.ceil(n/200)],`Uma consulta por volta: ${n}.${n>100?" Passa do limite de 100 e dá erro!":""}`,"Bulkificação")}
];
window.genQuestoes=n=>Array.from({length:n},()=>P(window.GEN)());
})();
