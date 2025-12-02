// --- A CLASSE QUE A ATIVIDADE PEDIU ---
class Usuario {
    nome: string;
    idade: number;
    funcao: string;

    constructor(nome: string, idade: number, funcao: string) {
        this.nome = nome;
        this.idade = idade;
        this.funcao = funcao;
    }

    exibirDetalhes(): string {
        // Em vez de só console.log, vamos retornar o texto para por na tela
        return `
            <strong>Usuário Cadastrado:</strong><br>
            Nome: ${this.nome} <br>
            Idade: ${this.idade} anos <br>
            Função: ${this.funcao}
        `;
    }
}

// --- A LÓGICA PARA A PÁGINA (DOM) ---
function criarUsuario() {
    // 1. Pegar os elementos do HTML
    // O "as HTMLInputElement" serve pro TypeScript saber que isso é um campo de input
    const inputNome = document.getElementById('inputNome') as HTMLInputElement;
    const inputIdade = document.getElementById('inputIdade') as HTMLInputElement;
    const inputFuncao = document.getElementById('inputFuncao') as HTMLInputElement;
    const divResultado = document.getElementById('resultado') as HTMLDivElement;

    // 2. Criar o Objeto usando a Classe (Instanciar)
    const novoUsuario = new Usuario(
        inputNome.value,
        Number(inputIdade.value), // Converter string do input para number
        inputFuncao.value
    );

    // 3. Mostrar na tela chamando o método
    divResultado.innerHTML = novoUsuario.exibirDetalhes();
    
    // Opcional: Mostrar no console também (como backup)
    console.log("Usuário criado:", novoUsuario);
    window.location.href = "visualizacao.html";
}