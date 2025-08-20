function getDados(chave) {
    return JSON.parse(localStorage.getItem(chave)) || [];
}
function salvarDados(chave, dados) {
    localStorage.setItem(chave, JSON.stringify(dados));
}

document.addEventListener("DOMContentLoaded", () => {
    const formUsuario = document.getElementById("formUsuario");
    if (formUsuario) {
        formUsuario.addEventListener("submit", e => {
            e.preventDefault();
            const nome = document.getElementById("nomeUsuario").value.trim();
            const email = document.getElementById("emailUsuario").value.trim();
            const telefone = document.getElementById("telefoneUsuario").value.trim();
            const endereco = document.getElementById("enderecoUsuario").value.trim();

            if (!/\S+@\S+\.\S+/.test(email)) {
                alert("Email inválido!");
                return;
            }

            let usuarios = getDados("usuarios");
            if (usuarios.find(u => u.email === email)) {
                alert("E-mail já cadastrado!");
                return;
            }

            usuarios.push({ nome, email, telefone, endereco });
            salvarDados("usuarios", usuarios);
            alert("Usuário cadastrado com sucesso!");
            formUsuario.reset();
        });
    }

    
    const formLivro = document.getElementById("formLivro");
    if (formLivro) {
        formLivro.addEventListener("submit", e => {
            e.preventDefault();
            const titulo = document.getElementById("tituloLivro").value.trim();
            const autor = document.getElementById("autorLivro").value.trim();
            const ano = document.getElementById("anoLivro").value.trim();
            const editora = document.getElementById("editoraLivro").value.trim();
            const isbn = document.getElementById("isbnLivro").value.trim();

            let livros = getDados("livros");
            if (livros.find(l => l.isbn === isbn)) {
                alert("ISBN já cadastrado!");
                return;
            }

            livros.push({ titulo, autor, ano, editora, isbn });
            salvarDados("livros", livros);
            alert("Livro cadastrado com sucesso!");
            formLivro.reset();
        });
    }

    const formEmprestimo = document.getElementById("formEmprestimo");
    if (formEmprestimo) {
        const selectUsuario = document.getElementById("usuarioEmprestimo");
        const selectLivro = document.getElementById("livroEmprestimo");

        getDados("usuarios").forEach(u => {
            const opt = document.createElement("option");
            opt.value = u.email;
            opt.textContent = u.nome;
            selectUsuario.appendChild(opt);
        });

        getDados("livros").forEach(l => {
            const opt = document.createElement("option");
            opt.value = l.isbn;
            opt.textContent = l.titulo;
            selectLivro.appendChild(opt);
        });

        formEmprestimo.addEventListener("submit", e => {
            e.preventDefault();
            const usuario = selectUsuario.value;
            const livro = selectLivro.value;
            const dataDevolucao = document.getElementById("dataDevolucao").value;

            let emprestimos = getDados("emprestimos");
            if (emprestimos.find(emp => emp.livro === livro && emp.status === "Ativo")) {
                alert("Livro já emprestado!");
                return;
            }

            emprestimos.push({ usuario, livro, dataDevolucao, status: "Ativo" });
            salvarDados("emprestimos", emprestimos);
            alert("Empréstimo registrado!");
            formEmprestimo.reset();
        });
    }

    
    const tabelaEmprestimos = document.querySelector("#tabelaEmprestimos tbody");
    if (tabelaEmprestimos) {
        function atualizarTabela() {
            tabelaEmprestimos.innerHTML = "";
            getDados("emprestimos").forEach((emp, index) => {
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td>${emp.usuario}</td>
                    <td>${emp.livro}</td>
                    <td>${emp.dataDevolucao}</td>
                    <td>${emp.status}</td>
                    <td>
                        <button onclick="alterarStatus(${index}, 'Devolvido')">Devolver</button>
                        <button onclick="excluirEmprestimo(${index})">Excluir</button>
                    </td>
                `;
                tabelaEmprestimos.appendChild(tr);
            });
        }
        atualizarTabela();
        window.alterarStatus = function(index, novoStatus) {
            let emprestimos = getDados("emprestimos");
            emprestimos[index].status = novoStatus;
            salvarDados("emprestimos", emprestimos);
            atualizarTabela();
        };
        window.excluirEmprestimo = function(index) {
            let emprestimos = getDados("emprestimos");
            emprestimos.splice(index, 1);
            salvarDados("emprestimos", emprestimos);
            atualizarTabela();
        };
    }
});