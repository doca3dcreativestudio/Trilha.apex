addTrack({id:"agentforce",t:"Agentforce e IA",d:"Agentes de IA na Salesforce",U:[
{t:"Agentes",d:"Conceitos e desenvolvimento",L:[
{t:"O que é um agente",s:[
{y:"learn",h:"Peças de um agente",p:"Um agente do Agentforce entende pedidos em linguagem natural e executa tarefas. Ele é formado por <b>tópicos</b> (assuntos que sabe tratar, cada um com instruções), <b>ações</b> (o que ele faz: Flow, Apex, prompt template ou API) e um <b>motor de raciocínio</b>, que escolhe o tópico e as ações certas.",m:"Pense num atendente novo: os tópicos são as áreas em que ele foi treinado, as instruções são o manual de cada área e as ações são os sistemas que ele pode usar. O raciocínio decide, a cada mensagem, o que fazer. Como desenvolvedor, seu papel principal é criar boas ações e escrever descrições claras."},
{y:"mc",q:"O que define os assuntos que um agente sabe tratar?",o:["Tópicos","Perfis","Relatórios","Page layouts"],a:0,w:"Cada tópico agrupa instruções e ações sobre um assunto, como pedidos ou trocas."},
{y:"mc",q:"Qual destes pode ser uma ação de agente?",o:["Um Flow autolaunched","Um método Apex @InvocableMethod","Um prompt template","Todas as anteriores"],a:3,w:"Ações reutilizam automações que você já conhece."},
{y:"learn",h:"Einstein Trust Layer",p:"A camada de confiança protege os dados ao usar modelos de linguagem: mascara dados sensíveis, mantém retenção zero de dados com os provedores de LLM, detecta conteúdo tóxico e registra auditoria."},
{y:"mc",q:"Qual é o papel da Einstein Trust Layer?",o:["Aumentar governor limits","Proteger dados e dar segurança no uso de IA","Criar relatórios","Implantar código"],a:1,w:"Ela fica entre a Salesforce e o modelo de IA, aplicando proteções."}]},
{t:"Apex para agentes",s:[
{y:"learn",h:"Ações em Apex",p:"Um método <code>@InvocableMethod</code> vira uma ação. Use <code>@InvocableVariable</code> para entradas e saídas, e capriche no <b>label</b> e na <b>description</b>: o agente as lê para decidir quando chamar a ação.",c:`public class ConsultarPedido {
    public class Entrada {
        @InvocableVariable(required=true description='Número do pedido')
        public String numero;
    }
    public class Saida {
        @InvocableVariable(description='Status atual do pedido')
        public String status;
    }
    @InvocableMethod(label='Consultar status do pedido'
        description='Retorna o status de um pedido a partir do número')
    public static List<Saida> executar(List<Entrada> entradas) {
        List<Saida> r = new List<Saida>();
        for (Entrada e : entradas) {
            Saida s = new Saida();
            s.status = [SELECT Status__c FROM Pedido__c
                        WHERE Name = :e.numero LIMIT 1].Status__c;
            r.add(s);
        }
        return r;
    }
}`,m:"O exemplo tem uma consulta dentro do laço só para ficar curto. Num código real, bulkifique como você aprendeu. Lembre também que a consulta lança QueryException se o pedido não existir: trate esse caso e devolva uma mensagem útil, porque o agente vai repassá-la ao usuário."},
{y:"mc",q:"Por que caprichar na description da ação?",o:["Só para documentação","O agente usa label e description para escolher a ação certa","Para passar na cobertura de testes","Não faz diferença"],a:1,w:"Descrições vagas fazem o agente chamar a ação errada, ou não chamá-la."},
{y:"fill",q:"Marque a propriedade como entrada da ação:",c:`@Invocable___(description='Número do pedido')
public String numero;`,o:["Variable","Method","Input","Param"],a:["Variable"],w:"@InvocableVariable marca entradas e saídas; @InvocableMethod marca o método."},
{y:"learn",h:"Prompt Builder e grounding",p:"No <b>Prompt Builder</b> você cria modelos de prompt com campos do registro (merge fields), usados em ações e Flows. <b>Grounding</b> é ancorar a resposta da IA nos dados da empresa, por exemplo com o Data Cloud, para ela ser precisa e atual."},
{y:"mc",q:"Como se chama ancorar as respostas da IA em dados reais da empresa?",o:["Grounding","Caching","Hashing","Mocking"],a:0,w:"Com grounding, o modelo responde com base nos seus dados, e não só no que aprendeu no treinamento."}]}]}
]});
