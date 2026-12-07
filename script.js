// Interações da landing page
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('participarForm');
  const nomeInput = document.getElementById('nome');
  const cta = document.getElementById('cta');

  // Habilita o botão quando houver texto
  const toggleCta = () => {
    const hasText = (nomeInput.value || '').trim().length > 1;
    cta.disabled = !hasText;
  };
  nomeInput.addEventListener('input', toggleCta);
  toggleCta();

  // Cronômetro visual de 40s (sem bloquear ações)
  const timerText = document.getElementById('timerText');
  const timerChip = document.getElementById('timerChip');
  if (timerText) {
    let seconds = 40;
    const fmt = (s) => {
      const m = Math.floor(s / 60).toString().padStart(2, '0');
      const r = (s % 60).toString().padStart(2, '0');
      return `${m}:${r}`;
    };
    timerText.textContent = fmt(seconds);
    const id = setInterval(() => {
      seconds = Math.max(0, seconds - 1);
      timerText.textContent = fmt(seconds);
      if (seconds === 0) {
        clearInterval(id);
        if (timerChip) timerChip.style.opacity = '0.9';
      }
    }, 1000);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = (nomeInput.value || '').trim();
    if (!nome) {
      nomeInput.focus();
      return;
    }

    // micro interação de carregamento
    cta.disabled = true;
    cta.textContent = 'Carregando…';
    cta.classList.add('loading');

    // guarda o nome e redireciona
    try { localStorage.setItem('participante_nome', nome); } catch (err) {}

    const url = new URL('quiz.html', window.location.href);
    url.searchParams.set('nome', nome);
    setTimeout(() => { window.location.href = url.toString(); }, 600);
  });

  // ===== Pop-ups de vencedores (fictícios) =====
  const toastRoot = document.querySelector('.toasts');
  const firstNames = [
    'António','Maria','José','Ana','Paulo','Teresa','Joaquim','Luísa','Mateus','Catarina',
    'Miguel','Joana','Pedro','Rosa','Domingos','Isabel','Sérgio','Helena','Carlos','Sandra',
    'Eduarda','Gilberto','Nádia','Fernando','Helder','Cláudia','Silvio','Raquel','Gerson','Vera'
  ];
  const lastNames = [
    'dos Santos','da Costa','Lourenço','Tavares','Mendes','Gomes','Ferreira','Pereira','Silva','Amaral',
    'Neto','Borges','Figueiredo','Matos','Cardoso','Barros','Duarte','França','Ribeiro','Vieira'
  ];

  // Gera um valor aleatório até 125.000 Kz (mínimo razoável)
  const randAmount = () => {
    const min = 25000; // pode variar, mas sempre <= 125k
    const max = 125000;
    const val = Math.floor(Math.random() * (max - min + 1)) + min;
    return Math.min(val, 125000);
  };
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const formatKz = (n) => `${n.toLocaleString('pt-PT')} Kz`;

  const showToast = () => {
    if (!toastRoot) return;
    const name = `${pick(firstNames)} ${pick(lastNames)}`;
    const amount = formatKz(randAmount());
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `
      <span class="icon" aria-hidden="true">🏆</span>
      <span class="msg"><strong>${name}</strong> acabou de ganhar <span class="amount">${amount}</span>!</span>
    `;
    toastRoot.appendChild(el);
    // Remover após animação (~2s)
    setTimeout(() => { el.remove(); }, 2200);
  };

  // Mostrar um logo após o carregamento e depois periodicamente
  setTimeout(showToast, 1500);
  setInterval(showToast, 10000 + Math.floor(Math.random() * 6000));
});