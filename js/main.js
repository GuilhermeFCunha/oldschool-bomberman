// Data de lançamento (horário de Brasília)
const LANCAMENTO = new Date('2027-04-26T00:00:00-03:00');

// Contagem regressiva
const contagem = document.getElementById('contagem');
const campos = {};
contagem.querySelectorAll('[data-unidade]').forEach((el) => {
  campos[el.dataset.unidade] = el;
});

function atualizarContagem() {
  const restante = LANCAMENTO - Date.now();

  if (restante <= 0) {
    contagem.innerHTML = '<p class="contagem__titulo"><strong>Já disponível nas lojas!</strong></p>';
    clearInterval(intervalo);
    return;
  }

  const segundos = Math.floor(restante / 1000);
  campos.dias.textContent = Math.floor(segundos / 86400);
  campos.horas.textContent = String(Math.floor(segundos / 3600) % 24).padStart(2, '0');
  campos.minutos.textContent = String(Math.floor(segundos / 60) % 60).padStart(2, '0');
  campos.segundos.textContent = String(segundos % 60).padStart(2, '0');
}

const intervalo = setInterval(atualizarContagem, 1000);
atualizarContagem();

// Menu no celular
const botaoMenu = document.querySelector('.topo__menu-btn');
const menu = document.getElementById('menu');

botaoMenu.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  botaoMenu.setAttribute('aria-expanded', aberto);
});

menu.addEventListener('click', (evento) => {
  if (evento.target.tagName === 'A') {
    menu.classList.remove('aberto');
    botaoMenu.setAttribute('aria-expanded', false);
  }
});

// Botões das edições preenchem o formulário
const seletorEdicao = document.getElementById('edicao');

document.querySelectorAll('[data-edicao]').forEach((botao) => {
  botao.addEventListener('click', () => {
    seletorEdicao.value = botao.dataset.edicao;
    document.getElementById('reserva').scrollIntoView();
    document.getElementById('nome').focus({ preventScroll: true });
  });
});

// Formulário de reserva (não envia nada, só confirma na tela)
const formulario = document.getElementById('formulario');
const mensagem = document.getElementById('formulario-ok');

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const nome = formulario.nome.value.trim().split(' ')[0];
  const edicao = seletorEdicao.options[seletorEdicao.selectedIndex].text.split(' · ')[0];

  mensagem.textContent = `Valeu, ${nome}! Sua reserva do ${edicao} está garantida. Fique de olho no seu e-mail.`;
  mensagem.hidden = false;
  formulario.reset();
});

// Filtro das montarias
const filtros = document.querySelectorAll('[data-filtro]');
const montarias = document.querySelectorAll('.montaria');

filtros.forEach((filtro) => {
  filtro.addEventListener('click', () => {
    filtros.forEach((outro) => {
      outro.classList.toggle('ativo', outro === filtro);
      outro.setAttribute('aria-pressed', outro === filtro);
    });

    montarias.forEach((montaria) => {
      montaria.hidden = filtro.dataset.filtro !== 'todas' && montaria.dataset.tipo !== filtro.dataset.filtro;
    });
  });
});

// Senhas secretas
const SENHAS = {
  '7777': {
    mensagem: 'Golden Bomber! O logo agora é de ouro.',
    efeito: () => document.getElementById('logo').classList.toggle('dourado'),
    alvo: 'inicio',
  },
  '5656': {
    mensagem: 'Hyper Bomber! Os vilões estão no máximo.',
    efeito: () => document.querySelector('.viloes').classList.toggle('viloes--hyper'),
    alvo: 'viloes',
  },
  '0164': {
    mensagem: 'Mais montarias liberadas! Os ovos estão chacoalhando.',
    efeito: () => {
      const lista = document.querySelector('.montarias');
      lista.classList.remove('montarias--liberadas');
      void lista.offsetWidth; // reinicia a animação
      lista.classList.add('montarias--liberadas');
    },
    alvo: 'montarias',
  },
};

const formSenha = document.getElementById('form-senha');
const campoSenha = document.getElementById('senha');
const resultadoSenha = document.getElementById('senha-resultado');

formSenha.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const senha = SENHAS[campoSenha.value];
  campoSenha.value = '';

  if (!senha) {
    resultadoSenha.textContent = 'Senha inválida. Tente de novo.';
    return;
  }

  senha.efeito();
  resultadoSenha.textContent = senha.mensagem;
  setTimeout(() => document.getElementById(senha.alvo).scrollIntoView(), 700);
});
