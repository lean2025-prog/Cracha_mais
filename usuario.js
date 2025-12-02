class Usuario {
    constructor(nome, idade, funcao, foto) {
        this.nome = nome;
        this.idade = idade;
        this.funcao = funcao;
        this.foto = foto || "https://cdn-icons-png.flaticon.com/512/149/149071.png";
    }

    exibirDetalhes() {
        return `
            <div class="cracha-container">
                <div class="cracha-label">PRÉ-VISUALIZAÇÃO</div>

                <div class="cracha-topo"></div>
                
                <img src="${this.foto}" class="cracha-foto">
                
                <div class="cracha-info">
                    <div class="cracha-nome">${this.nome}</div>
                    <div class="cracha-funcao">${this.funcao}</div>
                    <div class="cracha-idade">Idade: ${this.idade} anos</div>
                </div>

                <div class="cracha-footer"></div>
            </div>
        `;
    }
}

// =================================================
// FUNÇÃO 1: BOTÃO "EXIBIR DETALHES" (COM FOTO)
// =================================================
function criarUsuario() {
    try {
        var inputNome = document.getElementById('inputNome');
        var inputIdade = document.getElementById('inputIdade');
        var inputFuncao = document.getElementById('inputFuncao');
        // Pegamos o campo de arquivo
        var inputFoto = document.getElementById('foto');

        // --- FUNÇÃO INTERNA PARA SALVAR E REDIRECIONAR ---
        // Criamos essa função auxiliar para ser chamada só quando a foto estiver pronta
        function finalizarProcesso(fotoBase64) {
             var novoUsuario = new Usuario(
                inputNome.value,
                Number(inputIdade.value),
                inputFuncao.value,
                fotoBase64 // Passamos a foto (texto ou null) para a classe
            );

            // Salva no navegador
            localStorage.setItem('dadosParaCracha', JSON.stringify(novoUsuario));

            // Redireciona para a página visualizacao.html
            window.location.href = "visualizacao.html";
        }
        // --------------------------------------------------

        // VERIFICAÇÃO DA FOTO (A mágica acontece aqui)
        if (inputFoto.files && inputFoto.files[0]) {
            // Se tem arquivo selecionado, precisamos ler ele
            var reader = new FileReader();

            // Quando o leitor terminar de ler o arquivo, ele executa isso:
            reader.onload = function(e) {
                // e.target.result é a sua imagem convertida em texto Base64
                finalizarProcesso(e.target.result);
            };

            // Manda o leitor começar a ler o arquivo como uma URL de dados (Base64)
            reader.readAsDataURL(inputFoto.files[0]);

        } else {
            // Se NÃO tem foto selecionada, chama a função passando null pra foto
            finalizarProcesso(null);
        }

    } catch (erro) {
        console.log("Erro ao processar.");
        // Se der erro grave, tenta redirecionar mesmo assim
        window.location.href = "visualizacao.html";
    }
}

// =================================================
// FUNÇÃO 2: BOTÃO "SALVAR" (Mantive igual)
// =================================================
function CadastrarUsuario() {
    try {
        var inputNome = document.getElementById('inputNome');
        var inputIdade = document.getElementById('inputIdade');
        var inputFuncao = document.getElementById('inputFuncao');

        // Aqui não precisamos da foto, então passamos null
        var novoUsuario = new Usuario(
            inputNome.value,
            Number(inputIdade.value),
            inputFuncao.value,
            null 
        );

        localStorage.setItem('dadosCadastro', JSON.stringify(novoUsuario));
    } catch (erro) {
        console.log("Erro ao salvar.");
    }
    window.location.href = "confirmacao.html";
}

// =================================================
// LÓGICA AUTOMÁTICA (RODA AO CARREGAR A PÁGINA)
// =================================================
// =================================================
// LÓGICA AUTOMÁTICA (RODA AO CARREGAR A PÁGINA)
// =================================================
// =================================================
// LÓGICA AUTOMÁTICA (RODA AO CARREGAR A PÁGINA)
// =================================================
window.onload = function() {
    
    // 1. LÓGICA DA PÁGINA DE VISUALIZAÇÃO (CRACHÁ)
    var divResultado = document.getElementById('area-visualizacao');
    if (divResultado) {
        var dados = localStorage.getItem('dadosParaCracha');
        if (dados) {
            var obj = JSON.parse(dados);
            // Passa a foto (se existir) ou null
            var usuario = new Usuario(obj.nome, obj.idade, obj.funcao, obj.foto);
            divResultado.innerHTML = usuario.exibirDetalhes();
        }
    }

    // 2. LÓGICA DA PÁGINA DE SUCESSO (CONFIRMAÇÃO)
    var divMensagem = document.getElementById('mensagem-box');
    if (divMensagem) {
        var dadosSalvos = localStorage.getItem('dadosCadastro');
        if (dadosSalvos) {
            var obj = JSON.parse(dadosSalvos);
            divMensagem.innerText = "Seu crachá foi salvo, " + obj.nome + "!";
        } else {
            divMensagem.innerText = "Seu crachá foi salvo!";
        }
    }

    // --- 3. (NOVO) LÓGICA DA PÁGINA DE CADASTRO (PREENCHER CAMPOS) ---
    // Verifica se o campo 'inputNome' existe (só existe na index.html)
    var campoNome = document.getElementById('inputNome');
    
    if (campoNome) {
        // Tenta pegar os últimos dados que usamos para gerar o crachá
        var dadosAntigos = localStorage.getItem('dadosParaCracha');

        if (dadosAntigos) {
            var obj = JSON.parse(dadosAntigos);
            
            // Preenche os campos de texto automaticamente
            campoNome.value = obj.nome;
            document.getElementById('inputIdade').value = obj.idade;
            document.getElementById('inputFuncao').value = obj.funcao;
        }
    }
};