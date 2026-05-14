const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "newsletter",
    password: "981929879",
    port: 5432,
});

app.post("/inscrever", async (req, res) => {

    try {

        const { nome, email } = req.body;

        await pool.query(
            "INSERT INTO inscritos (nome, email) VALUES ($1, $2)",
            [nome, email]
        );

        res.status(201).json({
            mensagem: "Cadastro realizado com sucesso!"
        });

    } catch (erro) {

    console.log("ERRO DO SERVIDOR:");
    console.log(erro);

    res.status(500).json({
        mensagem: "Erro ao cadastrar"
    });

}

});

pool.connect()
    .then(() => {
        console.log("Conectado ao PostgreSQL");
    })
    .catch((err) => {
        console.log("Erro ao conectar no banco:");
        console.log(err);
    });

app.listen(3000, () => {

    console.log("Servidor rodando na porta 3000");

});