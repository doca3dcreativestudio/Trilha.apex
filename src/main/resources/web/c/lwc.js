addTrack({id:"lwc",t:"LWC",d:"Lightning Web Components: as telas modernas da Salesforce",U:[
{t:"Estrutura",d:"Arquivos e template",L:[
{t:"Anatomia de um componente",s:[
{y:"learn",h:"Três arquivos principais",p:"Um componente é uma pasta com arquivos de mesmo nome: <code>.html</code> (template), <code>.js</code> (lógica) e <code>.js-meta.xml</code> (configuração). O CSS é opcional.",c:`<!-- olaMundo.html -->
<template>
    <p>Olá, {nome}!</p>
</template>

// olaMundo.js
import { LightningElement } from 'lwc';
export default class OlaMundo extends LightningElement {
    nome = 'Ana';
}`,m:"LWC usa padrões da web (Web Components, módulos ES, Shadow DOM), então o que você aprende vale fora da Salesforce também. A pasta usa camelCase (olaMundo), mas no HTML de outro componente o nome vira kebab-case com o prefixo c: &lt;c-ola-mundo&gt;."},
{y:"mc",q:"Como usar o componente olaMundo dentro de outro componente?",o:["<olaMundo>","<c-ola-mundo>","<lwc:olaMundo>","<c:olaMundo>"],a:1,w:"Prefixo c-, mais o nome em kebab-case. A forma c:olaMundo é do Aura."},
{y:"learn",h:"O arquivo meta.xml",p:"Define a versão da API, se o componente aparece no Lightning App Builder (<code>isExposed</code>) e onde pode ser usado (<code>targets</code>).",c:`<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>62.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__RecordPage</target>
        <target>lightning__AppPage</target>
    </targets>
</LightningComponentBundle>`},
{y:"fill",q:"Deixe o componente disponível no App Builder:",c:`<isExposed>___</isExposed>`,o:["true","yes","1","public"],a:["true"],w:"Com isExposed true e os targets certos, o componente aparece para arrastar nas páginas."}]},
{t:"Template",s:[
{y:"learn",h:"Condições e listas",p:"Use <code>lwc:if</code>, <code>lwc:elseif</code> e <code>lwc:else</code> para condições, e <code>for:each</code> para listas. Cada item da lista precisa de um <code>key</code> único.",c:`<template lwc:if={temItens}>
    <template for:each={itens} for:item="item">
        <p key={item.id}>{item.nome}</p>
    </template>
</template>
<template lwc:else>
    <p>Nada por aqui.</p>
</template>`,m:"O template não aceita expressões como {a + b} ou {!ativo}. Toda lógica fica no JavaScript, em getters. Isso mantém o HTML simples e testável. O key ajuda o LWC a atualizar só os itens que mudaram; use o Id do registro."},
{y:"mc",q:"Dá para escrever {preco * 2} no template?",o:["Sim","Não, use um getter no JavaScript"],a:1,w:"Templates LWC só leem propriedades. Crie get precoDobrado() no JS."},
{y:"mc",q:"Qual atributo é obrigatório nos itens de um for:each?",o:["id","key","index","name"],a:1,w:"O key único permite ao LWC rastrear cada item da lista."},
{y:"fill",q:"Mostre o bloco só quando mostrar for verdadeiro:",c:`<template ___={mostrar}>
    <p>Visível!</p>
</template>`,o:["lwc:if","if:show","v-if","*ngIf"],a:["lwc:if"],w:"lwc:if é a diretiva atual; if:true e if:false são a forma antiga."}]}]},
{t:"Comunicação",d:"Propriedades, eventos e ciclo de vida",L:[
{t:"Pai e filho",s:[
{y:"learn",h:"@api: do pai para o filho",p:"<code>@api</code> torna uma propriedade pública, para o componente pai passar valores.",c:`// filho: cartao.js
import { LightningElement, api } from 'lwc';
export default class Cartao extends LightningElement {
    @api titulo;
}

<!-- pai -->
<c-cartao titulo="Minhas contas"></c-cartao>`,m:"Numa página de registro, declare @api recordId e @api objectApiName: a Salesforce preenche os dois automaticamente com o registro aberto. Esse é um dos truques mais usados no dia a dia."},
{y:"fill",q:"Receba o Id do registro da página:",c:`@___ recordId;`,o:["api","track","wire","public"],a:["api"],w:"Com @api recordId, a página de registro injeta o Id."},
{y:"learn",h:"Eventos: do filho para o pai",p:"O filho avisa o pai disparando um <code>CustomEvent</code>. O pai escuta com <code>on</code> mais o nome do evento.",c:`// filho
this.dispatchEvent(new CustomEvent('selecionar', {
    detail: { id: this.contaId }
}));

<!-- pai -->
<c-item onselecionar={tratarSelecao}></c-item>

// pai.js
tratarSelecao(event) {
    console.log(event.detail.id);
}`},
{y:"mc",q:"Como o pai escuta o evento 'selecionar'?",o:["onselecionar={handler}","on-selecionar={handler}","(selecionar)={handler}","@selecionar={handler}"],a:0,w:"O atributo é on mais o nome do evento, tudo minúsculo."},
{y:"mc",q:"O filho deve alterar um valor recebido por @api?",o:["Sim, à vontade","Não: o dono do dado é o pai, e o filho pede a mudança por evento"],a:1,w:"O fluxo é: dados descem por propriedades, avisos sobem por eventos."}]},
{t:"Reatividade e ciclo de vida",s:[
{y:"learn",h:"Reatividade",p:"Todo campo da classe é reativo: ao reatribuir, o template atualiza. Para observar mudanças <b>dentro</b> de um objeto ou array sem reatribuir, use <code>@track</code>. Na prática, reatribuir é mais simples.",c:`this.itens = [...this.itens, novo]; // atualiza a tela
this.filtro = { ...this.filtro, ativo: true };`},
{y:"learn",h:"Hooks do ciclo de vida",p:"<code>constructor</code> (criação), <code>connectedCallback</code> (entrou na página, bom para carregar dados), <code>renderedCallback</code> (após cada renderização), <code>disconnectedCallback</code> (saiu, bom para limpar) e <code>errorCallback</code> (erro em um filho).",c:`connectedCallback() {
    this.carregar();
}
disconnectedCallback() {
    clearInterval(this.timer);
}`,m:"Cuidado com o renderedCallback: ele roda depois de toda renderização. Se você mudar um campo reativo dentro dele, provoca outra renderização e pode criar um laço infinito. Use uma flag, como this.jaRenderizou, para rodar só uma vez."},
{y:"mc",q:"Qual hook é o mais indicado para carregar dados quando o componente aparece?",o:["constructor","connectedCallback","renderedCallback","disconnectedCallback"],a:1,w:"No connectedCallback, as propriedades @api já chegaram, e o componente está na página."},
{y:"mc",q:"Qual o risco de alterar um campo reativo no renderedCallback?",o:["Nenhum","Causar renderizações em laço","O componente some","Erro de compilação"],a:1,w:"Cada mudança gera nova renderização, que chama o renderedCallback de novo."}]}]},
{t:"Dados",d:"Apex, wire e Lightning Data Service",L:[
{t:"Chamando o Apex",s:[
{y:"learn",h:"@wire com Apex",p:"Marque o método Apex com <code>@AuraEnabled(cacheable=true)</code>. No JS, importe o método e use <code>@wire</code>. O <code>$</code> torna o parâmetro reativo.",c:`// ContaController.cls
public with sharing class ContaController {
    @AuraEnabled(cacheable=true)
    public static List<Account> buscar(String termo) {
        String filtro = '%' + termo + '%';
        return [SELECT Id, Name FROM Account WHERE Name LIKE :filtro WITH USER_MODE LIMIT 20];
    }
}

// lista.js
import buscar from '@salesforce/apex/ContaController.buscar';
export default class Lista extends LightningElement {
    termo = '';
    @wire(buscar, { termo: '$termo' }) contas; // { data, error }
}`,m:"O resultado do wire chega em <code>contas.data</code> ou <code>contas.error</code>. Como é reativo, ao mudar this.termo o wire busca de novo sozinho. O cacheable=true guarda o resultado no navegador, o que deixa o app rápido, mas exige que o método só leia dados."},
{y:"mc",q:"O que o $ em '$termo' faz?",o:["Converte em moeda","Torna o parâmetro reativo: o wire busca de novo quando termo muda","Marca como obrigatório","Escapa o texto"],a:1,w:"Sem o $, o valor seria passado só uma vez, como texto fixo."},
{y:"fill",q:"Permita o uso com @wire:",c:`@AuraEnabled(___=true)
public static List<Account> buscar() {}`,o:["cacheable","wire","reactive","readonly"],a:["cacheable"],w:"@wire exige métodos cacheable=true."},
{y:"learn",h:"Chamada imperativa",p:"Para salvar dados (DML) ou chamar em resposta a um clique, chame o método como uma Promise.",c:`import salvar from '@salesforce/apex/ContaController.salvar';

async tratarClique() {
    try {
        await salvar({ conta: this.conta });
    } catch (e) {
        this.erro = e.body.message;
    }
}`},
{y:"mc",q:"Um método com cacheable=true pode fazer DML?",o:["Sim","Não"],a:1,w:"Métodos cacheáveis só leem. Para gravar, use um método sem cacheable e chame de forma imperativa."}]},
{t:"Data Service e UX",s:[
{y:"learn",h:"Lightning Data Service",p:"Para ler e editar um registro sem escrever Apex, use os componentes base ou os adaptadores de <code>lightning/uiRecordApi</code>.",c:`<lightning-record-form
    record-id={recordId}
    object-api-name="Account"
    fields={campos}
    mode="view">
</lightning-record-form>`,m:"O LDS respeita FLS e compartilhamento automaticamente e compartilha o cache entre componentes: se um componente edita o registro, os outros veem a mudança sem recarregar. Antes de escrever Apex para um CRUD simples, veja se o LDS resolve."},
{y:"mc",q:"Qual é uma vantagem do Lightning Data Service?",o:["Permite consultas SOQL complexas","Dispensa Apex, respeita a segurança e compartilha o cache","Ignora a FLS para ser mais rápido","Funciona sem login"],a:1,w:"Para operações de registro único, o LDS é o caminho recomendado."},
{y:"learn",h:"Avisos com toast",p:"Mostre mensagens com <code>ShowToastEvent</code>.",c:`import { ShowToastEvent } from 'lightning/platformShowToastEvent';

this.dispatchEvent(new ShowToastEvent({
    title: 'Salvo',
    message: 'Conta atualizada',
    variant: 'success'
}));`},
{y:"fill",q:"Toast verde de sucesso:",c:`variant: '___'`,o:["success","ok","green","done"],a:["success"],w:"As variantes são info, success, warning e error."},
{y:"mc",q:"Os componentes base prontos da Salesforce começam com:",o:["c-","lightning-","slds-","sf-"],a:1,w:"Como lightning-button, lightning-input e lightning-datatable. Já o slds- é o prefixo das classes CSS do design system."}]}]}
]});
