// Quiz de Angola – lógica e dados
document.addEventListener('DOMContentLoaded', () => {
  const participant = new URLSearchParams(location.search).get('nome') || localStorage.getItem('participante_nome') || 'Participante';

  const QUESTIONS = [
    // Fáceis
    { id: 1, text: 'Qual é a capital de Angola?', options: ['Huambo', 'Benguela', 'Luanda', 'Lubango'], correct: 2, tag: 'easy' },
    { id: 2, text: 'Em que ano Angola se tornou independente de Portugal?', options: ['1961', '1975', '1980', '1972'], correct: 1, tag: 'easy' },
    { id: 3, text: 'Qual é a moeda oficial de Angola?', options: ['Real', 'Metical', 'Kwanza', 'Escudo'], correct: 2, tag: 'easy' },
    // Médias
    { id: 4, text: 'Quem foi o primeiro Presidente de Angola após a independência?', options: ['José Eduardo dos Santos', 'Jonas Savimbi', 'Agostinho Neto', 'Holden Roberto'], correct: 2, tag: 'medium' },
    { id: 5, text: 'Qual é o rio que atravessa a capital, Luanda?', options: ['Rio Cuanza', 'Rio Bengo', 'Rio Dande', 'Rio Cunene'], correct: 1, tag: 'medium' },
    { id: 6, text: 'Qual é o nome da rainha que resistiu à colonização portuguesa no século XVII?', options: ['Tchizé dos Santos', 'Rainha Nzinga Mbandi', 'Rainha Ginga Mbundu', 'Dona Ana Joaquina'], correct: 1, tag: 'medium' },
    { id: 7, text: 'Qual é o prato tradicional angolano preparado com funje e peixe seco?', options: ['Muamba de galinha', 'Calulu', 'Cabidela', 'Kitaba'], correct: 1, tag: 'medium' },
    { id: 8, text: 'Qual é o nome do escritor angolano autor de "Mayombe"?', options: ['Manuel Rui', 'Pepetela', 'José Luandino Vieira', 'António Jacinto'], correct: 1, tag: 'medium' },
    { id: 9, text: 'Em que província se localizam as famosas Quedas de Kalandula?', options: ['Huambo', 'Malanje', 'Lunda Norte', 'Uíge'], correct: 1, tag: 'medium' },
    { id: 10, text: 'Qual foi o principal recurso natural que sustentou a economia angolana após a independência?', options: ['Ouro', 'Petróleo', 'Madeira', 'Diamantes'], correct: 1, tag: 'medium' },
    // Difíceis
    { id: 11, text: 'Qual era o nome da capital do antigo Reino do Kongo?', options: ["M'banza Kongo", 'Soyo', 'Uíge', 'Zaire'], correct: 0, tag: 'hard' },
    { id: 12, text: 'Que tratado assinado em 1885 delimitou parte das fronteiras de Angola com a RDC?', options: ['Tratado de Tordesilhas', 'Tratado de Simulambuco', 'Tratado de Alvor', 'Tratado de Berlim'], correct: 1, tag: 'hard' },
    { id: 13, text: 'Nome da operação lançada pela África do Sul em 1987 na Batalha do Cuito Cuanavale?', options: ['Operação Hooper', 'Operação Pato Branco', 'Operação Savimbi', 'Operação Gato Preto'], correct: 0, tag: 'hard' },
    { id: 14, text: 'Antropólogo/missionário suíço que estudou culturas bantu de Angola?', options: ['Henri-Alexandre Junod', 'Carlos Estermann', 'António Agostinho Neto', 'José Redinha'], correct: 0, tag: 'hard' },
    { id: 15, text: 'Acordo que reconheceu a independência de Angola em 1975?', options: ['Acordo de Simulambuco', 'Acordo de Namibe', 'Acordo de Alvor', 'Acordo de Luena'], correct: 2, tag: 'hard' },
  ];

  const shuffle = (arr) => arr.sort(() => Math.random() - 0.5);

  // Seleção: 10 perguntas. 1ª e 2ª fáceis; 3ª difícil; demais aleatórias
  function buildQuizOrder() {
    const easy = shuffle(QUESTIONS.filter(q => q.tag === 'easy')).slice(0, 2);
    const hardPick = shuffle(QUESTIONS.filter(q => q.tag === 'hard')).slice(0, 1);
    const usedIds = new Set([...easy, ...hardPick].map(q => q.id));
    const remaining = shuffle(QUESTIONS.filter(q => !usedIds.has(q.id)));
    const rest = remaining.slice(0, 7);
    return [...easy, ...hardPick, ...rest];
  }

  const quiz = buildQuizOrder();

  // Plano de premiação por pergunta
  const RANGES = { easy: [6000, 9000], medium: [8000, 17000], hard: [15000, 30000] };
  const step = 500; // valores em múltiplos de 500 Kz para ajustes finos
  function randInRange(min, max) {
    const n = Math.floor(min / step) * step + Math.floor(Math.random() * ((max - min) / step + 1)) * step;
    return Math.min(max, Math.max(min, n));
  }
  let awards = quiz.map(q => {
    const [min, max] = RANGES[q.tag];
    return randInRange(min, max);
  });
  function sum(arr) { return arr.reduce((a, b) => a + b, 0); }
  function adjustToTotal(target) {
    let diff = target - sum(awards);
    let guard = 1000;
    while (diff !== 0 && guard-- > 0) {
      const inc = diff > 0;
      // encontra índice com margem
      const idxs = awards.map((v, i) => {
        const [min, max] = RANGES[quiz[i].tag];
        return inc ? (v < max ? i : -1) : (v > min ? i : -1);
      }).filter(i => i !== -1);
      if (!idxs.length) break;
      const i = idxs[Math.floor(Math.random() * idxs.length)];
      const [min, max] = RANGES[quiz[i].tag];
      const delta = inc ? Math.min(step, diff, max - awards[i]) : Math.min(step, -diff, awards[i] - min);
      awards[i] += inc ? delta : -delta;
      diff = target - sum(awards);
    }
  }
  adjustToTotal(125000); // total potencial do quiz

  // Elementos
  const qText = document.getElementById('qText');
  const choicesEl = document.getElementById('choices');
  const nextBtn = document.getElementById('nextBtn');
  const progressText = document.getElementById('progressText');
  const progressFill = document.getElementById('progressFill');
  const greetEl = document.getElementById('greet');
  if (greetEl) greetEl.textContent = `Boa sorte, ${participant}!`;
  const balanceEl = document.getElementById('balanceAmount');
  const modal = document.getElementById('awardModal');
  const awardAmountEl = document.getElementById('awardAmount');
  function vibrateWin() {
    try {
      if (navigator.vibrate) {
        // padrão curto com duas vibrações
        navigator.vibrate([30, 60, 30]);
      }
    } catch (e) {
      // sem vibração disponível: ignora silenciosamente
    }
  }

  let index = 0;
  let score = 0;
  let selected = null;
  let earned = 0;
  const toastRoot = document.querySelector('.toasts');
  const formatKz = (n) => `${n.toLocaleString('pt-PT')} Kz`;
  function updateBalance() { if (balanceEl) balanceEl.textContent = formatKz(earned); }
  function awardModal(amount) {
    if (!modal || !awardAmountEl) return;
    awardAmountEl.textContent = formatKz(amount);
    modal.classList.remove('hidden');
    modal.classList.add('show');
    // vibração ao premiar
    vibrateWin();
    const timeout = setTimeout(() => {
      modal.classList.remove('show');
      modal.classList.add('hidden');
      clearTimeout(timeout);
    }, 2000);
  }

  function render() {
    const q = quiz[index];
    qText.textContent = q.text;
    choicesEl.innerHTML = '';
    q.options.forEach((opt, i) => {
      const li = document.createElement('li');
      li.className = 'choice';
      li.innerHTML = `<span class="bullet">${String.fromCharCode(97 + i)})</span> <span>${opt}</span>`;
      li.addEventListener('click', () => {
        selected = i;
        [...choicesEl.children].forEach(c => c.classList.remove('selected'));
        li.classList.add('selected');
        nextBtn.disabled = false;
        nextBtn.classList.add('ready');
      });
      choicesEl.appendChild(li);
    });
    nextBtn.disabled = selected === null;
    nextBtn.classList.toggle('ready', selected !== null);
    progressText.textContent = `Pergunta ${index + 1} de 10`;
    progressFill.style.width = `${((index) / 10) * 100}%`;
  }

  nextBtn.addEventListener('click', () => {
    const q = quiz[index];
    if (selected !== null && selected === q.correct) {
      score++;
      const prize = awards[index];
      earned += prize;
      updateBalance();
      awardModal(prize);
    }
    selected = null;
    nextBtn.classList.remove('ready');
    index++;
    if (index < 10) {
      render();
    } else {
      // Finaliza: guarda valor e redireciona para levantamentos
      try {
        localStorage.setItem('quiz_earned', String(earned));
        localStorage.setItem('participante_nome', participant);
        localStorage.setItem('quiz_score', String(score));
      } catch (e) { }
      const url = new URL('levantamentos.html', location.href);
      url.searchParams.set('nome', participant);
      url.searchParams.set('valor', String(earned));
      location.href = url.toString();
    }
  });

  // Removido: agora redirecionamos para levantamentos

  render();
  updateBalance();
});