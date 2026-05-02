const express = require('express');
const router = express.Router();
const fs = require('fs');

const caminho = './data/alunos.json';

function ler() {
    return JSON.parse(fs.readFileSync(caminho));
}

function salvar(dados) {
    fs.writeFileSync(caminho, JSON.stringify(dados, null, 2));
}

// GET todos
router.get('/', (req, res) => {
    res.json(ler());
});

// GET por ID
router.get('/:id', (req, res) => {
    const aluno = ler().find(a => a.id == req.params.id);

    if (!aluno) {
        return res.status(404).json({ erro: 'Aluno não encontrado' });
    }

    res.json(aluno);
});

// POST
router.post('/', (req, res) => {
    const { nome, idade } = req.body;

    if (!nome || !idade) {
        return res.status(400).json({ erro: 'Nome e idade são obrigatórios' });
    }

    const dados = ler();

    const novo = {
        id: Date.now(),
        nome,
        idade
    };

    dados.push(novo);
    salvar(dados);

    res.status(201).json(novo);
});

// PUT
router.put('/:id', (req, res) => {
    const dados = ler();
    const index = dados.findIndex(a => a.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({ erro: 'Aluno não encontrado' });
    }

    dados[index] = { ...dados[index], ...req.body };
    salvar(dados);

    res.json(dados[index]);
});

// DELETE
router.delete('/:id', (req, res) => {
    let dados = ler();

    if (!dados.some(a => a.id == req.params.id)) {
        return res.status(404).json({ erro: 'Aluno não encontrado' });
    }

    dados = dados.filter(a => a.id != req.params.id);
    salvar(dados);

    res.json({ mensagem: 'Aluno removido' });
});

module.exports = router;