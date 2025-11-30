# API de Pedidos

Uma API REST para gerenciamento de pedidos com Node.js, Express e MongoDB.

## Descrição

Esta API implementa um sistema completo de CRUD (Create, Read, Update, Delete) para gerenciar pedidos de produtos. A aplicação utiliza:

- **Express** - Framework web para Node.js
- **MongoDB** - Banco de dados NoSQL
- **Mongoose** - ODM (Object Data Modeling) para MongoDB
- **Body Parser** - Middleware para parsing de JSON

## Funcionalidades

✅ Criar pedidos com transformação automática de dados  
✅ Listar todos os pedidos  
✅ Buscar pedido por ID  
✅ Atualizar informações do pedido  
✅ Deletar pedidos  

## Requisitos

- Node.js (v14+)
- MongoDB instalado e rodando localmente em `mongodb://localhost:27017`
- npm ou yarn

## Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/api-pedidos.git
cd api-pedidos
```

2. Instale as dependências:
```bash
npm install
```

3. Certifique-se que o MongoDB está rodando:
```bash
# No Windows
mongod

# No Linux/Mac
brew services start mongodb-community
```

## Executar a API

```bash
npm start
# ou
node server.js
```

A API estará disponível em: `http://localhost:3000`

## Endpoints

### 1. Criar Pedido
**POST** `/order`

Body (exemplo):
```json
{
  "numeroPedido": "PED-001",
  "valorTotal": 299.99,
  "dataCriacao": "2025-11-30T10:00:00Z",
  "items": [
    {
      "idItem": "1",
      "quantidadeItem": 2,
      "valorItem": 149.99
    },
    {
      "idItem": "2",
      "quantidadeItem": 1,
      "valorItem": 50.00
    }
  ]
}
```

Response (201 Created):
```json
{
  "message": "Pedido criado com sucesso",
  "data": {
    "_id": "...",
    "orderId": "PED-001",
    "value": 299.99,
    "creationDate": "2025-11-30T10:00:00Z",
    "items": [
      {
        "productId": 1,
        "quantity": 2,
        "price": 149.99
      },
      {
        "productId": 2,
        "quantity": 1,
        "price": 50.00
      }
    ]
  }
}
```

### 2. Listar Todos os Pedidos
**GET** `/order/list`

Response (200 OK):
```json
[
  {
    "_id": "...",
    "orderId": "PED-001",
    "value": 299.99,
    "creationDate": "2025-11-30T10:00:00Z",
    "items": [...]
  }
]
```

### 3. Obter Pedido por ID
**GET** `/order/:id`

Exemplo: `GET /order/PED-001`

Response (200 OK):
```json
{
  "_id": "...",
  "orderId": "PED-001",
  "value": 299.99,
  "creationDate": "2025-11-30T10:00:00Z",
  "items": [...]
}
```

### 4. Atualizar Pedido
**PUT** `/order/:id`

Exemplo: `PUT /order/PED-001`

Body: (mesmo formato do POST)

Response (200 OK): Objeto do pedido atualizado

### 5. Deletar Pedido
**DELETE** `/order/:id`

Exemplo: `DELETE /order/PED-001`

Response (200 OK):
```json
{
  "message": "Pedido deletado com sucesso"
}
```

## Estrutura de Dados

### Ordem (Order)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `orderId` | String | ID único do pedido |
| `value` | Number | Valor total do pedido |
| `creationDate` | Date | Data de criação |
| `items` | Array | Lista de itens do pedido |

### Item

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `productId` | Number | ID do produto |
| `quantity` | Number | Quantidade |
| `price` | Number | Preço unitário |

## Tratamento de Erros

A API retorna códigos HTTP apropriados:

- **201** - Pedido criado com sucesso
- **400** - Erro na requisição (validação)
- **404** - Pedido não encontrado
- **500** - Erro interno do servidor

## Exemplo de Uso com cURL

```bash
# Criar pedido
curl -X POST http://localhost:3000/order \
  -H "Content-Type: application/json" \
  -d '{
    "numeroPedido": "PED-001",
    "valorTotal": 299.99,
    "dataCriacao": "2025-11-30T10:00:00Z",
    "items": [{"idItem": "1", "quantidadeItem": 2, "valorItem": 149.99}]
  }'

# Listar pedidos
curl http://localhost:3000/order/list

# Obter pedido específico
curl http://localhost:3000/order/PED-001

# Deletar pedido
curl -X DELETE http://localhost:3000/order/PED-001
```

## Autor

Desenvolvido com ❤️

## Licença

ISC
