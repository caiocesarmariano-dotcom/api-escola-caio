const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

app.use('/alunos', require('./routes/alunos'));
app.use('/notas', require('./routes/notas'));

app.listen(3000, () => console.log('Rodando na porta 3000'));