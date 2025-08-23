const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/usuarios', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM usuario');
  res.json(rows);
});

app.post('/usuarios', async (req, res) => {
  const { nome, email, telefone, endereco } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO usuario (nome, email, telefone, endereco) VALUES (?, ?, ?, ?)',
      [nome, email, telefone, endereco]
    );
    res.json({ id: result.insertId, nome, email, telefone, endereco });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/livro', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM livro');
  res.json(rows);
});

app.post('/livro', async (req, res) => {
  const { titulo, autor, ano, editora, isbn } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO livro (titulo, autor, ano, editora, isbn) VALUES (?, ?, ?, ?, ?)',
      [titulo, autor, ano, editora, isbn]
    );
    res.json({ id: result.insertId, titulo, autor, ano, editora, isbn });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/emprestimo', async (req, res) => {
  const [rows] = await db.query(`
    SELECT e.id_emprestimo, u.nome AS usuario, l.titulo AS livro, 
           e.data_emprestimo, e.data_devolucao, e.status
    FROM emprestimo e
    JOIN usuario u ON e.id_usuario = u.id_usuario
    JOIN livro l ON e.id_livro = l.id_livro
  `);
  res.json(rows);
});

app.post('/emprestimo', async (req, res) => {
  const { id_usuario, id_livro, data_devolucao } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO emprestimo (id_usuario, id_livro, data_devolucao) VALUES (?, ?, ?)',
      [id_usuario, id_livro, data_devolucao]
    );
    res.json({ id: result.insertId, id_usuario, id_livro, data_devolucao, status: 'Ativo' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/emprestimo/:id', async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;
  await db.query('UPDATE emprestimo SET status = ? WHERE id_emprestimo = ?', [status, id]);
  res.json({ message: 'Status atualizado' });
});

app.delete('/emprestimo/:id', async (req, res) => {
  const { id } = req.params;
  await db.query('DELETE FROM emprestimo WHERE id_emprestimo = ?', [id]);
  res.json({ message: 'Empréstimo excluído' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
