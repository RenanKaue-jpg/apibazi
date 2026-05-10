const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Função pra gerar ID
const generateId = () => Math.random().toString(36).substring(2, 10);

/* =====================================================
   SIMULAÇÃO DO BANCO DE DADOS (MEMÓRIA)
   ===================================================== */

// TABELA: modalidades
let modalidades = [
    {
        id: generateId(),
        nome_jogo: "Futebol",
        qnt_times: 2
    },
    {
        id: generateId(),
        nome_jogo: "Basquete",
        qnt_times: 2
    }
];

// TABELA: partidas
let partidas = [
    {
        id: generateId(),
        data: new Date(),
        id_modalidade: modalidades[0].id,
        placar: "2x1"
    },
    {
        id: generateId(),
        data: new Date(),
        id_modalidade: modalidades[1].id,
        placar: "89x76"
    }
];

// TABELA: vezes
let vezes = [
    {
        id: generateId(),
        nome: "Time Alpha"
    },
    {
        id: generateId(),
        nome: "Time Beta"
    }
];

// TABELA: casa
let casa = [
    {
        id: generateId(),
        nome: "Casa Azul",
        id_time: vezes[0].id
    },
    {
        id: generateId(),
        nome: "Casa Vermelha",
        id_time: vezes[1].id
    }
];

// TABELA: usuarios
let usuarios = [
    {
        id: generateId(),
        nome: "Renan",
        email: "renan@email.com",
        papel: "admin",
        criado_em: new Date()
    },
    {
        id: generateId(),
        nome: "Carlos",
        email: "carlos@email.com",
        papel: "jogador",
        criado_em: new Date()
    },
    {
        id: generateId(),
        nome: "Ana",
        email: "ana@email.com",
        papel: "jogador",
        criado_em: new Date()
    }
];

// TABELA: tempos_partidas
let tempos_partidas = [
    {
        id: generateId(),
        id_time: vezes[0].id,
        id_partida: partidas[0].id,
        vencedor: true
    },
    {
        id: generateId(),
        id_time: vezes[1].id,
        id_partida: partidas[0].id,
        vencedor: false
    }
];

/* =====================================================
   ROTAS
   ===================================================== */

// ROTA RAIZ
app.get('/', (req, res) => {
    res.json({
        mensagem: 'Bem-vindo à API E-class',
        totalUsuarios: usuarios.length,
        totalPartidas: partidas.length,
        totalTimes: vezes.length
    });
});

/* =====================================================
   USUÁRIOS
   ===================================================== */

// GET TODOS USUÁRIOS
app.get('/usuarios', (req, res) => {
    res.json(usuarios);
});

// GET USUÁRIO POR ID
app.get('/usuarios/:id', (req, res) => {
    const usuario = usuarios.find(u => u.id === req.params.id);

    if (!usuario) {
        return res.status(404).json({
            erro: 'Usuário não encontrado'
        });
    }

    res.json(usuario);
});

// POST USUÁRIO
app.post('/usuarios', (req, res) => {
    const { nome, email, papel } = req.body;

    if (!nome || !email || !papel) {
        return res.status(400).json({
            erro: 'Campos obrigatórios faltando'
        });
    }

    const novoUsuario = {
        id: generateId(),
        nome,
        email,
        papel,
        criado_em: new Date()
    };

    usuarios.push(novoUsuario);

    res.status(201).json(novoUsuario);
});

/* =====================================================
   TIMES
   ===================================================== */

// GET TODOS TIMES
app.get('/times', (req, res) => {
    res.json(vezes);
});

// POST TIME
app.post('/times', (req, res) => {
    const { nome } = req.body;

    if (!nome) {
        return res.status(400).json({
            erro: 'Nome é obrigatório'
        });
    }

    const novoTime = {
        id: generateId(),
        nome
    };

    vezes.push(novoTime);

    res.status(201).json(novoTime);
});

/* =====================================================
   MODALIDADES
   ===================================================== */

// GET MODALIDADES
app.get('/modalidades', (req, res) => {
    res.json(modalidades);
});

// POST MODALIDADE
app.post('/modalidades', (req, res) => {
    const { nome_jogo, qnt_times } = req.body;

    if (!nome_jogo || !qnt_times) {
        return res.status(400).json({
            erro: 'Campos obrigatórios faltando'
        });
    }

    const novaModalidade = {
        id: generateId(),
        nome_jogo,
        qnt_times
    };

    modalidades.push(novaModalidade);

    res.status(201).json(novaModalidade);
});

/* =====================================================
   PARTIDAS
   ===================================================== */

// GET PARTIDAS
app.get('/partidas', (req, res) => {
    res.json(partidas);
});

// POST PARTIDA
app.post('/partidas', (req, res) => {
    const { id_modalidade, placar } = req.body;

    if (!id_modalidade || !placar) {
        return res.status(400).json({
            erro: 'Campos obrigatórios faltando'
        });
    }

    const novaPartida = {
        id: generateId(),
        data: new Date(),
        id_modalidade,
        placar
    };

    partidas.push(novaPartida);

    res.status(201).json(novaPartida);
});

/* =====================================================
   TEMPOS_PARTIDAS
   ===================================================== */

// GET RELAÇÕES PARTIDA/TIME
app.get('/tempos-partidas', (req, res) => {
    res.json(tempos_partidas);
});

// POST RELAÇÃO
app.post('/tempos-partidas', (req, res) => {
    const { id_time, id_partida, vencedor } = req.body;

    if (!id_time || !id_partida) {
        return res.status(400).json({
            erro: 'Campos obrigatórios faltando'
        });
    }

    const novoRegistro = {
        id: generateId(),
        id_time,
        id_partida,
        vencedor: vencedor ?? false
    };

    tempos_partidas.push(novoRegistro);

    res.status(201).json(novoRegistro);
});

/* =====================================================
   START
   ===================================================== */

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
