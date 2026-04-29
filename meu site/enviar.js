const API_PARTICIPANTES = 'http://localhost:3000/api/participantes';

const formEnviar = document.getElementById('formEnviar');
const statusEnvio = document.getElementById('statusEnvio');
const senhaAdmin = document.getElementById('senhaAdmin');
const btnVerInscricoes = document.getElementById('btnVerInscricoes');
const listaParticipantes = document.getElementById('listaParticipantes');

const SENHA_OWNER = 'admin123'; // troque para sua senha real ou gere algo seguro

formEnviar.addEventListener('submit', (e) => {
  e.preventDefault();
  statusEnvio.style.display = 'none';

  const nome = document.getElementById('nomeEnviar').value;
  const ideia = document.getElementById('ideiaEnviar').value;
  const mensagem = document.getElementById('mensagemEnviar').value;

  // Simula envio de ideia para o admin (arquivos não são salvos no banco neste exemplo).
  statusEnvio.textContent = 'Ideia enviada com sucesso! Obrigado.';
  statusEnvio.style.display = 'block';

  formEnviar.reset();
});

btnVerInscricoes.addEventListener('click', async () => {
  const senha = senhaAdmin.value;
  if (senha !== SENHA_OWNER) {
    alert('Senha inválida. Apenas o owner pode ver as inscrições.');
    return;
  }

  try {
    const response = await fetch(API_PARTICIPANTES);
    if (!response.ok) {
      throw new Error('Falha ao buscar participantes');
    }

    const participantes = await response.json();
    if (participantes.length === 0) {
      listaParticipantes.innerHTML = '<p>Nenhum participante cadastrado ainda.</p>';
      return;
    }

    listaParticipantes.innerHTML = `<table border="1" cellpadding="6" style="width:100%; border-collapse:collapse;"><thead><tr><th>ID</th><th>Nome</th><th>Idade</th><th>Gênero</th><th>Sexualidade</th><th>Estado</th><th>Email</th><th>Data</th></tr></thead><tbody>${participantes
      .map((p) => `<tr><td>${p.id}</td><td>${p.nome}</td><td>${p.idade}</td><td>${p.genero}</td><td>${p.sexualidade}</td><td>${p.estado}</td><td>${p.email}</td><td>${new Date(p.data_cadastro).toLocaleString('pt-BR')}</td></tr>`)
      .join('')}</tbody></table>`;
  } catch (error) {
    console.error(error);
    listaParticipantes.innerHTML = '<p>Erro ao carregar participantes. Verifique o servidor.</p>';
  }
});
