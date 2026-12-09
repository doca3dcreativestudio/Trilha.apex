# Trilha Apex

App para aprender a programar na Salesforce, do zero, em português.

Lições curtas com explicações em palavras simples, código explicado linha por linha, exercícios (múltipla escolha, completar, ordenar, encontrar o erro e digitar código), revisão inteligente, laboratório de JavaScript, simulados com banco de questões, mascote com frases de incentivo, missões do dia, baú diário, lembrete diário no Android, backup do progresso, sons, leitura em voz alta, glossário e conquistas.

## Trilhas

| # | Trilha | O que você aprende |
|---|--------|--------------------|
| 1 | Lógica | Algoritmos, variáveis, decisões, repetições e funções, sem precisar saber nada antes |
| 2 | Plataforma | Objetos, relacionamentos, segurança, Flow e ambientes |
| 3 | Apex | A linguagem da Salesforce: SOQL, DML, triggers, testes e assíncrono |
| 4 | JavaScript | O JavaScript moderno usado no LWC |
| 5 | LWC | Lightning Web Components |
| 6 | Integrações | REST, callouts, Apex REST e eventos |
| 7 | Ferramentas | Salesforce CLI, VS Code, Git e implantação |
| 8 | Agentforce e IA | Agentes, ações em Apex e Trust Layer |

## Como baixar e usar

1. Abra a aba **Releases** deste repositório (ou **Actions**, no último build verde, em *Artifacts*).
2. Baixe o arquivo do seu sistema:
   - **Windows:** `TrilhaApex-x.y.z.exe` (instalador) ou `TrilhaApex-Windows-portatil.zip` (descompacte e abra `TrilhaApex.exe`)
   - **macOS:** `TrilhaApex-x.y.z.dmg` ou `TrilhaApex-macOS.zip`
   - **Linux:** `trilhaapex_x.y.z_amd64.deb` ou `TrilhaApex-Linux.tar.gz`
   - **Android:** `TrilhaApex-x.y.z.apk`
3. Abra o app. Uma pequena janela aparece e o Trilha Apex abre no seu navegador.

O Java já vai embutido nos executáveis: não é preciso instalar nada.

> **Primeira vez no Windows ou no macOS:** como o app não tem assinatura digital paga, o sistema pode mostrar um aviso.
> No Windows, clique em **Mais informações → Executar assim mesmo**.
> No macOS, clique com o botão direito no app → **Abrir** → **Abrir**.

### Instalar no Android

1. Baixe o `.apk` no celular.
2. Toque no arquivo. Se o Android pedir, permita **instalar apps desta fonte** (o navegador ou o gerenciador de arquivos).
3. Abra o **Trilha Apex**. As lições ficam dentro do app e funcionam sem internet.

A leitura em voz alta usa a voz do próprio Android. Se ela não falar, confira em **Configurações → Acessibilidade → Saída de conversão de texto em voz** se há uma voz em português instalada.

## Cadastro, login e termos

Ao abrir o app pela primeira vez, a pessoa cria uma conta (nome e e-mail) e aceita os **Termos de Uso** e a **Política de Privacidade** (LGPD). Depois disso, o app passa a chamá-la pelo nome.

- Textos: `src/main/resources/web/c/termos.js`. Responsável, contato e opções: `src/main/resources/web/c/config.js`.
- Páginas públicas (GitHub Pages, pasta `docs/`): início, termos e página de login. Gere de novo com `node ferramentas/gerar-paginas.js` depois de mudar os termos.
- **Login com Google, Facebook e Microsoft:** siga o passo a passo em [`docs/CONFIGURAR-LOGIN.md`](docs/CONFIGURAR-LOGIN.md) e depois ligue `loginSocial: true` no `config.js`.

## Como funciona

O programa Java (`src/main/java/br/com/trilhaapex/TrilhaApex.java`) sobe um servidor web local, acessível só no próprio computador (`http://127.0.0.1:47123`), entrega as lições guardadas dentro do `.jar` (`src/main/resources/web`) e abre o navegador padrão. Assim, sons e leitura em voz alta funcionam como em qualquer site.

O progresso fica salvo no navegador. Use sempre o mesmo navegador para não perdê-lo.

**Android** (`android/`): uma `Activity` em Java abre as mesmas lições numa WebView, direto de dentro do APK. A voz usa o `TextToSpeech` do Android, e o botão voltar fecha a lição ou a janela aberta antes de sair do app.

### Chave de assinatura do APK

O APK é assinado com a chave em `android/keystore/trilha.keystore`, que fica no repositório para que cada nova versão instale por cima da anterior. Ela é pública, então serve para uso pessoal, não para a Play Store.
Para usar uma chave sua, crie estes *secrets* em **Settings → Secrets and variables → Actions**:
`ANDROID_KEYSTORE_BASE64` (o arquivo .keystore em base64), `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` e `ANDROID_KEY_PASSWORD`.
Ao trocar de chave, desinstale a versão antiga antes de instalar a nova.

## Rodar a partir do código

Requer Java 17 ou mais novo e Maven.

```bash
mvn package
java -jar target/trilha-apex.jar
```

Opções: `--nao-abrir` (não abre o navegador) e `--sem-janela` (sem a janela de controle).

Para o Android, com o Android SDK instalado: `gradle -p android assembleRelease` (Gradle 8.11 ou mais novo).

## Gerar uma nova versão

Os executáveis são gerados pelo GitHub Actions (`.github/workflows/build.yml`) a cada push na `main`.
Para publicar uma release com os arquivos para download, crie uma tag:

```bash
git tag v1.0.0
git push origin v1.0.0
```

## Editar as lições

As lições ficam em `src/main/resources/web/c/`, um arquivo por trilha. Cada passo de lição é um objeto:

- `y: "learn"`: explicação, com `h` (título), `p` (texto), `b` (em palavras simples), `c` (código), `ll` (explicação linha por linha) e `m` (explicação detalhada)
- `y: "mc"`: múltipla escolha (`q`, `o` opções, `a` índice da correta, `w` explicação)
- `y: "fill"`: completar lacunas `___` no código (`o` opções, `a` respostas)
- `y: "order"`: colocar as linhas `l` na ordem certa
- `y: "bug"`: tocar na linha com erro (`l` linhas, `a` índice da linha errada)
- `y: "write"`: escrever uma linha inteira (`rx` lista de expressões aceitas, comparadas sem espaços, acentos e maiúsculas; `sol` resposta modelo)
- `y: "code"`: desafio de código (`d` enunciado, `start` código inicial, `ck` lista de `[expressão, mensagem]` ou `[expressão, mensagem, true]` para o que é proibido, `sol` solução)
- `y: "type"`: digitar o trecho que falta no `___` do código `c` (`a` lista de respostas aceitas)

Outros arquivos: `c/fixacao.js` (3 exercícios de fixação por lição), `c/codigo.js` (desafios de código com corretor e miniprojetos), `c/lab.js` (40 desafios do laboratório de JavaScript), `c/gerador.js` (treino infinito), `c/simples.js` (explicações para iniciantes), `c/banco.js` (questões extras dos simulados e desafios do laboratório), `c/extras.js` (glossário, referência e roteiro).

As fontes Lexend e JetBrains Mono estão em `web/fonts`, sob a licença SIL Open Font License (arquivos OFL-*.txt).
