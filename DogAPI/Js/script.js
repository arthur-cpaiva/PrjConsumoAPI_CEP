
document.getElementById('racaForm').addEventListener('submit', function (event) {
    // document.getElementById('cepForm'): procura no HTML um elemento com o ID cepForm (nosso formulário).
    // .addEventListener('submit', ...): diz ao navegador: “Quando o formulário for enviado, execute esta função”.
    // function(event): é a função que será executada quando o formulário for enviado. O event é um objeto que contém informações sobre o que aconteceu.


    event.preventDefault(); // Evita que a página recarregue
    // Isso impede que a página recarregue quando o formulário for enviado. Normalmente, o navegador recarrega a página, mas aqui queremos evitar isso para fazer tudo com JavaScript.




    let raca = document.getElementById("raca").value.toLowerCase().trim();
    // mudou de const para let e adicionou toLowerCase().trim();

    if (!/^[A-Za-z\s]+$/.test(raca)) {
        alert('Por favor, digite uma raça válida.');
        return;
    }

    // Verifica se a raça é válida (apenas letras e espaços).
    // /^[A-Za-z\s]+$/.test(raca) é uma expressão regular (um tipo de verificação de texto).
    // Se a raça for inválida, mostra um alerta e para a execução com return.

    fetch(`https://dog.ceo/api/breed/${raca}/images`)
        // fetch é uma função que faz uma requisição (pedido) para a internet.
        // Aqui, estamos pedindo os dados da raça para o site do Dog CEO.
        // O ${raca} insere o valor digitado dentro do link.
        .then(response => response.json())
        // Quando a resposta da internet chegar, transformamos ela em formato JSON (um tipo de texto que o JavaScript entende como objeto).
        .then(data => {
            // Agora temos os dados da raça dentro da variável data.
            if (data.status === "error") {
                document.getElementById('resultado').innerHTML = 'Raça não encontrada.';
                return;
            } else {
                let imagens = "";

                for (let i = 0; i < 3; i++) {
                    imagens = imagens + `
                        <img src="${data.message[i]}"
                             alt="${raca}">`;
                }


                document.getElementById('resultado').innerHTML =
                    `<h3>Fotos da raça ${raca}</h3> ${imagens}`;
            }
            // Se a API disser que o CEP não existe(data.erro), mostramos uma mensagem de erro.
            // Caso contrário, mostramos os dados do endereço na tela.
        })
        .catch(error => {
            console.error('Erro ao buscar a raça:', error);
            document.getElementById('resultado').innerHTML = 'Erro ao buscar a raça.';
        });
});
// Se acontecer algum erro (como falta de internet), mostramos uma mensagem de erro no console e na tela.

// Resumo Final
// O código espera o usuário digitar uma raça.
// Verifica se a raça é válida.
// Busca os dados na internet usando a API do Dog CEO.
// Mostra o endereço na tela ou uma mensagem de erro.



