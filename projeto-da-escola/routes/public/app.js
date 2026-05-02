const api = '/alunos';

function carregar() {
    fetch(api)
        .then(r => r.json())
        .then(dados => {
            const lista = document.getElementById('lista');
            lista.innerHTML = '';

            dados.forEach(a => {
                lista.innerHTML += `
                    <li>
                        ${a.nome} (${a.idade} anos)
                        <button onclick="remover(${a.id})">X</button>
                    </li>
                `;
            });
        });
}

function cadastrar() {
    const nome = document.getElementById('nome').value;
    const idade = document.getElementById('idade').value;

    fetch(api, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, idade })
    })
    .then(() => {
        alert('Aluno cadastrado!');
        carregar();
    });
}

function remover(id) {
    fetch(api + '/' + id, { method: 'DELETE' })
        .then(() => carregar());
}

carregar();