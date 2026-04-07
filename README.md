# ProjetoMVC

Aplicação web em Node.js com Express e EJS seguindo estrutura MVC para gerenciamento de:

- Clientes
- Veiculos
- Pedidos

## Tecnologias

- Node.js
- Express
- EJS

## Funcionalidades

- Cadastro e listagem de clientes
- Cadastro, listagem, edicao e exclusao de veiculos
- Criacao e listagem de pedidos
- Regra de negocio para impedir pedido de veiculo indisponivel
- Exibicao do nome do cliente e dos dados do veiculo no pedido
- Pagina inicial com navegacao para clientes, veiculos e pedidos

## Estrutura do projeto

```text
src/
  app.js
  index.js
  controllers/
  models/
  routes/
  views/
```

## Como executar

1. Instale as dependencias:

```bash
npm install
```

2. Inicie a aplicacao:

```bash
node src/app.js
```

3. Acesse no navegador:

```text
http://localhost:3000
```

## Rotas principais

- GET /
- GET /clients
- POST /clients
- GET /vehicles
- POST /vehicles
- POST /vehicles/delete/:id
- GET /vehicles/edit/:id
- POST /vehicles/update/:id
- GET /orders
- POST /orders

## Observacoes

- Os dados em memoria sao reiniciados ao reiniciar o servidor.
- O projeto utiliza padrao MVC para separar responsabilidades entre controller, model e view.
