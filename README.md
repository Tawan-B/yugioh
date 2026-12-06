# Duelist Archive

Aplicação web full-stack temática de **Yu-Gi-Oh!** que funciona como uma loja e arquivo de cartas de duelistas, permitindo cadastro, autenticação, compra/reembolso de cartas com saldo em DP (Duel Points), criação de cartas customizadas e visualização do perfil e coleção.

## Tecnologias

* **Frontend:** React (`useState`, `useEffect`, `react-router-dom`, `js-cookie`, `jwt-decode`)
* **Backend:** Node.js com Express, JWT (`jsonwebtoken`) e `bcryptjs`
* **Banco de Dados:** MongoDB com Mongoose

## Funcionalidades atuais

* **Cadastro e login de duelistas (`SignUp`, `Login` + `/api/usuarios`):**
  * Registro com nome completo, e-mail, senha (criptografada com `bcryptjs`) e código de duelista, iniciando com saldo padrão de `3000` DP.
  * Autenticação com geração de token JWT armazenado em cookie (`js-cookie`).
* **Mercado e criação de cartas (`Home` + `/api/cartas`):**
  * Listagem aleatória de cartas (`Monster`, `Spell` e `Trap`) com exibição de `ATK`/`DEF` ou descrição, preço em DP e compra com atualização do saldo e da coleção do usuário.
  * Aba de criação de novas cartas customizadas salvando diretamente no banco.
* **Perfil do duelista e reembolso (`Profile` + `/api/usuarios/perfil/:userId` e `/api/cartas/reembolsar`):**
  * Consulta de dados do duelista, avatar, saldo atual e cartas adquiridas, com opção de reembolsar cartas devolvendo o valor ao saldo.
* **Script de seed (`seed`):**
  * Popula o banco com cartas clássicas de Yu-Gi-Oh! (como *Dark Magician*, *Blue-Eyes White Dragon*, *Pot of Greed*, *Mirror Force*, *Kuriboh*, *Black Hole*, *Magic Cylinder*, *Summoned Skull*, *Slifer The Sky Dragon*, *The Winged Dragon of Ra* e *Obelisk the Tormentor*).

## Como executar o projeto

### 1. Banco de dados (MongoDB)
Certifique-se de que o **MongoDB** esteja rodando (por padrão em `mongodb://localhost:27017/yugioh_db` ou via `MONGO_URI` no `.env`).

### 2. Backend
Na pasta do backend, instale as dependências, configure o `.env` (`MONGO_URI`, `JWT_SECRET`, `PORT`) e inicie o servidor (padrão na porta `5000`):

```bash
npm install
node seed.js
npm start
```
*(Ajuste o comando de inicialização caso seu `package.json` use `node server.js` ou `npm run dev`, e o caminho do `seed` conforme a pasta onde o arquivo estiver.)*

### 3. Frontend
Na pasta do frontend, instale as dependências e rode o servidor de desenvolvimento:

```bash
npm install
npm run dev
```
*(Caso utilize Create React App, rode `npm start`.)*
