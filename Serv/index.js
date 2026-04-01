//import sqlite3 from 'sqlite3'
//import { open } from 'sqlite';
//import express from 'express';

const express = require('express');

const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Criar tabela
const db = new sqlite3.Database('./db_baltran.db');


db.run(`
  CREATE TABLE IF NOT EXISTS motorist_cnh (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cnh TEXT,
    tempo_cnh TEXT,
    inseg_est TEXT,
    sit_dif TEXT,
    coment_motivo TEXT,
    info_tel VARCHAR,
    email TEXT
  )
`);

// SALVAR
app.post('/salvar', (req, res) => {
  const { cnh, tempo_cnh, inseg_est, sit_dif, coment_motivo, info_tel, email } = req.body;

  db.run(
    'INSERT INTO motorist_cnh (cnh, tempo_cnh, inseg_est, sit_dif, coment_motivo, info_tel, email) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [cnh, tempo_cnh, inseg_est, sit_dif, coment_motivo, info_tel, email],
    function (err) {
      if (err) {
        return res.status(500).json({ erro: err.message });
      }
      res.json({ sucesso: true, id: this.lastID });
    }
  );
});


//rota
app.get('/', (request, response) => {
console.log('Servidor Acionado!');

return response.send('Servidor Pesquisa Trânsito--OK!');
});
//rota usuarios
app.get('/users', (request, response) => {
console.log('Entrou Pag. Usuarios!');

return response.send('Página Usuários');
});



const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`App listening on port: ${port}`);
});
