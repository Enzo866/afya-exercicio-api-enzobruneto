// Importar Express
const express = require('express');

// Criar app Express
const app = express();
// Constante para a porta padrão
const PORT = 3000;

// Middlewares
app.use(express.json());

// Rota inicial
app.get('/', (req, res) => {
    const paginaHtml = `
        <!DOCTYPE html>
        <html>
        <head><title>Acervo de Livros</title></head>
        <body style="background-color: #f4f4f4; color: #333; font-family: sans-serif; text-align: center; padding: 50px;">
            <h1>Biblioteca Digital - API</h1>
            <p>Use os endpoints <strong>/livros</strong> para gerenciar o acervo.</p>
        </body>
        </html>
    `;
    res.send(paginaHtml);
});

// 1. GET: Retorna todos os livros
app.get('/livros', (req, res) => {
    const { genero } = req.query;
    
    if (genero) {
        const livrosFiltrados = livros.filter(livro => {
            // Filtro case-insensitive
            if (genero && typeof genero === 'string' 
                && !livro.genero.toLowerCase().includes(genero.toLowerCase())) {
                return false;
            }
            return true;
        });
        return res.json(livrosFiltrados);
    }
    res.json(livros);
});

// 2. GET: Buscar por ID
app.get('/livros/:id', (req, res) => {
    const id = Number(req.params.id);
    const livro = livros.find(l => l.id === id);

    if (!livro) {
        return res.status(404).json({ erro: "Livro não encontrado." });
    }

    res.json(livro);
});

// 3. POST: Cadastrar novo livro
app.post('/livros', (req, res) => {
    const { titulo, autor, ano, genero } = req.body;

    // 400 Bad Request
    if (!titulo || !autor || !ano || !genero) {
        return res.status(400).json({
            erro: "Título, autor, ano e gênero são campos obrigatórios"
        });
    }

    const novoLivro = new Livro(
        proximoId++,
        titulo,
        autor,
        ano,
        genero
    );

    livros.push(novoLivro);

    // 201 Created
    res.status(201).json(novoLivro);
});

// 4. PUT: Atualização integral 
app.put('/livros/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = livros.findIndex(l => l.id === id);

    if (index < 0) {
        return res.status(404).json({ erro: "Livro não encontrado"});
    }

    const { titulo, autor, ano, genero } = req.body;
    
    // 400 Bad Request
    if (!titulo || !autor || !ano || !genero) {
        return res.status(400).json({
            erro: "Todos os campos são obrigatórios para atualização integral (PUT)"
        });
    }

    livros[index].titulo = titulo;
    livros[index].autor = autor;
    livros[index].ano = ano;
    livros[index].genero = genero;

    res.status(200).json(livros[index]);
});

// 5. PATCH: Atualização parcial
app.patch('/livros/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = livros.findIndex(l => l.id === id);

    if (index < 0) {
        return res.status(404).json({ erro: "Livro não encontrado." });
    }

    const { titulo, genero } = req.body;
    
    if (!titulo && !genero) {
        return res.status(400).json({ 
            erro: "Informe 'titulo' ou 'genero' para atualizar"
        });
    }

    if (titulo) livros[index].titulo = titulo;
    if (genero) livros[index].genero = genero;

    res.status(200).json(livros[index]);
});

// 6. DELETE: Remover um livro
app.delete('/livros/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = livros.findIndex(l => l.id === id);

    if (index >= 0) {
        livros.splice(index, 1);
    }

    res.status(204).send();
});

// Inicialização do Servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em: http://localhost:${PORT}`);
});

// Modelo
class Livro {
    constructor(id, titulo, autor, ano, genero) {
        this.id = id;
        this.titulo = titulo;
        this.autor = autor;
        this.ano = ano;
        this.genero = genero;
        this.dataDeCadastro = new Date().toLocaleString('pt-BR');
    }
}

// Banco de dados em memória
let livros = [];
// Controle do ID autoincremento
let proximoId = 1;