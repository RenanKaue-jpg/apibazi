const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const usuarios = [
    { id: 1, nome: 'Ana' },
    { id: 2, nome: 'Bruno' },
    { id: 3, nome: 'Carlos' }
];

const times = [
    { id: 1, nome: 'Time Azul' },
    { id: 2, nome: 'Time Vermelho' }
];

const modalidades = [
    { id: 1, nome_jogo: 'Futebol' },
    { id: 2, nome_jogo: 'Basquete' }
];

const partidas = [
    {
        id: 1,
        id_modalidade: 1,
        placar: '2x1',
        data: '2026-05-29T10:00:00'
    },
    {
        id: 2,
        id_modalidade: 2,
        placar: '3x3',
        data: '2026-05-29T14:00:00'
    }
];

app.get('/usuarios', (req, res) => {
    res.json(usuarios);
});

app.get('/times', (req, res) => {
    res.json(times);
});

app.get('/modalidades', (req, res) => {
    res.json(modalidades);
});

app.get('/partidas', (req, res) => {
    res.json(partidas);
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});