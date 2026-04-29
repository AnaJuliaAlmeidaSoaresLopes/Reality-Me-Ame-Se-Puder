# Reality Show Me Ame Se Puder - Banco de Dados

Este projeto agora possui um backend com Node.js + Express e banco de dados SQLite.

## 📋 Estrutura do Banco de Dados

### Tabela: `participantes`
- id (INTEGER, PRIMARY KEY)
- nome (TEXT)
- idade (INTEGER)
- genero (TEXT)
- sexualidade (TEXT)
- estado (TEXT)
- email (TEXT, UNIQUE)
- data_cadastro (DATETIME)

### Tabela: `comentarios`
- id (INTEGER, PRIMARY KEY)
- nome (TEXT)
- texto (TEXT)
- data_criacao (DATETIME)

## 🚀 Como Instalar e Rodar

### 1. Instalar Node.js
Baixe em: https://nodejs.org (versão LTS recomendada)

### 2. Instalar Dependências
Abra o PowerShell ou Terminal na pasta do projeto e execute:

```bash
npm install
```

### 3. Iniciar o Servidor
Para rodar em modo normal:
```bash
npm start
```

Para rodar em modo desenvolvimento (com auto-reload):
```bash
npm run dev
```

O servidor estará disponível em: **http://localhost:3000**

## 📡 APIs Disponíveis

### Participantes

**GET** `/api/participantes` - Listar todos os participantes
```bash
curl http://localhost:3000/api/participantes
```

**POST** `/api/participantes` - Cadastrar novo participante
```bash
curl -X POST http://localhost:3000/api/participantes \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João",
    "idade": 25,
    "genero": "Masculino",
    "sexualidade": "Heterossexual",
    "estado": "São Paulo",
    "email": "joao@email.com"
  }'
```

**GET** `/api/participantes/:id` - Obter um participante específico

### Comentários

**GET** `/api/comentarios` - Listar todos os comentários

**POST** `/api/comentarios` - Adicionar comentário
```bash
curl -X POST http://localhost:3000/api/comentarios \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Maria",
    "texto": "Adorei o show!"
  }'
```

**PUT** `/api/comentarios/:id` - Editar comentário

**DELETE** `/api/comentarios/:id` - Excluir comentário

## 📂 Arquivos Criados

- `server.js` - Servidor Node.js com todas as rotas da API
- `package.json` - Dependências do projeto
- `database.db` - Banco de dados SQLite (criado automaticamente)
- `meu site/cadastro.js` - Script para integração do formulário de cadastro
- `meu site/comen-novo.js` - Script para integração do sistema de comentários

## ⚙️ Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **SQLite3** - Banco de dados
- **CORS** - Permitir requisições do frontend

## 🔧 Troubleshooting

**Erro: "npm: comando não encontrado"**
- Node.js não está instalado ou não está no PATH. Reinicie o computador após instalar.

**Erro "CORS policy"**
- O servidor está rodando e configurado com CORS. Certifique-se de usar `http://localhost:3000`

**Banco de dados vazio depois de reiniciar o servidor**
- O banco de dados (database.db) é criado no mesmo diretório da raiz do projeto. Verifique se o arquivo existe.

## 📝 Resultado

Seu site agora está conectado a um banco de dados real! Os dados são salvos de forma permanente e podem ser acessados de qualquer lugar.
