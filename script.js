const logoBtn = document.getElementById('logoBtn');
const logoIcon = document.querySelector('.logo-icon');
const snowflake = document.querySelector('.snowflake-svg');

const homeScreen = document.getElementById('homeScreen');
const rouletteScreen = document.getElementById('rouletteScreen');
const testsScreen = document.getElementById('testsScreen');
const gamesScreen = document.getElementById('gamesScreen');
const oracleScreen = document.getElementById('oracleScreen');
const capsuleScreen = document.getElementById('capsuleScreen');

const navRoulette = document.getElementById('navRoulette');
const navTests = document.getElementById('navTests');
const navGames = document.getElementById('navGames');
const navOracle = document.getElementById('navOracle');
const navCapsule = document.getElementById('navCapsule');

const openRouletteBtn = document.getElementById('openRouletteBtn');
const openTestsBtn = document.getElementById('openTestsBtn');

const quickOracleCard = document.getElementById('quickOracleCard');
const quickCapsuleCard = document.getElementById('quickCapsuleCard');
const quickGameCard = document.getElementById('quickGameCard');
const quickRouletteCard = document.getElementById('quickRouletteCard');

const backFromRoulette = document.getElementById('backFromRoulette');
const backFromTests = document.getElementById('backFromTests');
const backFromGames = document.getElementById('backFromGames');
const backFromOracle = document.getElementById('backFromOracle');
const backFromCapsule = document.getElementById('backFromCapsule');

const bgMusic = document.getElementById('bgMusic');
const musicToggleBtn = document.getElementById('musicToggleBtn');
let isMusicPlaying = false;

if (musicToggleBtn && bgMusic) {
  musicToggleBtn.addEventListener('click', () => {
    if (!isMusicPlaying) {
      bgMusic.volume = 0.45;
      bgMusic.play().then(() => {
        isMusicPlaying = true;
        musicToggleBtn.classList.add('playing');
        musicToggleBtn.textContent = '🎧 Вайб: ВКЛ';
      }).catch(() => {
        musicToggleBtn.textContent = '⚠️ Добавь music.mp3';
        setTimeout(() => {
          musicToggleBtn.textContent = '🎧 Вайб: ВЫКЛ';
        }, 2200);
      });
    } else {
      bgMusic.pause();
      isMusicPlaying = false;
      musicToggleBtn.classList.remove('playing');
      musicToggleBtn.textContent = '🎧 Вайб: ВЫКЛ';
    }
  });
}

const gradients = [
  'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
  'linear-gradient(135deg, #7e22ce 0%, #38bdf8 100%)',
  'linear-gradient(135deg, #9333ea 0%, #c084fc 100%)'
];

let currentIndex = 0;
let gameInterval = null;

function hideAllScreens() {
  clearInterval(gameInterval);
  homeScreen.classList.add('hidden');
  rouletteScreen.classList.add('hidden');
  testsScreen.classList.add('hidden');
  gamesScreen.classList.add('hidden');
  oracleScreen.classList.add('hidden');
  if (capsuleScreen) capsuleScreen.classList.add('hidden');
  navRoulette.classList.remove('active-tab');
  navTests.classList.remove('active-tab');
  navGames.classList.remove('active-tab');
  navOracle.classList.remove('active-tab');
  if (navCapsule) navCapsule.classList.remove('active-tab');
}

function showHome() {
  hideAllScreens();
  homeScreen.classList.remove('hidden');
}

function showRoulette(e) {
  if (e) e.preventDefault();
  hideAllScreens();
  rouletteScreen.classList.remove('hidden');
  navRoulette.classList.add('active-tab');
  setTimeout(() => rouletteInput.focus(), 100);
}

function showTests(e) {
  if (e) e.preventDefault();
  hideAllScreens();
  testsScreen.classList.remove('hidden');
  navTests.classList.add('active-tab');
  showTestSelector();
}

function showGames(e) {
  if (e) e.preventDefault();
  hideAllScreens();
  gamesScreen.classList.remove('hidden');
  navGames.classList.add('active-tab');
  resetGameView();
  renderLeaderboard();
}

function showOracle(e) {
  if (e) e.preventDefault();
  hideAllScreens();
  oracleScreen.classList.remove('hidden');
  navOracle.classList.add('active-tab');
  checkOracleStatus();
}

function showCapsule(e) {
  if (e) e.preventDefault();
  hideAllScreens();
  if (capsuleScreen) capsuleScreen.classList.remove('hidden');
  if (navCapsule) navCapsule.classList.add('active-tab');
  renderCapsuleState();
}

let logoClickCount = 0;
let logoClickTimer = null;

const adminModal = document.getElementById('adminModal');
const closeAdminBtn = document.getElementById('closeAdminBtn');
const adminStatusText = document.getElementById('adminStatusText');
const adminResetOracleBtn = document.getElementById('adminResetOracleBtn');
const adminResetNickBtn = document.getElementById('adminResetNickBtn');
const adminResetCapsuleBtn = document.getElementById('adminResetCapsuleBtn');
const adminClearTopBtn = document.getElementById('adminClearTopBtn');

logoBtn.addEventListener('click', (event) => {
  event.preventDefault();
  showHome();

  currentIndex = (currentIndex + 1) % gradients.length;
  logoIcon.style.background = gradients[currentIndex];

  logoIcon.style.transform = 'scale(0.85)';
  setTimeout(() => {
    logoIcon.style.transform = 'scale(1)';
  }, 150);

  snowflake.classList.add('fast-spin');
  setTimeout(() => {
    snowflake.classList.remove('fast-spin');
  }, 1500);

  logoClickCount++;
  clearTimeout(logoClickTimer);
  logoClickTimer = setTimeout(() => {
    logoClickCount = 0;
  }, 1500);

  if (logoClickCount >= 5) {
    logoClickCount = 0;
    adminStatusText.textContent = 'Управление рекордами и таймерами';
    adminModal.classList.remove('hidden');
  }
});

closeAdminBtn.addEventListener('click', () => {
  adminModal.classList.add('hidden');
});

adminModal.addEventListener('click', (e) => {
  if (e.target === adminModal) {
    adminModal.classList.add('hidden');
  }
});

adminResetOracleBtn.addEventListener('click', () => {
  localStorage.removeItem('snegdana_oracle_time');
  localStorage.removeItem('snegdana_oracle_text');
  checkOracleStatus();
  adminStatusText.textContent = '✅ Таймер предсказаний сброшен!';
});

adminResetNickBtn.addEventListener('click', () => {
  localStorage.removeItem('snegdana_locked_nick');
  lockedPlayerNick = '';
  nicknameBar.classList.remove('hidden');
  playerNickInput.value = '';
  currentPlayerLabel.textContent = '';
  adminStatusText.textContent = '✅ Поле ввода ника снова открыто!';
});

if (adminResetCapsuleBtn) {
  adminResetCapsuleBtn.addEventListener('click', () => {
    localStorage.removeItem('snegdana_capsule_2027');
    localStorage.removeItem('snegdana_capsule_date');
    localStorage.removeItem('snegdana_capsule_opened');
    renderCapsuleState();
    adminStatusText.textContent = '✅ Капсула 2027 очищена!';
  });
}

adminClearTopBtn.addEventListener('click', () => {
  localStorage.setItem('snegdana_top_v3', JSON.stringify([]));
  renderLeaderboard();
  adminStatusText.textContent = '✅ Топ полностью очищен!';
});

navRoulette.addEventListener('click', showRoulette);
openRouletteBtn.addEventListener('click', showRoulette);
if (quickRouletteCard) quickRouletteCard.addEventListener('click', showRoulette);
backFromRoulette.addEventListener('click', showHome);

navTests.addEventListener('click', showTests);
openTestsBtn.addEventListener('click', showTests);
backFromTests.addEventListener('click', showHome);

navGames.addEventListener('click', showGames);
if (quickGameCard) quickGameCard.addEventListener('click', showGames);
backFromGames.addEventListener('click', showHome);

navOracle.addEventListener('click', showOracle);
if (quickOracleCard) quickOracleCard.addEventListener('click', showOracle);
backFromOracle.addEventListener('click', showHome);

if (navCapsule) navCapsule.addEventListener('click', showCapsule);
if (quickCapsuleCard) quickCapsuleCard.addEventListener('click', showCapsule);
if (backFromCapsule) backFromCapsule.addEventListener('click', showHome);

const rouletteInput = document.getElementById('rouletteInput');
const spinRouletteBtn = document.getElementById('spinRouletteBtn');
const rouletteResult = document.getElementById('rouletteResult');
let isSpinning = false;

spinRouletteBtn.addEventListener('click', () => {
  if (isSpinning) return;

  const rawText = rouletteInput.value;
  const items = rawText
    .split(/[\n,]+/)
    .map(item => item.trim())
    .filter(item => item.length > 0);

  if (items.length < 2) {
    rouletteResult.textContent = 'Впиши минимум 2 варианта!';
    return;
  }

  isSpinning = true;
  spinRouletteBtn.disabled = true;
  spinRouletteBtn.textContent = '❄️ Выбираем...';
  snowflake.classList.add('fast-spin');

  let ticks = 0;
  const maxTicks = 25;

  const interval = setInterval(() => {
    const randomTemp = items[Math.floor(Math.random() * items.length)];
    rouletteResult.textContent = randomTemp;
    ticks++;

    if (ticks >= maxTicks) {
      clearInterval(interval);
      const winner = items[Math.floor(Math.random() * items.length)];
      rouletteResult.textContent = '🎉 ' + winner;
      isSpinning = false;
      spinRouletteBtn.disabled = false;
      spinRouletteBtn.textContent = '❄️ Крутить еще раз';
      snowflake.classList.remove('fast-spin');
    }
  }, 70);
});

const testSelectBox = document.getElementById('testSelectBox');
const startQuizKnowledgeBtn = document.getElementById('startQuizKnowledgeBtn');
const startQuizVibeBtn = document.getElementById('startQuizVibeBtn');
const testQuizBox = document.getElementById('testQuizBox');
const testResultBox = document.getElementById('testResultBox');
const testProgress = document.getElementById('testProgress');
const testQuestion = document.getElementById('testQuestion');
const testOptions = document.getElementById('testOptions');
const testResultTitle = document.getElementById('testResultTitle');
const testResultDesc = document.getElementById('testResultDesc');
const copyVibeResultBtn = document.getElementById('copyVibeResultBtn');
const restartTestBtn = document.getElementById('restartTestBtn');

const knowledgeQuizData = [
  {
    question: 'Какой сейчас год?',
    options: ['2024', '2025', '2026', '2077'],
    correct: '2026'
  },
  {
    question: 'Какое сейчас время года?',
    options: ['Лето', 'Весна', 'Осень', 'Зима'],
    correct: 'Зима'
  },
  {
    question: 'Любимый питомец Снегданы?',
    options: ['Собака', 'Кот', 'Хомяк', 'Енот'],
    correct: 'Кот'
  },
  {
    question: 'Любимая песня Снегданы?',
    options: [
      'INSTASAMKA — За деньги да',
      'Вишневый закат — Не со мной',
      'Mayot — Ненавижу',
      'Моргенштерн — Cadillac'
    ],
    correct: 'Вишневый закат — Не со мной'
  }
];

const vibeQuizData = [
  {
    question: 'Идеальный зимний вечер для тебя — это:',
    options: [
      { text: 'Ночная прогулка под снегопадом в наушниках', points: 3 },
      { text: 'Шумная тусовка и неоновые огни', points: 2 },
      { text: 'Плед, горячий какао и тишина', points: 1 }
    ]
  },
  {
    question: 'Какой трек включишь в 2 часа ночи?',
    options: [
      { text: 'Что-то грустное и лиричное на репите', points: 3 },
      { text: 'Жёсткий фонк или драйвовый рэп', points: 2 },
      { text: 'Спокойный эмбиент без слов', points: 1 }
    ]
  },
  {
    question: 'Как ты реагируешь на холод в общении?',
    options: [
      { text: 'Становлюсь ещё холоднее в ответ', points: 3 },
      { text: 'Сразу выясняю всё напрямую', points: 2 },
      { text: 'Просто молча ухожу и забываю', points: 1 }
    ]
  },
  {
    question: 'Твой главный цвет этой зимы:',
    options: [
      { text: 'Неоново-фиолетовый', points: 3 },
      { text: 'Ярко-розовый / фуксия', points: 2 },
      { text: 'Ледяной голубой или белый', points: 1 }
    ]
  },
  {
    question: 'Что больше всего вызывает мурашки?',
    options: [
      { text: 'Внезапное сообщение от нужного человека', points: 3 },
      { text: 'Риск и спонтанные решения', points: 2 },
      { text: 'Красивый закат или ночной город', points: 1 }
    ]
  }
];

let activeQuizMode = 'knowledge';
let currentQuestionIndex = 0;
let quizScore = 0;
let isAnswering = false;

function showTestSelector() {
  if (testSelectBox) {
    testSelectBox.classList.remove('hidden');
    testQuizBox.classList.add('hidden');
    testResultBox.classList.add('hidden');
  } else {
    startQuiz('knowledge');
  }
}

function startQuiz(mode) {
  activeQuizMode = mode;
  currentQuestionIndex = 0;
  quizScore = 0;
  isAnswering = false;
  if (testSelectBox) testSelectBox.classList.add('hidden');
  testQuizBox.classList.remove('hidden');
  testResultBox.classList.add('hidden');
  renderQuestion();
}

function renderQuestion() {
  isAnswering = false;
  const dataset = activeQuizMode === 'knowledge' ? knowledgeQuizData : vibeQuizData;
  const current = dataset[currentQuestionIndex];
  testProgress.textContent = `Вопрос ${currentQuestionIndex + 1} из ${dataset.length}`;
  testQuestion.textContent = current.question;
  testOptions.innerHTML = '';

  current.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'test-option-btn';
    const label = activeQuizMode === 'knowledge' ? opt : opt.text;
    btn.textContent = label;

    btn.addEventListener('click', () => {
      if (isAnswering) return;
      isAnswering = true;

      const allButtons = testOptions.querySelectorAll('.test-option-btn');
      allButtons.forEach(b => b.disabled = true);

      if (activeQuizMode === 'knowledge') {
        if (label === current.correct) {
          btn.classList.add('correct');
          quizScore++;
        } else {
          btn.classList.add('wrong');
          allButtons.forEach(b => {
            if (b.textContent === current.correct) {
              b.classList.add('correct');
            }
          });
        }
      } else {
        btn.classList.add('correct');
        quizScore += opt.points;
      }

      setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < dataset.length) {
          renderQuestion();
        } else {
          showTestResult();
        }
      }, 750);
    });

    testOptions.appendChild(btn);
  });
}

function showTestResult() {
  testQuizBox.classList.add('hidden');
  testResultBox.classList.remove('hidden');

  if (activeQuizMode === 'knowledge') {
    if (copyVibeResultBtn) copyVibeResultBtn.classList.add('hidden');
    testResultTitle.textContent = `${quizScore} из ${knowledgeQuizData.length}`;
    if (quizScore === 4) {
      testResultDesc.textContent = '🔥 Идеально! Ты знаешь про Снегдану абсолютно всё!';
    } else if (quizScore >= 2) {
      testResultDesc.textContent = '❄️ Неплохой результат, но можно еще лучше!';
    } else {
      testResultDesc.textContent = '🧊 Похоже, ты еще плохо знаком со Снегданой. Попробуй еще раз!';
    }
  } else {
    if (copyVibeResultBtn) copyVibeResultBtn.classList.remove('hidden');
    if (quizScore >= 13) {
      testResultTitle.textContent = '🌌 Неоновая Вьюга';
      testResultDesc.textContent = 'Твой вайб — загадочность, ночные треки и холодный блеск неона. От тебя реально бегут мурашки!';
    } else if (quizScore >= 9) {
      testResultTitle.textContent = '⚡ Ледяная Искра';
      testResultDesc.textContent = 'В тебе сочетается зимний холод и яркий драйв. Ты умеешь зажечь даже в самый сильный мороз!';
    } else {
      testResultTitle.textContent = '❄️ Хрустальная Тишина';
      testResultDesc.textContent = 'Твой вайб — спокойствие, глубина и эстетика тихого снегопада. Ты ценишь искренность и уют.';
    }
  }
}

if (startQuizKnowledgeBtn) startQuizKnowledgeBtn.addEventListener('click', () => startQuiz('knowledge'));
if (startQuizVibeBtn) startQuizVibeBtn.addEventListener('click', () => startQuiz('vibe'));
restartTestBtn.addEventListener('click', showTestSelector);

if (copyVibeResultBtn) {
  copyVibeResultBtn.addEventListener('click', () => {
    const title = testResultTitle.textContent.trim();
    const desc = testResultDesc.textContent.trim();
    const text = `Мой зимний вайб: ${title}\n${desc}\n\n❄️ Узнай свой на сайте Снегданы (@noMorua)`;
    navigator.clipboard.writeText(text).then(() => {
      copyVibeResultBtn.classList.add('copied');
      copyVibeResultBtn.textContent = '✅ Скопировано!';
      setTimeout(() => {
        copyVibeResultBtn.classList.remove('copied');
        copyVibeResultBtn.textContent = '📋 Скопировать свой вайб';
      }, 2000);
    });
  });
}

const nicknameBar = document.getElementById('nicknameBar');
const playerNickInput = document.getElementById('playerNickInput');
const saveNickBtn = document.getElementById('saveNickBtn');
const currentPlayerLabel = document.getElementById('currentPlayerLabel');
const leaderboardList = document.getElementById('leaderboardList');

const gameArena = document.getElementById('gameArena');
const targetFlake = document.getElementById('targetFlake');
const gameStartOverlay = document.getElementById('gameStartOverlay');
const startGameBtn = document.getElementById('startGameBtn');
const gameTimerEl = document.getElementById('gameTimer');
const gameScoreEl = document.getElementById('gameScore');

function getLeaderboard() {
  const saved = localStorage.getItem('snegdana_top_v3');
  return saved ? JSON.parse(saved) : [];
}

let lockedPlayerNick = localStorage.getItem('snegdana_locked_nick') || '';

function applyLockedNickUI() {
  if (lockedPlayerNick) {
    nicknameBar.classList.add('hidden');
    currentPlayerLabel.classList.remove('nick-error');
    currentPlayerLabel.innerHTML = `Ваш ник: <b>${lockedPlayerNick}</b>`;
  }
}

applyLockedNickUI();

function isNickTaken(nick) {
  const top = getLeaderboard();
  return top.some(item => item.nick.toLowerCase() === nick.toLowerCase());
}

function lockNickname() {
  if (lockedPlayerNick) return true;

  const val = playerNickInput.value.trim();
  if (val.length === 0) {
    currentPlayerLabel.classList.add('nick-error');
    currentPlayerLabel.textContent = 'Сначала впиши свой ник!';
    return false;
  }

  if (isNickTaken(val)) {
    currentPlayerLabel.classList.add('nick-error');
    currentPlayerLabel.textContent = 'Неа, этот ник уже занят, попробуй что-нибудь другое';
    return false;
  }

  lockedPlayerNick = val;
  localStorage.setItem('snegdana_locked_nick', lockedPlayerNick);
  applyLockedNickUI();
  return true;
}

saveNickBtn.addEventListener('click', lockNickname);
playerNickInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') lockNickname();
});

function updateLeaderboard(nick, score) {
  if (score <= 0 || !nick) return;
  let top = getLeaderboard();

  const existing = top.find(item => item.nick.toLowerCase() === nick.toLowerCase());
  if (existing) {
    if (score > existing.score) {
      existing.score = score;
      existing.nick = nick;
    }
  } else {
    top.push({ nick, score });
  }

  top.sort((a, b) => b.score - a.score);
  top = top.slice(0, 10);
  localStorage.setItem('snegdana_top_v3', JSON.stringify(top));
  renderLeaderboard();
}

function renderLeaderboard() {
  const top = getLeaderboard();
  leaderboardList.innerHTML = '';

  if (top.length === 0) {
    leaderboardList.innerHTML = '<li class="leaderboard-item"><span>Пока никто не играл — будь первым!</span></li>';
    return;
  }

  const medals = ['🥇', '🥈', '🥉', '4.', '5.', '6.', '7.', '8.', '9.', '10.'];
  top.forEach((player, index) => {
    const li = document.createElement('li');
    li.className = 'leaderboard-item';
    li.innerHTML = `
      <span>${medals[index] || (index + 1) + '.'} ${player.nick}</span>
      <span class="lb-score">${player.score} очков</span>
    `;
    leaderboardList.appendChild(li);
  });
}

let gameScore = 0;
let timeLeft = 15;

function resetGameView() {
  clearInterval(gameInterval);
  targetFlake.classList.add('hidden');
  gameStartOverlay.classList.remove('hidden');
  gameStartOverlay.innerHTML = '<button class="btn-primary" id="startGameBtnInner">🎮 Начать игру</button>';
  document.getElementById('startGameBtnInner').addEventListener('click', startMiniGame);
  gameTimerEl.textContent = '15';
  gameScoreEl.textContent = '0';
}

function moveTargetFlake() {
  const maxX = gameArena.clientWidth - 54;
  const maxY = gameArena.clientHeight - 54;
  const randomX = Math.max(6, Math.floor(Math.random() * maxX));
  const randomY = Math.max(6, Math.floor(Math.random() * maxY));
  targetFlake.style.left = randomX + 'px';
  targetFlake.style.top = randomY + 'px';
}

function startMiniGame() {
  if (!lockNickname()) {
    playerNickInput.focus();
    return;
  }

  gameScore = 0;
  timeLeft = 15;
  gameScoreEl.textContent = gameScore;
  gameTimerEl.textContent = timeLeft;

  gameStartOverlay.classList.add('hidden');
  targetFlake.classList.remove('hidden');
  moveTargetFlake();

  clearInterval(gameInterval);
  gameInterval = setInterval(() => {
    timeLeft--;
    gameTimerEl.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(gameInterval);
      targetFlake.classList.add('hidden');
      updateLeaderboard(lockedPlayerNick, gameScore);
      gameStartOverlay.classList.remove('hidden');
      gameStartOverlay.innerHTML = `
        <p class="game-final-text">❄️ Время вышло! Счёт: ${gameScore}</p>
        <button class="btn-primary" id="restartGameBtn">🔄 Сыграть еще</button>
      `;
      document.getElementById('restartGameBtn').addEventListener('click', startMiniGame);
    }
  }, 1000);
}

targetFlake.addEventListener('click', () => {
  gameScore++;
  gameScoreEl.textContent = gameScore;
  moveTargetFlake();
});

if (startGameBtn) startGameBtn.addEventListener('click', startMiniGame);
renderLeaderboard();

const oracleSphereBtn = document.getElementById('oracleSphereBtn');
const oracleResultText = document.getElementById('oracleResultText');
const copyOracleBtn = document.getElementById('copyOracleBtn');
const oracleCooldownBox = document.getElementById('oracleCooldownBox');
const oracleCountdownEl = document.getElementById('oracleCountdown');

const predictions = [
  '❄️ Сегодня тебя ждет сообщение, от которого реально побегут мурашки.',
  '⚡ Не бойся рискнуть: ближайшие 24 часа удача полностью на твоей стороне.',
  '🔮 Кто-то прямо сейчас думает о тебе и вспоминает ваш последний разговор.',
  '🧊 Оставь всё лишнее в прошлом — впереди резкий поворот в лучшую сторону.',
  '💜 Вечер принесет неожиданный вайб и крутую новость, которую ты давно ждала.',
  '✨ Твоя интуиция сегодня работает на 100% — доверься первому чувству.',
  '🌙 Ночь раскроет один маленький секрет, который многое расставит по местам.',
  '🔥 Скоро появится шанс круто проявить себя — не упусти момент!',
  '🥀 Иногда самые теплые воспоминания оставляют самый сильный холод внутри.',
  '🌧️ Сегодня захочется просто надеть наушники и раствориться в ночном городе.',
  '💔 Прошлое не отпускает, пока ты сама мысленно возвращаешься в те диалоги.',
  '🌫️ Эта ночь создана для тишины, грустных треков и мыслей о том, чего уже не вернуть.',
  '🌨️ Снег заметет следы, но некоторые люди так и останутся в памяти навсегда.',
  '🖤 Сегодня лучше побыть наедине с собой — так меньше шансов снова разочароваться.',
  '🕯️ Самое обидное — когда человек становится чужим, хотя вы знаете друг о друге всё.',
  '🎧 Включи любимый трек на повтор: музыка поймет тебя лучше, чем те, кто рядом.'
];

const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;
let isPredicting = false;
let oracleTimerInterval = null;

function formatTimeLeft(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

function checkOracleStatus() {
  clearInterval(oracleTimerInterval);
  const savedTime = Number(localStorage.getItem('snegdana_oracle_time') || 0);
  const savedText = localStorage.getItem('snegdana_oracle_text') || '';
  const now = Date.now();
  const elapsed = now - savedTime;

  if (savedTime && elapsed < TWENTY_FOUR_HOURS && savedText) {
    oracleResultText.textContent = savedText;
    oracleSphereBtn.classList.add('locked');
    oracleCooldownBox.classList.remove('hidden');

    const updateTick = () => {
      const remaining = TWENTY_FOUR_HOURS - (Date.now() - savedTime);
      if (remaining <= 0) {
        clearInterval(oracleTimerInterval);
        localStorage.removeItem('snegdana_oracle_time');
        localStorage.removeItem('snegdana_oracle_text');
        oracleSphereBtn.classList.remove('locked');
        oracleCooldownBox.classList.add('hidden');
        oracleResultText.textContent = 'Нажми на шар, чтобы развеять туман...';
      } else {
        oracleCountdownEl.textContent = formatTimeLeft(remaining);
      }
    };

    updateTick();
    oracleTimerInterval = setInterval(updateTick, 1000);
  } else {
    oracleSphereBtn.classList.remove('locked');
    oracleCooldownBox.classList.add('hidden');
    oracleResultText.textContent = 'Нажми на шар, чтобы развеять туман...';
  }
}

oracleSphereBtn.addEventListener('click', () => {
  if (isPredicting || oracleSphereBtn.classList.contains('locked')) return;
  isPredicting = true;

  oracleSphereBtn.classList.add('shaking');
  snowflake.classList.add('fast-spin');
  oracleResultText.textContent = '✨ Считываем ледяной след...';

  setTimeout(() => {
    oracleSphereBtn.classList.remove('shaking');
    snowflake.classList.remove('fast-spin');
    const randomPred = predictions[Math.floor(Math.random() * predictions.length)];

    localStorage.setItem('snegdana_oracle_time', String(Date.now()));
    localStorage.setItem('snegdana_oracle_text', randomPred);

    isPredicting = false;
    checkOracleStatus();
  }, 1100);
});

checkOracleStatus();

if (copyOracleBtn) {
  copyOracleBtn.addEventListener('click', () => {
    const textToCopy = oracleResultText.textContent.trim();

    if (textToCopy.includes('Нажми на шар') || textToCopy.includes('Считываем')) {
      copyOracleBtn.textContent = '🔮 Сначала нажми на шар!';
      setTimeout(() => {
        copyOracleBtn.textContent = '📋 Скопировать послание';
      }, 1800);
      return;
    }

    const formattedMessage = `${textToCopy}\n\n❄️ Предсказание от Снегданы (@noMorua)`;

    navigator.clipboard.writeText(formattedMessage).then(() => {
      copyOracleBtn.classList.add('copied');
      copyOracleBtn.textContent = '✅ Скопировано в буфер!';

      setTimeout(() => {
        copyOracleBtn.classList.remove('copied');
        copyOracleBtn.textContent = '📋 Скопировать послание';
      }, 2000);
    });
  });
}

const capsuleFormBox = document.getElementById('capsuleFormBox');
const capsuleLockedBox = document.getElementById('capsuleLockedBox');
const capsuleInput = document.getElementById('capsuleInput');
const sealCapsuleBtn = document.getElementById('sealCapsuleBtn');
const capsuleStatusLabel = document.getElementById('capsuleStatusLabel');
const capsuleMessageDisplay = document.getElementById('capsuleMessageDisplay');
const capsuleTimerBox = document.getElementById('capsuleTimerBox');
const capsuleCountdownEl = document.getElementById('capsuleCountdown');
const openCapsuleBtn = document.getElementById('openCapsuleBtn');
const iceCrystalIcon = document.getElementById('iceCrystalIcon');

const UNLOCK_2027_DATE = new Date('2027-01-01T00:00:00').getTime();
let capsuleInterval = null;

function formatCountdown2027(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${days}д ${hours}:${minutes}:${seconds}`;
}

function renderCapsuleState() {
  if (!capsuleFormBox || !capsuleLockedBox) return;
  clearInterval(capsuleInterval);
  const savedWish = localStorage.getItem('snegdana_capsule_2027');
  const savedDate = localStorage.getItem('snegdana_capsule_date');
  const isOpened = localStorage.getItem('snegdana_capsule_opened') === 'true';

  if (!savedWish) {
    capsuleFormBox.classList.remove('hidden');
    capsuleLockedBox.classList.add('hidden');
    return;
  }

  capsuleFormBox.classList.add('hidden');
  capsuleLockedBox.classList.remove('hidden');
  capsuleStatusLabel.textContent = `Запечатано: ${savedDate || 'декабрь 2026'}`;

  const updateCapsuleTimer = () => {
    const remaining = UNLOCK_2027_DATE - Date.now();
    if (remaining <= 0) {
      clearInterval(capsuleInterval);
      capsuleTimerBox.classList.add('hidden');
      if (isOpened) {
        iceCrystalIcon.textContent = '✨';
        capsuleMessageDisplay.textContent = savedWish;
        openCapsuleBtn.classList.add('hidden');
      } else {
        capsuleMessageDisplay.textContent = '🎉 2027 год наступил! Кристалл готов к открытию!';
        openCapsuleBtn.classList.remove('hidden');
      }
    } else {
      capsuleTimerBox.classList.remove('hidden');
      openCapsuleBtn.classList.add('hidden');
      iceCrystalIcon.textContent = '💎';
      capsuleMessageDisplay.textContent = '🔒 Послание скрыто под слоем вечного льда до 2027 года...';
      capsuleCountdownEl.textContent = formatCountdown2027(remaining);
    }
  };

  updateCapsuleTimer();
  capsuleInterval = setInterval(updateCapsuleTimer, 1000);
}

if (sealCapsuleBtn) {
  sealCapsuleBtn.addEventListener('click', () => {
    const wishText = capsuleInput.value.trim();
    if (wishText.length < 3) {
      capsuleInput.placeholder = 'Напиши хотя бы пару слов для себя в 2027!';
      capsuleInput.focus();
      return;
    }

    const nowStr = new Date().toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    localStorage.setItem('snegdana_capsule_2027', wishText);
    localStorage.setItem('snegdana_capsule_date', nowStr);
    localStorage.setItem('snegdana_capsule_opened', 'false');
    capsuleInput.value = '';
    snowflake.classList.add('fast-spin');
    setTimeout(() => snowflake.classList.remove('fast-spin'), 1200);
    renderCapsuleState();
  });
}

if (openCapsuleBtn) {
  openCapsuleBtn.addEventListener('click', () => {
    localStorage.setItem('snegdana_capsule_opened', 'true');
    renderCapsuleState();
  });
}

const canvas = document.getElementById('snowCanvas');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const particles = [];
const particleCount = 110;

for (let i = 0; i < particleCount; i++) {
  particles.push({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 2.5 + 1,
    speedY: Math.random() * 1.2 + 0.4,
    speedX: Math.random() * 0.6 - 0.3,
    opacity: Math.random() * 0.75 + 0.25
  });
}

function drawSnow() {
  ctx.clearRect(0, 0, width, height);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(243, 232, 255, ${p.opacity})`;
    ctx.shadowColor = '#e879f9';
    ctx.shadowBlur = 8;
    ctx.fill();

    p.y += p.speedY;
    p.x += p.speedX;

    if (p.y > height) {
      p.y = -5;
      p.x = Math.random() * width;
    }
    if (p.x > width) p.x = 0;
    if (p.x < 0) p.x = width;
  }

  requestAnimationFrame(drawSnow);
}

drawSnow();

// Генерация хаотичных лампочек гирлянды вокруг видео-карточки
function initGarland() {
  const oldRing = document.querySelector('.led-strip-ring');
  const oldGarland = document.querySelector('.garland-container');
  const card = document.querySelector('.video-card');
  if (!card) return;

  if (oldRing) oldRing.remove();
  if (oldGarland) oldGarland.remove();

  const garland = document.createElement('div');
  garland.className = 'garland-container';

  const wire = document.createElement('div');
  wire.className = 'garland-wire';
  garland.appendChild(wire);

  const colors = ['bulb-pink', 'bulb-blue', 'bulb-yellow', 'bulb-purple'];
  const bulbsPerSide = 8; // Чуть больше лампочек для естественного вида

  for (let side = 0; side < 4; side++) {
    for (let i = 0; i < bulbsPerSide; i++) {
      const bulb = document.createElement('div');
      // Случайный цвет для каждой лампочки
      const colorClass = colors[Math.floor(Math.random() * colors.length)];
      bulb.className = `garland-bulb ${colorClass}`;

      // Небольшой случайный сдвиг вдоль стороны и вбок от провода
      const jitterAlong = (Math.random() - 0.5) * 6;
      const jitterOut = (Math.random() - 0.5) * 4.5;
      const pos = Math.min(96, Math.max(4, (i / bulbsPerSide) * 100 + jitterAlong));

      let left = 0;
      let top = 0;
      let baseAngle = 0;

      if (side === 0) { // Верх
        left = pos;
        top = 1.5 + jitterOut;
        baseAngle = 180; // Свисают вниз
      } else if (side === 1) { // Право
        left = 98.5 + jitterOut;
        top = pos;
        baseAngle = -90;
      } else if (side === 2) { // Низ
        left = 100 - pos;
        top = 98.5 + jitterOut;
        baseAngle = 0;
      } else { // Лево
        left = 1.5 + jitterOut;
        top = 100 - pos;
        baseAngle = 90;
      }

      // Случайный наклон каждой лампочки
      const randomTilt = baseAngle + (Math.random() - 0.5) * 75;
      bulb.style.left = `${left}%`;
      bulb.style.top = `${top}%`;
      bulb.style.rotate = `${randomTilt}deg`;

      // Случайная задержка и скорость мерцания
      bulb.style.animationDelay = `${(Math.random() * 2).toFixed(2)}s`;
      bulb.style.animationDuration = `${(1 + Math.random() * 1.2).toFixed(2)}s`;

      garland.appendChild(bulb);
    }
  }

  card.appendChild(garland);
}

initGarland();

// === 1. ТАЙМЕР ДО 2027 ГОДА В ШАПКЕ ===
function initNewYearCountdown() {
  const headerNav = document.querySelector('.header-nav');
  if (!headerNav || document.getElementById('nyCountdownBadge')) return;

  const badge = document.createElement('div');
  badge.id = 'nyCountdownBadge';
  badge.className = 'ny-countdown-badge';
  badge.innerHTML = '🎄 До 2027: <span id="nyTimerValue">00д 00:00:00</span>';
  headerNav.prepend(badge);

  const targetDate = new Date('2027-01-01T00:00:00').getTime();
  const timerSpan = document.getElementById('nyTimerValue');

  function updateNYTimer() {
    const diff = targetDate - Date.now();
    if (diff <= 0) {
      badge.innerHTML = '🎉 С Новым 2027 годом!';
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    timerSpan.textContent = `${d}д ${h}:${m}:${s}`;
  }

  updateNYTimer();
  setInterval(updateNYTimer, 1000);
}

initNewYearCountdown();

// === 2. МИНИ-ИГРА «УГАДАЙ ТРЕК ПО ЭМОДЗИ» ===
function initEmojiTrackGame() {
  const gamesCard = document.querySelector('#gamesScreen .glass-card');
  if (!gamesCard || document.getElementById('gamesTabs')) return;

  const titleEl = gamesCard.querySelector('.section-title');
  const descEl = gamesCard.querySelector('.section-desc');

  // Собираем элементы старой игры в отдельный блок
  const catchGameWrapper = document.createElement('div');
  catchGameWrapper.id = 'catchGameWrapper';
  while (descEl.nextSibling) {
    catchGameWrapper.appendChild(descEl.nextSibling);
  }

  // Вкладки переключения игр
  const tabs = document.createElement('div');
  tabs.id = 'gamesTabs';
  tabs.className = 'games-tabs';
  tabs.innerHTML = `
    <button class="game-tab-btn active" id="tabCatchGame">❄️ Поймай снежинку</button>
    <button class="game-tab-btn" id="tabEmojiGame">🎧 Угадай трек</button>
  `;

  // Контейнер игры по эмодзи
  const emojiWrapper = document.createElement('div');
  emojiWrapper.id = 'emojiGameWrapper';
  emojiWrapper.className = 'hidden';

  gamesCard.appendChild(tabs);
  gamesCard.appendChild(catchGameWrapper);
  gamesCard.appendChild(emojiWrapper);

  const tracks = [
    {
      emojis: '🍒🌅💔',
      hint: 'Любимый лиричный трек Снегданы',
      options: ['Вишневый закат — Не со мной', 'Моргенштерн — Cadillac', 'INSTASAMKA — За деньги да'],
      answer: 'Вишневый закат — Не со мной'
    },
    {
      emojis: '💸💅🏼👑',
      hint: 'Хит про деньги и уверенность',
      options: ['Mayot — Ненавижу', 'INSTASAMKA — За деньги да', 'Егор Крид — Самая самая'],
      answer: 'INSTASAMKA — За деньги да'
    },
    {
      emojis: '🖤🥀🌧️',
      hint: 'Грустный ночной вайб в наушниках',
      options: ['Три дня дождя — Отпускай', 'МакSим — Знаешь ли ты', 'Скриптонит — Положение'],
      answer: 'Три дня дождя — Отпускай'
    },
    {
      emojis: '❄️🚗💨',
      hint: 'Зимний дрифт и громкий бас',
      options: ['Фараон — Black Siemens', 'kizaru — Дежавю', 'Big Baby Tape — Gimme The Loot'],
      answer: 'Фараон — Black Siemens'
    },
    {
      emojis: '🌙✨💜',
      hint: 'Атмосфера ночи и неоновых огней',
      options: ['Lida — Юность', 'Miyagi & Эндшпиль — I Got Love', 'GONE.Fludd — МАМБЛ'],
      answer: 'Miyagi & Эндшпиль — I Got Love'
    }
  ];

  let currentTrack = 0;
  let emojiScore = 0;
  let lockAnswer = false;

  function renderEmojiRound() {
    lockAnswer = false;
    if (currentTrack >= tracks.length) {
      emojiWrapper.innerHTML = `
        <div class="emoji-riddle-box">
          <div class="emoji-clues">🏆🎧✨</div>
          <h3 class="section-title">Угадано: ${emojiScore} из ${tracks.length}</h3>
          <p class="section-desc">${emojiScore >= 4 ? '🔥 У тебя идеальный музыкальный вкус!' : '❄️ Неплохо! Попробуй выбить максимум!'}</p>
          <button class="btn-primary" id="restartEmojiGameBtn">🔄 Сыграть еще раз</button>
        </div>
      `;
      document.getElementById('restartEmojiGameBtn').addEventListener('click', () => {
        currentTrack = 0;
        emojiScore = 0;
        renderEmojiRound();
      });
      return;
    }

    const item = tracks[currentTrack];
    emojiWrapper.innerHTML = `
      <div class="test-progress">Трек ${currentTrack + 1} из ${tracks.length} • Счёт: ${emojiScore}</div>
      <div class="emoji-riddle-box">
        <div class="emoji-clues">${item.emojis}</div>
        <div class="emoji-hint">Подсказка: ${item.hint}</div>
        <div class="emoji-options-grid" id="emojiOptionsGrid"></div>
      </div>
    `;

    const grid = document.getElementById('emojiOptionsGrid');
    item.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'test-option-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        if (lockAnswer) return;
        lockAnswer = true;
        const all = grid.querySelectorAll('button');
        all.forEach(b => b.disabled = true);

        if (opt === item.answer) {
          btn.classList.add('correct');
          emojiScore++;
        } else {
          btn.classList.add('wrong');
          all.forEach(b => {
            if (b.textContent === item.answer) b.classList.add('correct');
          });
        }

        setTimeout(() => {
          currentTrack++;
          renderEmojiRound();
        }, 850);
      });
      grid.appendChild(btn);
    });
  }

  const tabCatch = document.getElementById('tabCatchGame');
  const tabEmoji = document.getElementById('tabEmojiGame');

  tabCatch.addEventListener('click', () => {
    tabCatch.classList.add('active');
    tabEmoji.classList.remove('active');
    catchGameWrapper.classList.remove('hidden');
    emojiWrapper.classList.add('hidden');
    titleEl.textContent = '❄️ Поймай снежинку';
    descEl.textContent = 'Впиши свой ник (выбрать можно только один раз) и кликай по снежинке 15 секунд!';
  });

  tabEmoji.addEventListener('click', () => {
    clearInterval(gameInterval);
    tabEmoji.classList.add('active');
    tabCatch.classList.remove('active');
    catchGameWrapper.classList.add('hidden');
    emojiWrapper.classList.remove('hidden');
    titleEl.textContent = '🎧 Угадай трек по эмодзи';
    descEl.textContent = 'Расшифруй комбинацию эмодзи и выбери правильную песню!';
    currentTrack = 0;
    emojiScore = 0;
    renderEmojiRound();
  });
}

initEmojiTrackGame();
