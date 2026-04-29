const form = document.getElementById("formCadastro");
const mensagem = document.getElementById("mensagemFinal");
const lista = document.getElementById("listaParticipantes");
const API_URL = 'http://localhost:3000/api/participantes';

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const idade = parseInt(document.getElementById("idade").value);
  const genero = document.getElementById("genero").value;
  const sexualidade = document.getElementById("sexualidade").value;
  const estado = document.getElementById("estado").value;
  const email = document.getElementById("email").value;

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nome, idade, genero, sexualidade, estado, email })
    });

    if (response.ok) {
      const data = await response.json();
      console.log('Cadastro realizado:', data);

      mensagem.textContent = 'Cadastro realizado com sucesso!';
      mensagem.style.display = 'block';

      form.reset();
      carregarParticipantes();

      setTimeout(() => {
        mensagem.style.display = 'none';
      }, 2500);
    } else {
      const error = await response.json();
      alert('Erro no cadastro: ' + (error.erro || 'Erro desconhecido'));
    }
  } catch (error) {
    console.error('Erro ao enviar cadastro:', error);
    alert('Erro ao conectar com o servidor. Certifique-se de que o servidor está rodando em http://localhost:3000');
  }
});

async function carregarParticipantes() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Erro ao buscar participantes');
    const participantes = await response.json();
    renderizarParticipantes(participantes);
  } catch (error) {
    console.error(error);
    lista.innerHTML = '<p style="color:red;">Erro ao carregar participantes.</p>';
  }
}

function renderizarParticipantes(participantes) {
  if (!participantes || participantes.length === 0) {
    lista.innerHTML = '<p>Nenhum participante cadastrado ainda.</p>';
    return;
  }

  lista.innerHTML = participantes.map(p => {
    return `
      <div class="item-participante" style="border:1px solid #ccc; padding:12px; margin-bottom:10px; border-radius:8px;">
        <p><strong>${p.nome}</strong> (${p.idade} anos) - ${p.genero}, ${p.sexualidade} - ${p.estado}</p>
        <p>Email: ${p.email}</p>
        <p>Cadastro: ${new Date(p.data_cadastro).toLocaleString('pt-BR')}</p>
        <button onclick="editarParticipante(${p.id})">Editar</button>
        <button onclick="excluirParticipante(${p.id})" style="margin-left:8px;">Excluir</button>
      </div>
    `;
  }).join('');
}

window.editarParticipante = async function(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error('Participante não encontrado');
    const p = await res.json();

    const novoNome = prompt('Nome:', p.nome);
    if (!novoNome) return;

    const novaIdade = prompt('Idade:', p.idade);
    if (!novaIdade || isNaN(novaIdade) || Number(novaIdade) < 18) {
      alert('Idade inválida!');
      return;
    }

    const novoGenero = prompt('Gênero:', p.genero);
    const novaSexualidade = prompt('Sexualidade:', p.sexualidade);
    const novoEstado = prompt('Estado:', p.estado);
    const novoEmail = prompt('Email:', p.email);

    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        nome: novoNome,
        idade: Number(novaIdade),
        genero: novoGenero,
        sexualidade: novaSexualidade,
        estado: novoEstado,
        email: novoEmail
      })
    });

    if (response.ok) {
      alert('Participante atualizado com sucesso!');
      carregarParticipantes();
    } else {
      const err = await response.json();
      alert('Erro ao atualizar: ' + (err.erro || 'Erro desconhecido'));
    }
  } catch (error) {
    console.error(error);
    alert('Erro ao editar participante.');
  }
};

window.excluirParticipante = async function(id) {
  if (!confirm('Tem certeza que deseja excluir este participante?')) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (response.ok) {
      alert('Participante excluído.');
      carregarParticipantes();
    } else {
      const err = await response.json();
      alert('Erro ao excluir: ' + (err.erro || 'Erro desconhecido'));
    }
  } catch (error) {
    console.error(error);
    alert('Erro ao excluir participante.');
  }
};

carregarParticipantes();
