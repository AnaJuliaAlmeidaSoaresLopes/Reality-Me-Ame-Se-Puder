# 🎬 Reality Show Me Ame Se Puder - Guia Rápido

## ✅ O que foi criado?

1. **Banco de Dados SQLite** com 2 tabelas:
   - `participantes`: Salva os cadastros do formulário
   - `comentarios`: Salva os comentários

2. **Backend Node.js** com API REST para:
   - Cadastrar participantes
   - Adicionar/editar/excluir comentários

3. **Scripts atualizados** no site para conectar ao banco

## 🚀 Como Começar (Windows)

### Opção 1: Duplo clique (Mais fácil!)
1. Abra a pasta do projeto
2. **Duplo clique** em `iniciar.bat`
3. Uma janela vai abrir com o servidor rodando
4. Acesse: http://localhost:3000

### Opção 2: Terminal
1. Abra PowerShell na pasta do projeto
2. Digite: `npm install` (primeira vez)
3. Digite: `npm start`
4. Acesse: http://localhost:3000

## 📱 Usando no Site

### Cadastro de Participantes
- Formulário salva automaticamente no banco
- Dados em: http://localhost:3000/api/participantes

### Comentários
- Comentários agora são salvos no banco
- Persistem após recarregar a página
- Dados em: http://localhost:3000/api/comentarios

## 🎯 Próximos Passos (Opcional)

### Para hospedar na internet:
- Use Heroku, Replit, ou Vercel
- Mude o banco para PostgreSQL

### Para adicionar mais funcionalidades:
- Autenticação de usuários
- Sistema de avaliações
- Painel administrativo

## ❓ Dúvidas?

**"Onde fica o banco de dados?"**
- Arquivo `database.db` na raiz do projeto

**"Posso usar no celular?"**
- Sim, se colocar o IP da máquina: `http://IP_DA_MAQUINA:3000`

**"Como fazer backup dos dados?"**
- Copie o arquivo `database.db`

Divirta-se! 🎉
