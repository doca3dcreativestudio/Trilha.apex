addTrack({id:"integracao",t:"Integrações",d:"APIs, callouts e eventos",U:[
{t:"APIs REST",d:"Conversando com outros sistemas",L:[
{t:"HTTP básico",s:[
{y:"learn",h:"Verbos e status",p:"APIs REST usam verbos HTTP: <b>GET</b> (ler), <b>POST</b> (criar), <b>PUT/PATCH</b> (atualizar) e <b>DELETE</b> (apagar). As respostas trazem um status: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found e 500 Internal Server Error.",m:"Os status seguem famílias: 2xx deu certo, 4xx o erro foi de quem chamou (dados errados, falta de login, recurso inexistente) e 5xx o erro foi do servidor. Quase sempre os dados trafegam em JSON."},
{y:"mc",q:"Qual verbo HTTP cria um novo recurso?",o:["GET","POST","DELETE","HEAD"],a:1,w:"POST envia dados para criar algo. GET só lê."},
{y:"mc",q:"O status 401 indica:",o:["Sucesso","Não autenticado","Recurso não encontrado","Erro no servidor"],a:1,w:"401 Unauthorized: falta autenticação ou ela é inválida. Recurso não encontrado é 404."}]},
{t:"Callouts em Apex",s:[
{y:"learn",h:"Fazendo uma requisição",p:"Use <code>HttpRequest</code>, <code>Http</code> e <code>HttpResponse</code>. O exemplo consulta um CEP na API pública ViaCEP por meio de uma Named Credential.",c:`HttpRequest req = new HttpRequest();
req.setEndpoint('callout:ViaCEP/ws/01001000/json/');
req.setMethod('GET');
HttpResponse res = new Http().send(req);

if (res.getStatusCode() == 200) {
    Map<String, Object> dados =
        (Map<String, Object>) JSON.deserializeUntyped(res.getBody());
    System.debug(dados.get('logradouro'));
}`,m:"A <b>Named Credential</b> guarda a URL base e a autenticação fora do código: o endpoint começa com callout:NomeDaCredencial. Assim, nada de senha no Apex, e trocar de ambiente fica fácil. Sem Named Credential, a URL precisa estar em Remote Site Settings."},
{y:"fill",q:"Use a Named Credential MinhaAPI:",c:`req.setEndpoint('___:MinhaAPI/clientes');`,o:["callout","named","https","api"],a:["callout"],w:"O prefixo callout: diz ao Apex para usar a Named Credential."},
{y:"fill",q:"Converta o JSON numa classe Apex:",c:`Endereco e = (Endereco) JSON.___(res.getBody(), Endereco.class);`,o:["deserialize","parse","decode","read"],a:["deserialize"],w:"JSON.deserialize converte texto em objeto tipado; JSON.serialize faz o inverso."},
{y:"mc",q:"Dá para fazer um callout depois de um DML na mesma transação?",o:["Sim","Não: dá o erro 'You have uncommitted work pending'"],a:1,w:"Faça o callout antes do DML ou mova-o para um processo assíncrono."},
{y:"mc",q:"Como fazer um callout a partir de um trigger?",o:["Diretamente no trigger","Via @future(callout=true) ou Queueable com Database.AllowsCallouts","Não é possível de jeito nenhum","Com System.debug"],a:1,w:"Triggers não permitem callouts síncronos, então delegue para o assíncrono."}]}]},
{t:"Expondo e testando",d:"Apex REST, mocks e eventos",L:[
{t:"Apex REST",s:[
{y:"learn",h:"Sua própria API",p:"Com <code>@RestResource</code>, uma classe vira um endpoint em <code>/services/apexrest/</code>.",c:`@RestResource(urlMapping='/pedidos/*')
global with sharing class PedidoApi {
    @HttpGet
    global static Pedido__c buscar() {
        String id = RestContext.request.requestURI.substringAfterLast('/');
        return [SELECT Id, Name FROM Pedido__c WHERE Id = :id];
    }
    @HttpPost
    global static Id criar(String nome) {
        Pedido__c p = new Pedido__c(Name = nome);
        insert p;
        return p.Id;
    }
}`},
{y:"mc",q:"Qual modificador de acesso a classe @RestResource exige?",o:["public","private","global","protected"],a:2,w:"A classe e os métodos expostos precisam ser global."},
{y:"fill",q:"Exponha o método para requisições POST:",c:`@Http___
global static Id criar(String nome) {}`,o:["Post","Create","Insert","Send"],a:["Post"],w:"As anotações são @HttpGet, @HttpPost, @HttpPut, @HttpPatch e @HttpDelete."},
{y:"mc",q:"Em que caminho ficam as APIs Apex REST?",o:["/services/data/","/services/apexrest/","/apex/rest/","/api/apex/"],a:1,w:"/services/data/ é a REST API padrão da Salesforce; /services/apexrest/ é a das suas classes."}]},
{t:"Mocks e eventos",s:[
{y:"learn",h:"Testando callouts",p:"Testes não fazem chamadas reais. Implemente <code>HttpCalloutMock</code> e registre o mock com <code>Test.setMock</code>.",c:`@isTest
global class CepMock implements HttpCalloutMock {
    global HttpResponse respond(HttpRequest req) {
        HttpResponse r = new HttpResponse();
        r.setStatusCode(200);
        r.setBody('{"localidade":"São Paulo"}');
        return r;
    }
}

Test.setMock(HttpCalloutMock.class, new CepMock());`},
{y:"fill",q:"Registre o mock no teste:",c:`Test.___(HttpCalloutMock.class, new CepMock());`,o:["setMock","mock","useMock","fake"],a:["setMock"],w:"Test.setMock faz todo callout do teste receber a resposta do mock."},
{y:"mc",q:"O que acontece se um teste tentar um callout real?",o:["Funciona normalmente","O teste falha com erro","O callout é ignorado","Faz o callout em produção"],a:1,w:"Métodos de teste não suportam callouts reais. É preciso usar um mock."},
{y:"learn",h:"Platform Events",p:"Mensagens no estilo publicar/assinar. O objeto de evento termina em <code>__e</code>. Quem assina pode ser um trigger, um Flow, um LWC ou um sistema externo.",c:`EventBus.publish(new Pedido_Criado__e(
    Pedido_Id__c = pedido.Id
));`,m:"Eventos desacoplam os sistemas: quem publica não precisa saber quem escuta. O <b>Change Data Capture</b> é parecido, mas publica automaticamente cada criação, alteração ou exclusão de registros, sem código, para manter sistemas externos sincronizados."},
{y:"mc",q:"Qual é o sufixo do nome de API de um Platform Event?",o:["__c","__e","__x","__mdt"],a:1,w:"__e indica eventos. __mdt é Custom Metadata, e __x são objetos externos."},
{y:"mc",q:"Qual recurso avisa sistemas externos sobre mudanças em registros sem escrever código?",o:["Change Data Capture","Batch Apex","Validation Rule","Report"],a:0,w:"O CDC publica eventos automaticamente a cada mudança nos objetos selecionados."}]}]}
]});
