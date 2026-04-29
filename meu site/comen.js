const form = document.getElementById("formComentario");
const lista = document.getElementById("listaComentarios");

let comentarios = JSON.parse(localStorage.getItem("comentarios")) || [];

function salvar(){
    localStorage.setItem("comentarios", JSON.stringify(comentarios));
}

function renderizar(){
    lista.innerHTML = "";

    comentarios.forEach((c, i) => {
        const div = document.createElement("div");
        div.classList.add("comentario");

        div.innerHTML = `
            <h3>${c.nome}</h3>
            <p>${c.texto}</p>
            <button onclick="editar(${i})">Editar</button>
            <button onclick="excluir(${i})">Excluir</button>
        `;

        lista.appendChild(div);
    });
}

form.addEventListener("submit", function(e){
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const texto = document.getElementById("textoComentario").value;

    comentarios.push({ nome, texto });

    salvar();
    renderizar();
    form.reset();
});

function editar(i){
    const novo = prompt("Editar comentário:", comentarios[i].texto);
    if(novo){
        comentarios[i].texto = novo;
        salvar();
        renderizar();
    }
}

function excluir(i){
    comentarios.splice(i, 1);
    salvar();
    renderizar();
}

renderizar();