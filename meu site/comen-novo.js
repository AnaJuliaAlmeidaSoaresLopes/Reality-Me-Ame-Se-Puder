const form = document.getElementById("formComentario");
const lista = document.getElementById("listaComentarios");

const API_URL = 'http://localhost:3000/api/comentarios';

// Carregar comentários ao inicializar
carregarComentarios();

async function carregarComentarios() {
  try {
    const response = await fetch(API_URL);
    const comentarios = await response.json();
    renderizar(comentarios);
  } catch (error) {
    console.error('Erro ao carregar comentários:', error);
  }
}

function renderizar(comentarios) {
  lista.innerHTML = "";

  comentarios.forEach((c) => {
    const div = document.createElement("div");
    div.classList.add("comentario");

    const dataCriacao = new Date(c.data_criacao).toLocaleDateString('pt-BR');

    div.innerHTML = `
      <h3>${c.nome}</h3>
      <p>${c.texto}</p>
      <small>${dataCriacao}</small>
      <button onclick="editarComentario(${c.id}, '${c.texto.replace(/'/g, "\\'")}')">Editar</button>
      <button onclick="excluirComentario(${c.id})">Excluir</button>
    `;

    lista.appendChild(div);
  });
}

form.addEventListener("submit", async function(e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const texto = document.getElementById("textoComentario").value;

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nome, texto })
    });

    if (response.ok) {
      form.reset();
      carregarComentarios();
    } else {
      alert('Erro ao publicar comentário');
    }
  } catch (error) {
    console.error('Erro ao publicar comentário:', error);
    alert('Erro ao conectar com o servidor');
  }
});

async function editarComentario(id, textoAtual) {
  const novoTexto = prompt("Editar comentário:", textoAtual);
  if (novoTexto && novoTexto.trim()) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ texto: novoTexto })
      });

      if (response.ok) {
        carregarComentarios();
      } else {
        alert('Erro ao editar comentário');
      }
    } catch (error) {
      console.error('Erro ao editar comentário:', error);
      alert('Erro ao conectar com o servidor');
    }
  }
}

async function excluirComentario(id) {
  if (confirm('Tem certeza que deseja excluir este comentário?')) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        carregarComentarios();
      } else {
        alert('Erro ao excluir comentário');
      }
    } catch (error) {
      console.error('Erro ao excluir comentário:', error);
      alert('Erro ao conectar com o servidor');
    }
  }
}
