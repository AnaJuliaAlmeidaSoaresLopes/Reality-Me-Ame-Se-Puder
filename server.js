import express from 'express';
import sqlite3 from 'sqlite3';
import cors from 'cors';
import { fileURLToPath } from 'url';
import path from 'path';

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Caminho para o banco de dados
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, 'database.db');

// Conectar ao banco de dados
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Erro ao conectar ao banco de dados:', err);
  } else {
    console.log('Conectado ao banco de dados SQLite');
    inicializarBancoDados();
  }
});

// Inicializar tabelas
function inicializarBancoDados() {
  db.run(`
    CREATE TABLE IF NOT EXISTS participantes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      idade INTEGER NOT NULL,
      genero TEXT NOT NULL,
      sexualidade TEXT NOT NULL,
      estado TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS comentarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      texto TEXT NOT NULL,
      data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

// ========== ROTAS PARTICIPANTES ==========

// GET - Listar todos os participantes
app.get('/api/participantes', (req, res) => {
  db.all('SELECT * FROM participantes ORDER BY data_cadastro DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ erro: err.message });
    } else {
      res.json(rows);
    }
  });
});

// POST - Cadastrar novo participante
app.post('/api/participantes', (req, res) => {
  const { nome, idade, genero, sexualidade, estado, email } = req.body;

  const sql = `INSERT INTO participantes (nome, idade, genero, sexualidade, estado, email) 
               VALUES (?, ?, ?, ?, ?, ?)`;

  db.run(sql, [nome, idade, genero, sexualidade, estado, email], function(err) {
    if (err) {
      res.status(400).json({ erro: err.message });
    } else {
      res.json({ id: this.lastID, mensagem: 'Cadastro realizado com sucesso!' });
    }
  });
});

// GET - Obter um participante específico
app.get('/api/participantes/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM participantes WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ erro: err.message });
    } else if (!row) {
      res.status(404).json({ erro: 'Participante não encontrado' });
    } else {
      res.json(row);
    }
  });
});

// PUT - Editar participante
app.put('/api/participantes/:id', (req, res) => {
  const { id } = req.params;
  const { nome, idade, genero, sexualidade, estado, email } = req.body;

  const sql = `UPDATE participantes
               SET nome = ?, idade = ?, genero = ?, sexualidade = ?, estado = ?, email = ?
               WHERE id = ?`;
  db.run(sql, [nome, idade, genero, sexualidade, estado, email, id], function(err) {
    if (err) {
      res.status(400).json({ erro: err.message });
    } else if (this.changes === 0) {
      res.status(404).json({ erro: 'Participante não encontrado' });
    } else {
      res.json({ mensagem: 'Participante atualizado com sucesso!' });
    }
  });
});

// DELETE - Excluir participante
app.delete('/api/participantes/:id', (req, res) => {
  const { id } = req.params;

  const sql = `DELETE FROM participantes WHERE id = ?`;
  db.run(sql, [id], function(err) {
    if (err) {
      res.status(400).json({ erro: err.message });
    } else if (this.changes === 0) {
      res.status(404).json({ erro: 'Participante não encontrado' });
    } else {
      res.json({ mensagem: 'Participante excluído com sucesso!' });
    }
  });
});

// ========== ROTAS COMENTÁRIOS ==========

// GET - Listar todos os comentários
app.get('/api/comentarios', (req, res) => {
  db.all('SELECT * FROM comentarios ORDER BY data_criacao DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ erro: err.message });
    } else {
      res.json(rows);
    }
  });
});

// POST - Adicionar novo comentário
app.post('/api/comentarios', (req, res) => {
  const { nome, texto } = req.body;

  const sql = `INSERT INTO comentarios (nome, texto) VALUES (?, ?)`;

  db.run(sql, [nome, texto], function(err) {
    if (err) {
      res.status(400).json({ erro: err.message });
    } else {
      res.json({ id: this.lastID, nome, texto, data_criacao: new Date() });
    }
  });
});

// PUT - Editar comentário
app.put('/api/comentarios/:id', (req, res) => {
  const { id } = req.params;
  const { texto } = req.body;

  const sql = `UPDATE comentarios SET texto = ? WHERE id = ?`;

  db.run(sql, [texto, id], function(err) {
    if (err) {
      res.status(400).json({ erro: err.message });
    } else if (this.changes === 0) {
      res.status(404).json({ erro: 'Comentário não encontrado' });
    } else {
      res.json({ mensagem: 'Comentário atualizado com sucesso!' });
    }
  });
});

// DELETE - Excluir comentário
app.delete('/api/comentarios/:id', (req, res) => {
  const { id } = req.params;

  const sql = `DELETE FROM comentarios WHERE id = ?`;

  db.run(sql, [id], function(err) {
    if (err) {
      res.status(400).json({ erro: err.message });
    } else if (this.changes === 0) {
      res.status(404).json({ erro: 'Comentário não encontrado' });
    } else {
      res.json({ mensagem: 'Comentário excluído com sucesso!' });
    }
  });
});

// Servir arquivos estáticos do site
app.use(express.static(path.join(__dirname, 'meu site')));

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
