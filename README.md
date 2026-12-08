# Trilha Apex

App para aprender a programar na Salesforce, do zero, em português.

Lições curtas com explicações em palavras simples, código explicado linha por linha, exercícios, sons, leitura em voz alta, simulados, glossário e conquistas.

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
3. Abra o app. Uma pequena janela aparece e o Trilha Apex abre no seu navegador.

O Java já vai embutido nos executáveis: não é preciso instalar nada.

> **Primeira vez no Windows ou no macOS:** como o app não tem assinatura digital paga, o sistema pode mostrar um aviso.
> No Windows, clique em **Mais informações → Executar assim mesmo**.
> No macOS, clique com o botão direito no app → **Abrir** → **Abrir**.

## Como funciona

O programa Java (`src/main/java/br/com/trilhaapex/TrilhaApex.java`) sobe um servidor web local, acessível só no próprio computador (`http://127.0.0.1:47123`), entrega as lições guardadas dentro do `.jar` (`src/main/resources/web`) e abre o navegador padrão. Assim, sons e leitura em voz alta funcionam como em qualquer site.

O progresso fica salvo no navegador. Use sempre o mesmo navegador para não perdê-lo.

## Rodar a partir do código

Requer Java 17 ou mais novo e Maven.

```bash
mvn package
java -jar target/trilha-apex.jar
```

Opções: `--nao-abrir` (não abre o navegador) e `--sem-janela` (sem a janela de controle).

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
