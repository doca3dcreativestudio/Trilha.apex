addTrack({id:"devops",t:"Ferramentas",d:"CLI, VS Code, Git e implantação",U:[
{t:"Seu ambiente",d:"CLI, projetos e implantação",L:[
{t:"Salesforce CLI e VS Code",s:[
{y:"learn",h:"Kit do desenvolvedor",p:"Instale a <b>Salesforce CLI</b> (comando <code>sf</code>), o <b>VS Code</b> e o <b>Salesforce Extension Pack</b>. Um projeto tem o arquivo <code>sfdx-project.json</code> e a pasta <code>force-app</code>.",c:`sf project generate --name meu-projeto
sf org login web --alias dev
sf project retrieve start --metadata ApexClass
sf project deploy start --source-dir force-app`,m:"No modelo orientado a código-fonte, a verdade fica no Git, não na org. Você recupera (retrieve) o que mudou na org, versiona e implanta (deploy) em outras orgs. O VS Code faz tudo isso com cliques, mas conhecer os comandos ajuda em automação e entrevistas."},
{y:"mc",q:"Qual comando envia seu código para a org?",o:["sf project deploy start","sf org push","sf apex send","sf upload"],a:0,w:"deploy start implanta; retrieve start traz da org para o seu computador."},
{y:"fill",q:"Conecte uma org pelo navegador:",c:`sf org login ___ --alias dev`,o:["web","browser","open","oauth"],a:["web"],w:"sf org login web abre o login da Salesforce no navegador."},
{y:"learn",h:"Testes e logs pela CLI",p:"Rode testes e acompanhe logs sem sair do terminal.",c:`sf apex run test --test-level RunLocalTests --wait 10
sf apex tail log`},
{y:"mc",q:"Qual arquivo define um projeto Salesforce DX?",o:["package.json","sfdx-project.json","force.config","manifest.xml"],a:1,w:"O sfdx-project.json lista as pastas de pacotes e a versão da API."}]},
{t:"Git e implantação",s:[
{y:"learn",h:"Git no dia a dia",p:"Crie uma branch por funcionalidade, faça commits pequenos e abra um pull request para revisão.",c:`git checkout -b feature/desconto
git add force-app
git commit -m "Adiciona cálculo de desconto"
git push origin feature/desconto`},
{y:"order",q:"Monte o fluxo de envio de uma alteração:",l:[`git checkout -b feature/desconto`,`git add force-app`,`git commit -m "Adiciona desconto"`,`git push origin feature/desconto`],w:"Branch, preparar os arquivos, registrar o commit e enviar."},
{y:"learn",h:"Formas de implantar",p:"<b>Change Sets</b> (entre orgs ligadas, sem linha de comando), <b>CLI e Metadata API</b>, <b>pacotes</b> (unlocked ou managed) e ferramentas de DevOps (DevOps Center, Copado, Gearset). O <code>package.xml</code> lista os metadados de uma implantação.",m:"Times maduros usam CI/CD: cada pull request roda testes automaticamente numa scratch org ou sandbox, e a implantação em produção é feita pelo pipeline, não à mão. Saber isso faz diferença em entrevistas."},
{y:"mc",q:"Change Sets funcionam entre quais orgs?",o:["Quaisquer orgs da internet","Orgs relacionadas: produção e suas sandboxes","Só entre Developer Editions","Só entre scratch orgs"],a:1,w:"Change Sets exigem conexão de implantação entre orgs da mesma empresa."},
{y:"mc",q:"Qual arquivo lista os metadados a recuperar ou implantar via Metadata API?",o:["package.xml","sfdx-project.json","meta.xml","deploy.json"],a:0,w:"O package.xml é o manifesto, com tipos e nomes dos componentes."}]}]}
]});
