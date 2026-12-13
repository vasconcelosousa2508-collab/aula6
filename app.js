const express = require('express');
const app = express();
const port = 3000;

app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleString()}] Acesso à rota: ${req.method} ${req.url}`);
  next(); 
});


app.get('/', (req, res) => {
  res.send('<h1>Página Inicial (/)</h1>');
});

app.get('/about', (req, res) => {
  res.send('<h1>Página About (/about)</h1>');
});

app.post('/data', (req, res) => {
  res.send('<h1>Página Data (/data) via POST</h1>');
});


app.get('/users', (req, res) => {
  res.send('<h1>Página Users (/users)</h1>');
});

app.get('/users/signup', (req, res) => {
  res.send('<h1>Página de Cadastro (/users/signup)</h1>');
});

app.get('/users/signin', (req, res) => {
  res.redirect('/users/signup');
});

app.get('/users/signin/:userid', (req, res) => {
  const { userid } = req.params;
  res.send(`<h1>Bem-vindo, utilizador ${userid}!</h1>`);
});

app.get('/users/:userid', (req, res) => {
  const { userid } = req.params;
  res.send(`<h1>Bem-vindo à página do utilizador: ${userid}!</h1>`);
});

app.use((req, res) => {
  res.status(404).send(`
    <h1>Erro 404 - Página não encontrada</h1>
    <p>A rota solicitada não existe.</p>
    <a href="/">Voltar para a Página Inicial</a>
  `);
});

app.listen(port, () => {
  console.log(`Servidor a correr em http://localhost:${port}`);
});