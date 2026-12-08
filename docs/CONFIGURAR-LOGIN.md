# Como ativar o login com Google, Facebook e Microsoft

O cadastro com nome e e-mail já funciona. Os botões **Continuar com Google, Facebook e Microsoft** aparecem depois destes passos, que precisam ser feitos com as suas contas. Dá para editar os arquivos direto no site do GitHub: abra o arquivo, clique no lápis (**Edit**) e depois em **Commit changes**.

Endereços que você vai usar:

- Página de login: `https://doca3dcreativestudio.github.io/Trilha.apex/login.html`
- Política de privacidade: `https://doca3dcreativestudio.github.io/Trilha.apex/termos.html#privacidade`
- Domínio autorizado: `doca3dcreativestudio.github.io`

## 1. Publicar as páginas (GitHub Pages)

1. No repositório, vá em **Settings → Pages**.
2. Em **Source**, escolha **Deploy from a branch**.
3. Em **Branch**, escolha `main` e a pasta `/docs`. Clique em **Save**.
4. Depois de 1 ou 2 minutos, abra `https://doca3dcreativestudio.github.io/Trilha.apex/` para conferir.

## 2. Criar o projeto no Firebase (obrigatório para todos)

1. Acesse https://console.firebase.google.com e clique em **Criar projeto** (o Google Analytics pode ficar desligado).
2. No menu, abra **Criação → Authentication** e clique em **Vamos começar**.
3. Em **Settings → Domínios autorizados**, clique em **Adicionar domínio** e digite `doca3dcreativestudio.github.io`.
4. Abra **Configurações do projeto** (engrenagem) → **Seus apps** → ícone **Web `</>`**. Dê o nome "Trilha Apex" e registre.
5. Copie os valores de `firebaseConfig` (apiKey, authDomain, projectId, appId) para o arquivo `docs/firebase-config.js`, assim:

```js
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto",
  appId: "1:123:web:abc"
};
```

Esses valores não são secretos: o Firebase foi feito para eles ficarem na página.

## 3. Google

1. No Firebase, **Authentication → Método de login → Adicionar novo provedor → Google**.
2. Ative, escolha o e-mail de suporte e salve. Pronto.

## 4. Facebook

1. Acesse https://developers.facebook.com, entre em **Meus apps → Criar app** e escolha o caso de uso de **login com o Facebook**.
2. Em **Configurações do app → Básico**, copie o **ID do app** e a **Chave secreta do app**. Preencha também a **URL da Política de Privacidade** com o endereço acima.
3. No Firebase, **Método de login → Adicionar novo provedor → Facebook**: ative, cole o ID e a chave secreta e copie a **URI de redirecionamento OAuth** que o Firebase mostra.
4. De volta ao Facebook, em **Login do Facebook → Configurações**, cole essa URI em **URIs de redirecionamento do OAuth válidos** e salve.
5. Coloque o app do Facebook no modo **Ao vivo** (publicado), senão só você consegue entrar.

## 5. Microsoft (Outlook, Hotmail)

1. Acesse https://portal.azure.com → **Microsoft Entra ID → Registros de aplicativo → Novo registro**.
2. Em tipos de conta, escolha **contas em qualquer diretório organizacional e contas pessoais da Microsoft**.
3. Em **URI de redirecionamento**, escolha **Web** e cole a URI que o Firebase mostra ao ativar o provedor **Microsoft** (Firebase → Método de login → Microsoft).
4. Depois de criar, copie o **ID do aplicativo (cliente)**. Em **Certificados e segredos → Novo segredo do cliente**, crie um segredo e copie o **Valor**.
5. No Firebase, cole o ID e o segredo no provedor Microsoft e salve.

Você não precisa ativar os três: os provedores que não forem configurados mostram um aviso pedindo o cadastro por e-mail.

## 6. Ligar os botões no app

1. Abra `src/main/resources/web/c/config.js`.
2. Troque `loginSocial: false` por `loginSocial: true` e faça o commit.
3. O GitHub gera os executáveis e o APK de novo (aba **Actions**).

## Como o login funciona

- O app abre a página de login no navegador. Isso é exigido pelo Google e pelo Facebook, que bloqueiam o login dentro de apps.
- Depois de entrar, a página devolve só nome, e-mail, foto e identificador da conta para o app: no Android, pelo endereço `trilhaapex://login`; no computador, pelo endereço local `http://127.0.0.1:47123`.
- A página recusa devolver dados para qualquer outro endereço.
- Na versão para computador, ela volta sozinha. No celular, o navegador pode perguntar se deve abrir o Trilha Apex; se não voltar, toque em **Voltar para o app**.

## Termos e política

Os textos ficam em `src/main/resources/web/c/termos.js` e o nome do responsável e o contato em `c/config.js`. Depois de mudar, gere as páginas públicas de novo com `node ferramentas/gerar-paginas.js`. Ao mudar `termosVersao`, todos precisam aceitar de novo ao abrir o app.
