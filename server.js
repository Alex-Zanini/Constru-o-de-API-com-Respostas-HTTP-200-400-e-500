const express = require("express");
const app = express();
const usuarios = [];

app.use(express.json());

//Endpoint que retorna HTTP 200 (OK)
app.get("/status", (req, res) => {
  res.status(200).json({
    status: "API funcionando",
    hora: new Date().toISOString(),
  });
});

app.post("/usuarios", (req, res) => {
  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).json({ erro: "Dados inválidos ou incompletos." });
  }

  const novoUsuario = {
    id: usuarios.length + 1,
    nome,
    email,
  };

  usuarios.push(novoUsuario);

  res.status(201).json({
    mensagem: "Usuário cadastrado com sucesso!",
    usuario: novoUsuario,
  });
});

//GET /usuarios → Lista todos os usuários
app.get("/usuarios", (req, res) => {
  res.status(200).json({
    total: usuarios.length,
    usuarios,
  });
});

//Endpoint que retorna HTTP 500 (Erro Interno)
app.get("/forcar-erro", (req, res) => {
  try {
    // Simulando erro
    let resultado = naoExiste.funcao();
    res.json({ resultado });
  } catch (error) {
    res.status(500).json({
      erro: "Erro interno no servidor",
    });
  }
});

// Inicialização do servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
