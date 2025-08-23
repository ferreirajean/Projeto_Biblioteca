const API_URL = "http://localhost:3000";

document.addEventListener("DOMContentLoaded", () => {

    const formUsuario = document.getElementById("formUsuario");
    if (formUsuario) {
        formUsuario.addEventListener("submit", async e => {
            e.preventDefault();
            const usuario = {
                nome: document.getElementById("nomeUsuario").value.trim(),
                email: document.getElementById("emailUsuario").value.trim(),
                telefone: document.getElementById("telefoneUsuario").value.trim(),
                endereco: document.getElementById("enderecoUsuario").value.trim()
            };

            try {
                const res = await fetch(`${API_URL}/usuarios`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(usuario)
                });
                if (!res.ok) throw new Error("Erro ao salvar usuário");
                alert("Usuário cadastrado com sucesso!");
                formUsuario.reset();
            } catch (err) {
                alert("Erro: " + err.message);
            }
        });
    }

    const formLivro = document.getElementById("formLivro");
    if (formLivro) {
        formLivro.addEventListener("submit", async e => {
            e.preventDefault();
            const livro = {
                titulo: document.getElementById("tituloLivro").value.trim(),
                autor: document.getElementById("autorLivro").value.trim(),
                ano: document.getElementById("anoLivro").value.trim(),
                editora: document.getElementById("editoraLivro").value.trim(),
                isbn: document.getElementById("isbnLivro").value.trim()
            };

            try {
                const res = await fetch(`${API_URL}/livros`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(livro)
                });
                if (!res.ok) throw new Error("Erro ao salvar livro");
                alert("Livro cadastrado com sucesso!");
                formLivro.reset();
            } catch (err) {
                alert("Erro: " + err.message);
            }
        });
    }

    const formEmprestimo = document.getElementById("formEmprestimo");
    if (formEmprestimo) {
        const selectUsuario = document.getElementById("usuarioEmprestimo");
        const selectLivro = document.getElementById("livroEmprestimo");

        async function carregarOpcoes() {
            const usuarios = await fetch(`${API_URL}/usuarios`).then(r => r.json());
            usuarios.forEach(u => {
                const opt = document.createElement("option");
                opt.value = u.id_usuario;
                opt.textContent = u.nome;
                selectUsuario.appendChild(opt);
            });

            const livros = await fetch(`${API_URL}/livros`).then(r => r.json());
            livros.forEach(l => {
                const opt = document.createElement("option");
                opt.value = l.id_livro;
                opt.textContent = l.titulo;
                selectLivro.appendChild(opt);
            });
        }
        carregarOpcoes();

        formEmprestimo.addEventListener("submit", async e => {
            e.preventDefault();
            const emprestimo = {
                id_usuario: selectUsuario.value,
                id_livro: selectLivro.value,
                data_devolucao: document.getElementById("dataDevolucao").value
            };

            try {
                const res = await fetch(`${API_URL}/emprestimos`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(emprestimo)
                });
                if (!res.ok) throw new Error("Erro ao registrar empréstimo");
                alert("Empréstimo registrado com sucesso!");
                formEmprestimo.reset();
            } catch (err) {
                alert("Erro: " + err.message);
            }
        });
    }

    const tabelaEmprestimos = document.querySelector("#tabelaEmprestimos tbody");
    if (tabelaEmprestimos) {
        async function atualizarTabela() {
            tabelaEmprestimos.innerHTML = "";
            const emprestimos = await fetch(`${API_URL}/emprestimos`).then(r => r.json());

            emprestimos.forEach(emp => {
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td>${emp.usuario}</td>
                    <td>${emp.livro}</td>
                    <td>${emp.data_devolucao}</td>
                    <td>${emp.status}</td>
                    <td>
                        <button onclick="alterarStatus(${emp.id_emprestimo}, 'Devolvido')">Devolver</button>
                        <button onclick="excluirEmprestimo(${emp.id_emprestimo})">Excluir</button>
                    </td>
                `;
                tabelaEmprestimos.appendChild(tr);
            });
        }
        atualizarTabela();

        window.alterarStatus = async function(id, novoStatus) {
            await fetch(`${API_URL}/emprestimos/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: novoStatus })
            });
            atualizarTabela();
        };

        window.excluirEmprestimo = async function(id) {
            await fetch(`${API_URL}/emprestimos/${id}`, { method: "DELETE" });
            atualizarTabela();
        };
    }
});
