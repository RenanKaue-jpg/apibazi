const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Função pra gerar ID
const generateId = () => Math.random().toString(36).substring(2, 10);

// "Banco de dados" em memória (já com dados)
let users = [
    {
        id: generateId(),
        name: "Renan",
        email: "renan@email.com",
        role: "aluno",
        created_at: new Date()
    },
    {
        id: generateId(),
        name: "Carlos",
        email: "carlos@email.com",
        role: "professor",
        created_at: new Date()
    },
    {
        id: generateId(),
        name: "Ana",
        email: "ana@email.com",
        role: "aluno",
        created_at: new Date()
    }
];

// ROTA RAIZ
app.get('/', (req, res) => {
    res.json({
        mensagem: 'Bem-vindo à API E-class',
        totalUsuarios: users.length
    });
});

// GET TODOS (com filtro por nome)
app.get('/users', (req, res) => {
    const { name } = req.query;

    let resultado = users;

    if (name) {
        resultado = users.filter(u =>
            u.name.toLowerCase().includes(name.toLowerCase())
        );
    }

    res.json(resultado);
});

// GET POR ID
app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === req.params.id);

    if (!user) {
        return res.status(404).json({ erro: 'Usuário não encontrado' });
    }

    res.json(user);
});

// POST (CRIAR)
app.post('/users', (req, res) => {
    const { name, email, role } = req.body;

    if (!name || !email || !role) {
        return res.status(400).json({ erro: 'Campos obrigatórios faltando' });
    }

    if (!['aluno', 'professor'].includes(role)) {
        return res.status(400).json({ erro: 'Role inválida' });
    }

    // Verifica email duplicado
    if (users.some(u => u.email === email)) {
        return res.status(400).json({ erro: 'Email já existe' });
    }

    const novoUser = {
        id: generateId(),
        name,
        email,
        role,
        created_at: new Date()
    };

    users.push(novoUser);

    res.status(201).json(novoUser);
});

// PUT (ATUALIZAR)
app.put('/users/:id', (req, res) => {
    const user = users.find(u => u.id === req.params.id);

    if (!user) {
        return res.status(404).json({ erro: 'Usuário não encontrado' });
    }

    const { name, email, role } = req.body;

    if (role && !['aluno', 'professor'].includes(role)) {
        return res.status(400).json({ erro: 'Role inválida' });
    }

    user.name = name ?? user.name;
    user.email = email ?? user.email;
    user.role = role ?? user.role;

    res.json(user);
});

// DELETE
app.delete('/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ erro: 'Usuário não encontrado' });
    }

    users.splice(index, 1);

    res.json({ mensagem: 'Usuário removido com sucesso' });
});

// START
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});