const express = require('express');
const path = require('path');
const { Pool } = require('pg');

const app = express();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('/municipios/:nome/svg', async (req, res) => {
  const nome = req.params.nome;

  try {
    const result = await pool.query(
      'SELECT getviewbox($1) AS viewbox, getsvgpath($1) AS path',
      [nome]
    );

    if (!result.rows[0] || !result.rows[0].viewbox) {
      return res.status(404).json({ error: 'Município não encontrado' });
    }

    res.json({
      municipio: nome,
      viewBox: result.rows[0].viewbox,
      path: result.rows[0].path,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
