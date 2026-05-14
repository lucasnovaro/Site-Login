const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", async (e) => {

    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    try {

        const resposta = await fetch("http://localhost:3000/inscrever", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                nome,
                email
            })

        });

        console.log("STATUS:", resposta.status);

        const texto = await resposta.text();

        console.log("RESPOSTA BRUTA:", texto);

        const dados = JSON.parse(texto);

        alert(dados.mensagem);

    } catch (erro) {

        console.log("ERRO COMPLETO:", erro);

    }

});