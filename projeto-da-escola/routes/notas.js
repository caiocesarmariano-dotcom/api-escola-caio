const express = require('express');
const router = express.Router();
const fs = require('fs');

const caminho = './data/notas.json';

function ler() {
    return JSON.parse(fs.readFileSync(caminho));
}

function salvar(dados) {
    fs.writeFileSync(caminho, JSON.stringify(dados, null, 2));
}

// GET todas notas
router.get('/', (req, res) => {
    res.json(ler());
});

// POST nova nota
router.post('/', (req, res) => {
    const { alunoId, disciplina, nota } = req.body;

    if (!alunoId || !disciplina || nota == null) {
        return res.status(400).json({ erro: 'Dados obrigatórios faltando' });
    }

    const dados = ler();

    const nova = {
        id: Date.now(),
        alunoId,
        disciplina,
        nota
    };

    dados.push(nova);
    salvar(dados);

    res.status(201).json(nova);
});

module.exports = router;