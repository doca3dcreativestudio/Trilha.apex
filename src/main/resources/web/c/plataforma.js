addTrack({id:"plataforma",t:"Plataforma",d:"Modelo de dados, segurança, automação e ambientes",U:[
{t:"Modelo de dados",d:"Objetos, campos e relacionamentos",L:[
{t:"Objetos e campos",s:[
{y:"learn",h:"Tudo começa nos objetos",p:"Na Salesforce, os dados ficam em <b>objetos</b>, que funcionam como tabelas. Há objetos padrão, como <code>Account</code>, <code>Contact</code>, <code>Opportunity</code>, <code>Lead</code> e <code>Case</code>, e objetos personalizados, cujo nome de API termina em <code>__c</code>.",c:`Account          // objeto padrão
Imovel__c        // objeto personalizado
Imovel__c.Valor__c // campo personalizado`,m:"Cada objeto e cada campo têm um <b>rótulo</b> (label), que o usuário vê, e um <b>nome de API</b>, que o código usa. O rótulo pode mudar à vontade; o nome de API deve ficar estável, porque Apex, Flows e integrações dependem dele. Campos personalizados também terminam em __c, mesmo dentro de objetos padrão, como Account.Segmento__c."},
{y:"mc",q:"Como termina o nome de API de um objeto personalizado?",o:["__c","__r","_obj","__x"],a:0,w:"Objetos e campos personalizados terminam em __c. O sufixo __r aparece ao navegar por relacionamentos no SOQL."},
{y:"learn",h:"Tipos de campo",p:"Os mais comuns: Text, Number, Currency, Percent, Date, Date/Time, Checkbox, Picklist (lista de valores), Email, Phone, Formula, Lookup, Master-Detail e Roll-Up Summary.",m:"Escolher bem o tipo evita retrabalho. Use Currency para dinheiro, porque ele respeita a moeda da org. Use Picklist quando os valores forem fixos, para padronizar relatórios. Formula é calculado na leitura e não ocupa espaço de dados. Roll-Up Summary agrega registros filhos, mas só existe em relacionamentos Master-Detail."},
{y:"mc",q:"Qual tipo de campo oferece uma lista fixa de valores para escolher?",o:["Text","Picklist","Lookup","Formula"],a:1,w:"Picklist padroniza os valores, o que melhora a qualidade dos dados e os relatórios."},
{y:"fill",q:"Consulte o objeto personalizado Imovel:",c:`List<Imovel__c> lista = [SELECT Id FROM Imovel___];`,o:["__c","__r","_c","__e"],a:["__c"],w:"No SOQL, o objeto é referenciado pelo nome de API completo, com __c."}]},
{t:"Relacionamentos",s:[
{y:"learn",h:"Lookup x Master-Detail",p:"<b>Lookup</b> é um vínculo fraco: o pai é opcional e, se ele for apagado, o filho continua existindo. <b>Master-Detail</b> é um vínculo forte: o filho herda o dono e o compartilhamento do pai, é apagado junto com ele e permite campos Roll-Up Summary.",m:"Use Master-Detail quando o filho não faz sentido sem o pai, como itens de um pedido. Use Lookup quando o vínculo é opcional ou o filho tem vida própria, como um contato que pode mudar de conta. Um objeto pode ter até dois relacionamentos Master-Detail. Para muitos-para-muitos, crie um <b>objeto de junção</b> com dois Master-Detail."},
{y:"mc",q:"Qual relacionamento permite criar um campo Roll-Up Summary no pai?",o:["Lookup","Master-Detail","Hierárquico","Qualquer um"],a:1,w:"Roll-Up Summary (COUNT, SUM, MIN, MAX) só funciona em relacionamentos Master-Detail."},
{y:"mc",q:"Como modelar um relacionamento muitos-para-muitos?",o:["Um campo Lookup em cada objeto","Um objeto de junção com dois Master-Detail","Um campo Picklist múltiplo","Não é possível na Salesforce"],a:1,w:"O objeto de junção, como Matricula__c ligando Aluno__c e Curso__c, conecta os dois lados."},
{y:"learn",h:"Relacionamentos no SOQL",p:"Em relacionamentos personalizados, troque <code>__c</code> por <code>__r</code> para navegar até o pai.",c:`SELECT Name, Imovel__r.Cidade__c
FROM Visita__c
WHERE Imovel__r.Valor__c > 500000`},
{y:"fill",q:"Navegue da visita até a cidade do imóvel:",c:`SELECT Name, Imovel___.Cidade__c FROM Visita__c`,o:["__r","__c","__x","."],a:["__r"],w:"Imovel__c é o campo de Id; Imovel__r é o relacionamento, que dá acesso aos campos do pai."}]}]},
{t:"Segurança e acesso",d:"Quem vê o quê",L:[
{t:"Camadas de acesso",s:[
{y:"learn",h:"As quatro camadas",p:"O acesso é controlado em camadas: <b>org</b> (login, IP, horário), <b>objeto</b> (criar, ler, editar e apagar, via Perfil e Permission Set), <b>campo</b> (Field-Level Security) e <b>registro</b> (OWD, hierarquia de papéis, regras de compartilhamento e compartilhamento manual).",m:"Pense em portas, uma depois da outra. Primeiro, o usuário precisa entrar na org. Depois, ter permissão no objeto. Depois, ver o campo. Por último, ter acesso àquele registro específico. Se qualquer porta estiver fechada, ele não vê o dado."},
{y:"mc",q:"O que controla se um usuário pode ver um campo específico?",o:["OWD","Field-Level Security","Hierarquia de papéis","Page Layout"],a:1,w:"A FLS controla a visibilidade e a edição de cada campo. Page Layout só organiza a tela e não é segurança."},
{y:"learn",h:"OWD fecha, o resto abre",p:"O <b>Org-Wide Default</b> define o acesso base de cada objeto: Private, Public Read Only ou Public Read/Write. A hierarquia de papéis, as regras de compartilhamento e o compartilhamento manual só <b>ampliam</b> esse acesso.",m:"Por isso, comece pelo usuário mais restrito: o OWD deve refletir quem menos precisa ver. Depois, abra o acesso para quem precisa. Não existe regra de compartilhamento que tire acesso abaixo do OWD."},
{y:"mc",q:"Uma regra de compartilhamento pode restringir o acesso abaixo do OWD?",o:["Sim","Não, regras só ampliam o acesso"],a:1,w:"O modelo de compartilhamento é aditivo: o OWD é o piso, e as regras só abrem mais acesso."},
{y:"mc",q:"Qual é a prática recomendada hoje para dar permissões?",o:["Criar um perfil para cada pessoa","Perfil mínimo e permissões em Permission Sets","Dar Modify All Data a todos","Usar só page layouts"],a:1,w:"A Salesforce recomenda perfis enxutos e Permission Sets ou Permission Set Groups, que são mais flexíveis e reutilizáveis."}]},
{t:"Segurança no código",s:[
{y:"learn",h:"Modo de sistema x modo de usuário",p:"Por padrão, o Apex roda em <b>modo de sistema</b>: ignora as permissões de objeto e campo do usuário. Para respeitá-las, use <code>WITH USER_MODE</code> no SOQL e <code>as user</code> no DML.",c:`List<Account> contas = [
    SELECT Name, AnnualRevenue FROM Account
    WITH USER_MODE
];
insert as user novaConta;`,m:"<code>with sharing</code> trata só do compartilhamento de <b>registros</b>. O modo de usuário também aplica a permissão de objeto e a FLS. Em telas de LWC e em APIs expostas, prefira o modo de usuário, para não mostrar dados que a pessoa não deveria ver."},
{y:"mc",q:"Por padrão, o Apex respeita a Field-Level Security do usuário?",o:["Sim, sempre","Não, ele roda em modo de sistema"],a:1,w:"Você precisa pedir explicitamente: WITH USER_MODE, as user ou Security.stripInaccessible."},
{y:"fill",q:"Faça a consulta respeitar as permissões do usuário:",c:`[SELECT Name FROM Account WITH ___]`,o:["USER_MODE","SHARING","SECURITY","ADMIN"],a:["USER_MODE"],w:"WITH USER_MODE aplica permissões de objeto, FLS e compartilhamento."}]}]},
{t:"Automação sem código",d:"Flow, validações e fórmulas",L:[
{t:"Flow",s:[
{y:"learn",h:"Flow Builder",p:"Flow é a ferramenta de automação declarativa da Salesforce. Os principais tipos são <b>Record-Triggered</b> (quando um registro é salvo), <b>Screen Flow</b> (telas para o usuário), <b>Schedule-Triggered</b> (agendado), <b>Autolaunched</b> (chamado por outro processo) e <b>Platform Event-Triggered</b>.",m:"Workflow Rules e Process Builder estão descontinuados, e a Salesforce recomenda migrar tudo para Flow. Como desenvolvedor, você vai ler, criar e depurar Flows o tempo todo, e decidir quando vale trocar por Apex."},
{y:"mc",q:"Qual tipo de Flow roda quando um registro é criado ou atualizado?",o:["Screen Flow","Record-Triggered Flow","Schedule-Triggered Flow","Autolaunched sem gatilho"],a:1,w:"Record-Triggered Flow é o equivalente declarativo de um trigger."},
{y:"mc",q:"Num Record-Triggered Flow, qual opção é mais rápida para atualizar campos do próprio registro?",o:["Fast Field Updates (antes de salvar)","Actions and Related Records (depois de salvar)","Screen Flow","Um Flow agendado"],a:0,w:"Antes de salvar não há DML extra, como num trigger before. É muito mais rápido."},
{y:"learn",h:"Flow chamando Apex",p:"Quando o Flow não basta, crie um método Apex com <code>@InvocableMethod</code>. Ele recebe e devolve listas, para funcionar em lote.",c:`public class CalcularDesconto {
    @InvocableMethod(label='Calcular desconto')
    public static List<Decimal> calcular(List<Decimal> valores) {
        List<Decimal> r = new List<Decimal>();
        for (Decimal v : valores) {
            r.add(v * 0.9);
        }
        return r;
    }
}`,m:"Regra prática: use Flow para lógica simples e de fácil manutenção por administradores. Use Apex para lógica complexa, alto volume, integrações ou quando precisar de testes automatizados robustos. Os dois convivem bem."},
{y:"mc",q:"Qual anotação deixa um método Apex disponível no Flow?",o:["@AuraEnabled","@InvocableMethod","@future","@RemoteAction"],a:1,w:"@InvocableMethod expõe o método como ação no Flow e também no Agentforce."}]},
{t:"Validações e fórmulas",s:[
{y:"learn",h:"Regras de validação",p:"Uma validation rule é uma fórmula: se ela der <b>TRUE</b>, o salvamento é bloqueado e a mensagem de erro aparece.",c:`AND(
    ISPICKVAL(StageName, 'Closed Won'),
    Amount <= 0
)`,m:"Leia a fórmula como 'quando é que está errado?'. No exemplo, está errado fechar uma oportunidade como ganha com valor zero ou negativo. As validações rodam também para dados vindos do Apex e de APIs, então seus testes precisam criar dados válidos."},
{y:"mc",q:"Uma validation rule bloqueia o salvamento quando a fórmula retorna:",o:["TRUE","FALSE","NULL","Um texto"],a:0,w:"TRUE significa que o erro aconteceu."},
{y:"fill",q:"Compare um campo picklist em fórmula:",c:`___(StageName, 'Closed Won')`,o:["ISPICKVAL","EQUALS","PICK","CONTAINS"],a:["ISPICKVAL"],w:"Picklists não são comparados com =; use ISPICKVAL ou TEXT()."},
{y:"learn",h:"Campos fórmula e Roll-Up",p:"<b>Formula</b> calcula o valor na hora da leitura e é somente leitura. <b>Roll-Up Summary</b> agrega filhos de um Master-Detail com COUNT, SUM, MIN ou MAX.",c:`// Campo fórmula Valor_Com_Imposto__c
Amount * 1.1`},
{y:"mc",q:"O usuário pode editar um campo fórmula?",o:["Sim","Não, ele é calculado e somente leitura"],a:1,w:"Para um valor editável calculado por padrão, use um Flow ou um valor padrão (default value)."}]}]},
{t:"Ambientes",d:"Orgs, sandboxes e metadados",L:[
{t:"Orgs e sandboxes",s:[
{y:"learn",h:"Onde desenvolver",p:"Nunca desenvolva direto em produção. Use <b>sandboxes</b>: Developer e Developer Pro (só metadados), Partial Copy (metadados e uma amostra de dados) e Full (cópia completa). Para estudar, crie uma <b>Developer Edition</b> gratuita.",m:"Também existem <b>scratch orgs</b>: orgs temporárias criadas pela CLI a partir de um arquivo de definição, ótimas para desenvolvimento orientado a código-fonte e CI. Elas expiram em poucos dias, e isso é intencional."},
{y:"mc",q:"Qual sandbox copia todos os dados de produção?",o:["Developer","Developer Pro","Partial Copy","Full"],a:3,w:"A Full copia tudo e serve para testes de desempenho e homologação final."},
{y:"mc",q:"Dá para criar ou editar uma classe Apex direto em produção?",o:["Sim, pelo Developer Console","Não, é preciso implantar de outra org, com testes"],a:1,w:"Em produção, o Apex só entra por implantação, com testes rodando e pelo menos 75% de cobertura."},
{y:"mc",q:"Um campo novo, criado em Setup, é:",o:["Dado","Metadado"],a:1,w:"Metadado é a configuração (objetos, campos, classes, flows); dado é o conteúdo dos registros."}]}]}
]});
