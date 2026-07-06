// 1. Selecionando os elementos da tela que vamos usar
const campoSenha = document.getElementById('campo-senha');
const btnMenos = document.getElementById('btn-menos');
const btnMais = document.getElementById('btn-mais');
const tamanhoTexto = document.getElementById('tamanho-texto');
const btnGerar = document.getElementById('btn-gerar');

// 2. Variável para guardar o tamanho atual da senha (começa em 12, igual ao seu HTML)
let tamanhoSenha = 12;

// 3. Banco de caracteres que serão usados para criar a senha
const caracteres = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-';

// 4. Função para atualizar o número de caracteres que aparece na tela
function atualizarTamanho() {
    tamanhoTexto.textContent = tamanhoSenha;
}

// 5. Configurando o botão de menos (-)
btnMenos.addEventListener('click', () => {
    if (tamanhoSenha > 4) { // Evita que a senha fique menor que 4 caracteres
        tamanhoSenha--;
        atualizarTamanho();
    }
});

// 6. Configurando o botão de mais (+)
btnMais.addEventListener('click', () => {
    if (tamanhoSenha < 30) { // Evita que a senha fique gigante e quebre o layout
        tamanhoSenha++;
        atualizarTamanho();
    }
});

// 7. Função principal para gerar a senha aleatória
function gerarSenha() {
    let senhaAleatoria = '';
    
    // Esse laço roda a quantidade de vezes baseada no tamanho da senha escolhido
    for (let i = 0; i < tamanhoSenha; i++) {
        // Sorteia um índice aleatório dentro da nossa string de caracteres
        const indiceAleatorio = Math.floor(Math.random() * caracteres.length);
        // Adiciona o caractere sorteado à senha
        senhaAleatoria += caracteres[indiceAleatorio];
    }
    
    // Coloca a senha gerada dentro do campo de texto
    campoSenha.value = senhaAleatoria;
}

// 8. Configurando o botão "Gerar Senha" para rodar a função quando clicado
btnGerar.addEventListener('click', gerarSenha);