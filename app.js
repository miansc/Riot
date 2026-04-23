// Application State
const state = {
  currentView: 'home',
  players: [],
  prompts: null,
};

const impostorState = {
  phase: 'setup',
  currentPlayerIndex: 0,
  impostorPlayer: null,
  category: null,
  word: null,
  selectedCategoryName: 'Aleatório'
};

const neverHaveIEverState = {
  prompts: [],
  currentIndex: 0
};

const mostLikelyToState = {
  prompts: [],
  currentIndex: 0
};

const higherOrLowerState = {
  deck: [],
  currentCard: null,
  currentPlayerIndex: 0,
  pot: 1,
  gameOver: false,
  message: ''
};

const russianRouletteState = {
  currentPlayerIndex: 0,
  currentProbability: 0,
  isDead: false,
  message: ''
};

const ringOfFireState = {
  deck: [],
  kingsDrawn: 0,
  currentCard: null,
  currentPlayerIndex: 0,
  gameOver: false
};

const timebombState = {
  categories: [],
  currentIndex: 0,
  isActive: false,
  isExploded: false,
  timeLeftMs: 0,
  intervalAction: null
};

const truthDareState = {
  truths: [],
  dares: [],
  truthIndex: 0,
  dareIndex: 0,
  currentPlayerIndex: 0,
  currentMode: null,
  currentText: ''
};

const headsUpState = {
  categoryName: null,
  words: [],
  currentWordIndex: 0,
  score: { correct: 0, skip: 0 },
  isPlaying: false,
  isFinished: false,
  timeLeftMs: 0,
  intervalAction: null
};

// Player Management
function addPlayer(name) {
  if (name.trim() && !state.players.includes(name.trim())) {
    state.players.push(name.trim());
    render();
  }
}

function removePlayer(name) {
  state.players = state.players.filter(p => p !== name);
  render();
}

// Elements
const appDiv = document.getElementById('app');

// Router
function navigate(viewName) {
  state.currentView = viewName;
  if (viewName === 'impostor') {
    resetImpostor();
  } else if (viewName === 'never_have_i_ever') {
    startNeverHaveIEver();
  } else if (viewName === 'most_likely_to') {
    startMostLikelyTo();
  } else if (viewName === 'higher_or_lower') {
    startHigherOrLower();
  } else if (viewName === 'russian_roulette') {
    startRussianRoulette();
  } else if (viewName === 'ring_of_fire') {
    startRingOfFire();
  } else if (viewName === 'timebomb') {
    startTimebomb();
  } else if (viewName === 'truth_dare') {
    startTruthDare();
  } else if (viewName === 'heads_up') {
    startHeadsUp();
  }
  render();
}

// Render Functions
function render() {
  appDiv.innerHTML = '';
  
  if (state.currentView === 'home') {
    appDiv.appendChild(renderHome());
  } else if (state.currentView === 'players') {
    appDiv.appendChild(renderPlayers());
  } else if (state.currentView === 'impostor') {
    appDiv.appendChild(renderImpostor());
  } else if (state.currentView === 'never_have_i_ever') {
    appDiv.appendChild(renderNeverHaveIEver());
  } else if (state.currentView === 'most_likely_to') {
    appDiv.appendChild(renderMostLikelyTo());
  } else if (state.currentView === 'higher_or_lower') {
    appDiv.appendChild(renderHigherOrLower());
  } else if (state.currentView === 'russian_roulette') {
    appDiv.appendChild(renderRussianRoulette());
  } else if (state.currentView === 'ring_of_fire') {
    appDiv.appendChild(renderRingOfFire());
  } else if (state.currentView === 'timebomb') {
    appDiv.appendChild(renderTimebomb());
  } else if (state.currentView === 'truth_dare') {
    appDiv.appendChild(renderTruthDare());
  } else if (state.currentView === 'heads_up') {
    appDiv.appendChild(renderHeadsUp());
  } else {
    // If it's a specific game
    const viewDiv = document.createElement('div');
    viewDiv.className = 'view-container glass-panel';
    viewDiv.innerHTML = `
      <h1>Em Breve</h1>
      <p>Este jogo está em desenvolvimento.</p>
      <br/>
      <button class="btn" onclick="navigate('home')">Voltar ao Hub</button>
    `;
    appDiv.appendChild(viewDiv);
  }
}

function renderHome() {
  const container = document.createElement('div');
  container.className = 'view-container';
  
  container.innerHTML = `
    <h1>Riot</h1>
    <p style="text-align: center;">Seleciona um jogo para começar.</p>
    
    <div class="game-grid">
      <div class="glass-panel game-card full-width" onclick="navigate('players')">
        <h2>👥 Jogadores</h2>
        <p>${state.players.length > 0 ? `${state.players.length} Jogador(es) na lista` : 'Configura os jogadores primeiro!'}</p>
      </div>
      <div class="glass-panel game-card" onclick="navigate('impostor')">
        <h2>Impostor</h2>
        <p>Descobre quem é o falso.</p>
      </div>
      <div class="glass-panel game-card" onclick="navigate('never_have_i_ever')">
        <h2>Eu Nunca</h2>
        <p>Conta os teus segredos.</p>
      </div>
      <div class="glass-panel game-card" onclick="navigate('most_likely_to')">
        <h2>O Mais Provável</h2>
        <p>Apontem o dedo ao culpado.</p>
      </div>
      <div class="glass-panel game-card" onclick="navigate('timebomb')">
        <h2>Bomba-Relógio</h2>
        <p>Pensa rápido antes de explodir.</p>
      </div>
      <div class="glass-panel game-card" onclick="navigate('ring_of_fire')">
        <h2>Rings of Fire</h2>
        <p>O clássico jogo de cartas.</p>
      </div>
      <div class="glass-panel game-card" onclick="navigate('higher_or_lower')">
        <h2>Cima ou Baixo</h2>
        <p>Bebe se errares a carta seguinte.</p>
      </div>
      <div class="glass-panel game-card" onclick="navigate('truth_dare')">
        <h2>Verdade ou Consequência</h2>
        <p>Sem volta atrás.</p>
      </div>
      <div class="glass-panel game-card" onclick="navigate('russian_roulette')">
        <h2>Roleta Russa</h2>
        <p>Testa a tua sorte neste perigo mórbido.</p>
      </div>
      <div class="glass-panel game-card" onclick="navigate('heads_up')">
        <h2>Quem Sou Eu?</h2>
        <p>Adivinha a palavra na tua testa.</p>
      </div>
    </div>
  `;
  
  return container;
}

function renderPlayers() {
  const container = document.createElement('div');
  container.className = 'view-container glass-panel';
  
  let listHTML = '<ul class="player-list">';
  state.players.forEach(p => {
    listHTML += `<li>${p} <button class="btn-small" onclick="removePlayer('${p.replace(/'/g, "\\'")}')">X</button></li>`;
  });
  listHTML += '</ul>';

  container.innerHTML = `
    <h1>Configurar Jogadores</h1>
    <p style="text-align: center; margin-bottom: 20px;">Introduz os nomes de todos os jogadores.</p>
    
    <div style="display: flex; gap: 10px; margin-bottom: 20px;">
      <input type="text" id="newPlayerName" placeholder="Nome do jogador..." style="margin-bottom: 0;" onkeypress="if(event.key==='Enter') addPlayer(this.value)">
      <button class="btn" style="padding: 15px 20px;" onclick="addPlayer(document.getElementById('newPlayerName').value)">Adicionar</button>
    </div>
    
    ${state.players.length > 0 ? listHTML : '<p style="text-align:center; padding: 20px; color: var(--text-secondary);">Ainda não foram adicionados jogadores.</p>'}
    
    <button class="btn" style="width: 100%; margin-top: 10px;" onclick="navigate('home')">Concluído / Voltar</button>
  `;

  // Auto-focus input when navigating to this view
  setTimeout(() => {
    const input = container.querySelector('#newPlayerName');
    if (input) input.focus();
  }, 0);

  return container;
}

// Impostor Game Logic
function resetImpostor() {
  impostorState.phase = 'setup';
  impostorState.currentPlayerIndex = 0;
  impostorState.impostorPlayer = null;
  impostorState.category = null;
  impostorState.word = null;
  impostorState.selectedCategoryName = 'Aleatório';
}

function startImpostor() {
  if (state.players.length < 3) return;
  const categories = Object.keys(state.prompts.impostor.categories);
  
  let catName = impostorState.selectedCategoryName;
  if (catName === 'Aleatório') {
    catName = categories[Math.floor(Math.random() * categories.length)];
  }
  
  impostorState.category = catName;
  const words = state.prompts.impostor.categories[catName];
  impostorState.word = words[Math.floor(Math.random() * words.length)];
  
  const impostorIndex = Math.floor(Math.random() * state.players.length);
  impostorState.impostorPlayer = state.players[impostorIndex];
  
  impostorState.currentPlayerIndex = 0;
  impostorState.phase = 'pass';
  render();
}

function nextImpostorStep() {
  if(impostorState.currentPlayerIndex < state.players.length - 1) {
    impostorState.currentPlayerIndex++;
    impostorState.phase = 'pass';
  } else {
    impostorState.phase = 'play';
  }
  render();
}

function renderImpostor() {
  const container = document.createElement('div');
  container.className = 'view-container glass-panel';
  
  if (state.players.length < 3) {
    container.innerHTML = `
      <h1>Impostor</h1>
      <p style="text-align: center; color: #ff4757; font-weight: bold; margin-bottom: 20px;">Precisas de pelo menos 3 jogadores.</p>
      <button class="btn" style="width: 100%; margin-bottom: 10px;" onclick="navigate('players')">Adicionar Jogadores</button>
      <button class="btn" style="width: 100%; background: transparent; box-shadow: none;" onclick="navigate('home')">Voltar ao Riot</button>
    `;
    return container;
  }
  
  if (impostorState.phase === 'setup') {
    const cats = Object.keys(state.prompts.impostor.categories);
    let options = '<option value="Aleatório">Aleatório</option>';
    cats.forEach(c => options += `<option value="${c}">${c}</option>`);
    
    container.innerHTML = `
      <h1>Impostor</h1>
      <p style="text-align: center; margin-bottom: 20px;">Todos recebem uma palavra secreta da mesma categoria, exceto um (o Impostor). Façam perguntas e tentem expor o Impostor (ou, se fores tu, finge bem)!</p>
      <select id="impostorCategory" style="width: 100%; text-align: center; margin-bottom: 30px;" onchange="impostorState.selectedCategoryName = this.value">
        ${options}
      </select>
      <button class="btn" style="width: 100%; margin-bottom: 10px; background: linear-gradient(45deg, #00e5ff, #00b0ff);" onclick="startImpostor()">Começar</button>
      <button class="btn" style="width: 100%; background: transparent; box-shadow: none;" onclick="navigate('home')">Voltar ao Riot</button>
    `;
    
    setTimeout(() => {
      const select = container.querySelector('#impostorCategory');
      if (select) select.value = impostorState.selectedCategoryName;
    }, 0);
  } else if (impostorState.phase === 'pass') {
    const player = state.players[impostorState.currentPlayerIndex];
    container.innerHTML = `
      <h1>Passa o telemóvel!</h1>
      <p style="text-align: center; font-size: 1.5rem; margin: 30px 0;">É a vez do(a) <strong style="color: var(--accent-secondary);">${player}</strong></p>
      <button class="btn" style="width: 100%; margin-bottom: 10px;" onclick="impostorState.phase = 'reveal'; render();">Eu sou o(a) ${player}! (Revelar)</button>
    `;
  } else if (impostorState.phase === 'reveal') {
    const player = state.players[impostorState.currentPlayerIndex];
    const isImpostor = player === impostorState.impostorPlayer;
    container.innerHTML = `
      <h1 style="color: ${isImpostor ? 'var(--accent-primary)' : 'var(--accent-secondary)'};">${isImpostor ? 'TU ÉS O IMPOSTOR!' : 'Foi-te atribuído:'}</h1>
      <div style="background: rgba(0,0,0,0.5); padding: 30px; border-radius: 15px; margin: 30px 0; text-align: center;">
        ${isImpostor 
          ? `<h2 style="font-size: 2rem; margin: 0; color: white;">A Categoria é: <br/><span style="color: var(--accent-primary);">${impostorState.category}</span></h2>
             <p style="margin-top: 15px; color: var(--text-secondary);">Finge que sabes do que estão a falar!<br/>Presta muita atenção às perguntas deles.</p>` 
          : `<p style="color: var(--text-secondary); text-transform: uppercase; letter-spacing: 2px; font-size: 0.9rem; margin-bottom: 5px;">Categoria: ${impostorState.category}</p>
             <h2 style="font-size: 2.5rem; margin: 0; color: white;">${impostorState.word}</h2>`
        }
      </div>
      <button class="btn" style="width: 100%; margin-bottom: 10px; background: linear-gradient(45deg, #00e5ff, #00b0ff);" onclick="nextImpostorStep()">Esconder e Passar</button>
    `;
  } else if (impostorState.phase === 'play') {
    container.innerHTML = `
      <h1>Descobre o Impostor!</h1>
      <p style="text-align: center; margin: 20px 0; font-size: 1.2rem;">Todos já viram a sua palavra (ou não!).</p>
      <p style="text-align: center; margin-bottom: 30px;">À vez, façam uma pergunta uns aos outros relacionada com a palavra secreta para despistar o impostor, <br/>mas <strong>não</strong> demasiado óbvia!<br/><br/>Quando todos tiverem as suas respostas, votem em simultâneo em quem acham que é o Impostor!</p>
      <button class="btn" style="width: 100%; margin-bottom: 10px;" onclick="resetImpostor(); render();">Jogar Nova Ronda</button>
      <button class="btn" style="width: 100%; background: transparent; box-shadow: none;" onclick="navigate('home')">Voltar ao Riot</button>
    `;
  }
  
  return container;
}

// Never Have I Ever Logic
function startNeverHaveIEver() {
  const allPrompts = [...state.prompts.never_have_i_ever];
  neverHaveIEverState.prompts = allPrompts.sort(() => Math.random() - 0.5);
  neverHaveIEverState.currentIndex = 0;
}

function nextNeverHaveIEver() {
  if (neverHaveIEverState.currentIndex < neverHaveIEverState.prompts.length - 1) {
    neverHaveIEverState.currentIndex++;
  } else {
    neverHaveIEverState.currentIndex = 0;
    neverHaveIEverState.prompts.sort(() => Math.random() - 0.5);
  }
  render();
}

function renderNeverHaveIEver() {
  const container = document.createElement('div');
  container.className = 'view-container';
  
  const currentPrompt = neverHaveIEverState.prompts[neverHaveIEverState.currentIndex];
  const count = neverHaveIEverState.currentIndex + 1;
  const total = neverHaveIEverState.prompts.length;
  
  container.innerHTML = `
    <h1>Eu Nunca</h1>
    <p style="text-align: center; color: var(--text-secondary); margin-bottom: 20px;">Quem já fez isto, bebe! 🍻</p>
    
    <div class="glass-panel" style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 300px; cursor: pointer; text-align: center; margin-bottom: 20px; position: relative;" onclick="nextNeverHaveIEver()">
      <span style="position: absolute; top: 15px; right: 15px; color: var(--text-secondary); font-size: 0.9rem;">${count}/${total}</span>
      <h2 style="font-size: 1.8rem; margin: 0; line-height: 1.4;">${currentPrompt}</h2>
    </div>
    
    <p style="text-align: center; color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 30px;">Toca no cartão para a próxima</p>
    
    <button class="btn" style="width: 100%; background: transparent; box-shadow: none; padding: 10px;" onclick="navigate('home')">Voltar ao Riot</button>
  `;
  
  return container;
}

// Ring of Fire Logic
function startRingOfFire() {
  const suits = ['♠', '♥', '♦', '♣'];
  const values = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  
  let deck = [];
  suits.forEach(suit => {
    values.forEach(value => {
      deck.push({ 
        value, 
        suit, 
        color: (suit === '♥' || suit === '♦') ? '#ff3b30' : 'white' 
      });
    });
  });
  
  ringOfFireState.deck = deck.sort(() => Math.random() - 0.5);
  ringOfFireState.kingsDrawn = 0;
  ringOfFireState.currentCard = null;
  ringOfFireState.currentPlayerIndex = 0;
  ringOfFireState.gameOver = false;
}

function drawRingOfFireCard() {
  if (ringOfFireState.deck.length === 0 || ringOfFireState.gameOver) return;
  
  if (state.players.length === 0) {
    alert("Adiciona pelo menos um jogador no ecrã de Jogadores primeiro!");
    return;
  }
  
  const card = ringOfFireState.deck.pop();
  ringOfFireState.currentCard = card;
  
  if (card.value === 'K') {
    ringOfFireState.kingsDrawn++;
    if (ringOfFireState.kingsDrawn >= 4) {
      ringOfFireState.gameOver = true;
    }
  }
  
  render();
}

function nextRingOfFirePlayer() {
  if (ringOfFireState.gameOver) return;
  
  ringOfFireState.currentCard = null;
  ringOfFireState.currentPlayerIndex = (ringOfFireState.currentPlayerIndex + 1) % state.players.length;
  render();
}

function renderRingOfFire() {
  const container = document.createElement('div');
  container.className = 'view-container';
  
  if (state.players.length === 0) {
    container.innerHTML = `
      <h1>Rings of Fire 🔥</h1>
      <p style="color: var(--text-secondary); text-align: center; margin-bottom: 20px;">Precisas de jogadores para jogar Rings of Fire!</p>
      <button class="btn" style="width: 100%; margin-bottom: 10px;" onclick="navigate('players')">Adicionar Jogadores</button>
      <button class="btn" style="width: 100%; background: transparent; box-shadow: none;" onclick="navigate('home')">Voltar ao Riot</button>
    `;
    return container;
  }
  
  const currentPlayer = state.players[ringOfFireState.currentPlayerIndex];
  
  let content = '';
  
  if (ringOfFireState.gameOver) {
    content = `
      <div class="glass-panel" style="text-align: center; border: 2px solid var(--accent-color); margin-bottom: 20px;">
        <h2 style="color: var(--accent-color); font-size: 2rem;">REI FINAL! 👑</h2>
        <p style="font-size: 1.5rem; margin: 20px 0;"><strong>${currentPlayer}</strong> tirou o 4º Rei!</p>
        <p style="color: var(--text-secondary);">Tens de beber o copo do meio todo de uma só vez. O jogo acabou!</p>
      </div>
      <button class="btn" style="width: 100%; margin-top: 20px;" onclick="startRingOfFire(); render();">Jogar Novamente</button>
    `;
  } else if (!ringOfFireState.currentCard) {
    content = `
      <p style="text-align: center; color: var(--text-secondary); font-size: 1.2rem;">É a vez de:</p>
      <h2 style="text-align: center; color: var(--primary-color); font-size: 2.5rem; margin-top: 5px; margin-bottom: 30px;">${currentPlayer}</h2>
      
      <div style="display: flex; justify-content: center; margin-bottom: 30px;">
        <div class="glass-panel" style="width: 180px; height: 260px; display: flex; align-items: center; justify-content: center; cursor: pointer; border: 2px dashed rgba(255,255,255,0.2);" onclick="drawRingOfFireCard()">
          <span style="font-size: 4rem;">🃏</span>
        </div>
      </div>
      <p style="text-align: center; color: var(--text-secondary);">Toca no baralho para tirar uma carta<br>(${ringOfFireState.deck.length} cartas restantes)</p>
    `;
  } else {
    const card = ringOfFireState.currentCard;
    const rule = state.prompts.ring_of_fire[card.value];
    
    const ruleSplitIndex = rule.indexOf('-');
    let ruleTitle = rule;
    let ruleDesc = '';
    if (ruleSplitIndex > -1) {
      ruleTitle = rule.substring(0, ruleSplitIndex).trim();
      ruleDesc = rule.substring(ruleSplitIndex + 1).trim();
    }
    
    content = `
      <p style="text-align: center; color: var(--text-secondary); font-size: 1.2rem;">Carta do ${currentPlayer}:</p>
      
      <div style="display: flex; justify-content: center; margin-bottom: 20px;">
        <div class="glass-panel" style="width: 180px; height: 260px; display: flex; flex-direction: column; justify-content: space-between; align-items: center; background-color: rgba(20,20,20,0.8); color: ${card.color}; padding: 15px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1);">
          <span style="font-size: 2.5rem; align-self: flex-start; line-height: 1;">${card.value}<br><span style="font-size: 1.5rem;">${card.suit}</span></span>
          <span style="font-size: 5rem; ${card.value === 'K' || card.value === 'Q' || card.value === 'J' ? 'filter: drop-shadow(0 0 10px '+card.color+');' : ''}">${card.suit}</span>
          <span style="font-size: 2.5rem; align-self: flex-end; line-height: 1; text-align: right;"><span style="font-size: 1.5rem;">${card.suit}</span><br>${card.value}</span>
        </div>
      </div>
      
      <div class="glass-panel" style="text-align: center; margin-bottom: 20px;">
        <h3 style="color: var(--accent-color); font-size: 1.6rem; margin: 0 0 10px 0;">${ruleTitle}</h3>
        <p style="font-size: 1.1rem; margin: 0; line-height: 1.4; color: #fff;">${ruleDesc}</p>
      </div>
      
      <button class="btn" style="width: 100%; margin-bottom: 10px;" onclick="nextRingOfFirePlayer()">Próximo Jogador</button>
    `;
  }
  
  let header = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
      <h1 style="margin: 0; font-size: 1.5rem;">Rings of Fire 🔥</h1>
      <span style="background: rgba(255,255,255,0.1); padding: 5px 12px; border-radius: 20px; font-weight: bold; font-size: 0.9rem;">
        Reis: ${ringOfFireState.kingsDrawn}/4
      </span>
    </div>
  `;
  
  container.innerHTML = header + content + `
    <button class="btn" style="width: 100%; background: transparent; box-shadow: none; padding: 10px;" onclick="navigate('home')">Voltar ao Riot</button>
  `;
  
  return container;
}

// Timebomb Logic
function startTimebomb() {
  const allCategories = [...state.prompts.timebomb_categories];
  timebombState.categories = allCategories.sort(() => Math.random() - 0.5);
  timebombState.currentIndex = 0;
  timebombState.isActive = false;
  timebombState.isExploded = false;
  if (timebombState.intervalAction) {
    clearInterval(timebombState.intervalAction);
    timebombState.intervalAction = null;
  }
}

function startBombTimer() {
  timebombState.isActive = true;
  timebombState.isExploded = false;
  
  // Random time between 15 and 45 seconds (in ms)
  timebombState.timeLeftMs = Math.floor(Math.random() * (45000 - 15000 + 1)) + 15000;
  
  if (timebombState.intervalAction) clearInterval(timebombState.intervalAction);
  
  timebombState.intervalAction = setInterval(() => {
    timebombState.timeLeftMs -= 50;
    
    // Update DOM directly instead of full render() to avoid resetting CSS animations
    const timerElement = document.getElementById('bomb-timer-display');
    if (timerElement) {
      if (timebombState.timeLeftMs > 0) {
        const seconds = Math.floor(timebombState.timeLeftMs / 1000);
        const ms = Math.floor((timebombState.timeLeftMs % 1000) / 10);
        timerElement.innerText = seconds.toString().padStart(2, '0') + ':' + ms.toString().padStart(2, '0');
        
        // Color changes based on urgency
        if (timebombState.timeLeftMs <= 5000) {
          timerElement.style.color = '#ff3b30';
          timerElement.style.textShadow = '0 0 15px rgba(255, 59, 48, 0.8)';
          if (timebombState.timeLeftMs % 200 < 100) {
            timerElement.style.opacity = '0.5';
          } else {
            timerElement.style.opacity = '1';
          }
        }
      }
    }
    
    if (timebombState.timeLeftMs <= 0) {
      clearInterval(timebombState.intervalAction);
      timebombState.intervalAction = null;
      timebombState.isActive = false;
      timebombState.isExploded = true;
      render();
    }
  }, 50);
  
  render();
}

function nextTimebombCategory() {
  timebombState.isActive = false;
  timebombState.isExploded = false;
  if (timebombState.intervalAction) {
    clearInterval(timebombState.intervalAction);
    timebombState.intervalAction = null;
  }
  
  if (timebombState.currentIndex < timebombState.categories.length - 1) {
    timebombState.currentIndex++;
  } else {
    timebombState.currentIndex = 0;
    timebombState.categories.sort(() => Math.random() - 0.5);
  }
  render();
}

function renderTimebomb() {
  const container = document.createElement('div');
  container.className = 'view-container';
  
  const currentCategory = timebombState.categories[timebombState.currentIndex];
  let content = '';
  
  if (timebombState.isExploded) {
    content = `
      <div style="text-align: center; background-color: rgba(255, 59, 48, 0.2); border: 2px solid #ff3b30; color: white; padding: 40px 20px; border-radius: 12px; margin: 20px 0; animation: shake 0.5s;">
        <h2 style="font-size: 3rem; margin: 0; text-shadow: 0 0 10px rgba(255,59,48,0.8); color: #ff3b30;">💥 KABOOM! 💥</h2>
        <p style="font-size: 1.2rem; margin-top: 15px;">Acabou o tempo! Se tinhas o telemóvel sentes a derrota... Bebe!</p>
      </div>
      <button class="btn" style="width: 100%; margin-top: 20px;" onclick="nextTimebombCategory()">Próxima Ronda</button>
    `;
  } else if (timebombState.isActive) {
    content = `
      <div class="glass-panel" style="margin-bottom: 20px;">
        <p style="text-align: center; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 2px;">Diz um item de:</p>
        <h2 style="text-align: center; color: white; font-size: 2.2rem; margin: 10px 0 20px 0;">${currentCategory}</h2>
      </div>
      
      <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; margin-bottom: 30px;">
        <div style="font-size: 6rem; animation: pulse 0.4s infinite alternate; text-shadow: 0 0 20px rgba(255,255,255,0.3);">💣</div>
        <div id="bomb-timer-display" style="font-size: 3.5rem; font-family: monospace; font-weight: bold; margin-top: 15px; color: #00e5ff; text-shadow: 0 0 10px rgba(0, 229, 255, 0.5); letter-spacing: 2px;">--:--</div>
      </div>
      
      <p style="text-align: center; color: #ffeb3b; font-size: 1.2rem; margin-bottom: 20px; font-weight: bold;">O cronómetro não perdoa!<br>Diz e passa rápido!</p>
      
      <button class="btn" style="width: 100%; background: transparent; border: 1px solid #ff3b30; box-shadow: none;" onclick="nextTimebombCategory()">Desistir / Parar Jogo</button>
    `;
  } else {
    content = `
      <p style="text-align: center; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 2px;">A Categoria Será:</p>
      <h2 style="text-align: center; color: white; font-size: 2.2rem; margin: 10px 0 30px 0;">${currentCategory}</h2>
      
      <div class="glass-panel" style="text-align: center; margin-bottom: 30px;">
        <p style="margin: 0;">Quando clicares no botão, o cronómetro liga (temos até 45s de limite). Cada pessoa diz um item desta categoria e passa o telemóvel de imediato!</p>
      </div>
      
      <button class="btn" style="width: 100%; background: linear-gradient(45deg, #ff3b30, #ff8a80); color: white; padding: 15px; font-size: 1.2rem;" onclick="startBombTimer()">INICIAR BOMBA 💥</button>
      <button class="btn" style="width: 100%; background: transparent; margin-top: 10px; box-shadow: none;" onclick="nextTimebombCategory()">Trocar de Categoria</button>
    `;
  }
  
  container.innerHTML = `
    <h1 style="margin-bottom: 10px;">Bomba-Relógio ⏱️</h1>
    ${content}
    <button class="btn" style="width: 100%; background: transparent; box-shadow: none; margin-top: 20px; padding: 10px;" onclick="navigate('home')">Voltar ao Riot</button>
  `;
  
  // Set initial text if active
  if (timebombState.isActive) {
    setTimeout(() => {
      const timerElement = document.getElementById('bomb-timer-display');
      if (timerElement) {
        const seconds = Math.floor(timebombState.timeLeftMs / 1000);
        const ms = Math.floor((timebombState.timeLeftMs % 1000) / 10);
        timerElement.innerText = seconds.toString().padStart(2, '0') + ':' + ms.toString().padStart(2, '0');
      }
    }, 0);
  }
  
  return container;
}

// Truth or Dare Logic
function startTruthDare() {
  const allTruths = [...state.prompts.truth_dare.truths];
  const allDares = [...state.prompts.truth_dare.dares];
  
  truthDareState.truths = allTruths.sort(() => Math.random() - 0.5);
  truthDareState.dares = allDares.sort(() => Math.random() - 0.5);
  truthDareState.truthIndex = 0;
  truthDareState.dareIndex = 0;
  truthDareState.currentPlayerIndex = 0;
  truthDareState.currentMode = null;
  truthDareState.currentText = '';
}

function selectTruthDare(mode) {
  truthDareState.currentMode = mode;
  
  if (mode === 'truth') {
    truthDareState.currentText = truthDareState.truths[truthDareState.truthIndex];
    truthDareState.truthIndex++;
    if (truthDareState.truthIndex >= truthDareState.truths.length) {
      truthDareState.truthIndex = 0;
      truthDareState.truths.sort(() => Math.random() - 0.5);
    }
  } else {
    truthDareState.currentText = truthDareState.dares[truthDareState.dareIndex];
    truthDareState.dareIndex++;
    if (truthDareState.dareIndex >= truthDareState.dares.length) {
      truthDareState.dareIndex = 0;
      truthDareState.dares.sort(() => Math.random() - 0.5);
    }
  }
  
  render();
}

function nextTruthDarePlayer() {
  truthDareState.currentMode = null;
  truthDareState.currentText = '';
  truthDareState.currentPlayerIndex = (truthDareState.currentPlayerIndex + 1) % state.players.length;
  render();
}

function renderTruthDare() {
  const container = document.createElement('div');
  container.className = 'view-container';
  
  if (state.players.length === 0) {
    container.innerHTML = `
      <h1>V. ou Consequência 🎭</h1>
      <p style="color: var(--text-secondary); text-align: center; margin-bottom: 20px;">Precisas de adicionar jogadores!</p>
      <button class="btn" style="width: 100%; margin-bottom: 10px;" onclick="navigate('players')">Adicionar Jogadores</button>
      <button class="btn" style="width: 100%; background: transparent; box-shadow: none;" onclick="navigate('home')">Voltar ao Riot</button>
    `;
    return container;
  }
  
  const currentPlayer = state.players[truthDareState.currentPlayerIndex];
  let content = '';
  
  if (!truthDareState.currentMode) {
    content = `
      <p style="text-align: center; color: var(--text-secondary); font-size: 1.2rem;">É a vez de:</p>
      <h2 style="text-align: center; color: white; font-size: 2.5rem; margin-top: 5px; margin-bottom: 30px;">${currentPlayer}</h2>
      
      <p style="text-align: center; margin-bottom: 20px; font-size: 1.1rem;">A garrafa apontou para ti, o que escolhes?</p>
      
      <div style="display: flex; gap: 15px; margin-bottom: 30px;">
        <div class="glass-panel" style="flex: 1; text-align: center; cursor: pointer; border: 2px solid #00b0ff; background: rgba(0, 176, 255, 0.1);" onclick="selectTruthDare('truth')">
          <span style="font-size: 3.5rem; display: block; margin-bottom: 10px;">😇</span>
          <h3 style="color: #00b0ff; margin: 0;">VERDADE</h3>
        </div>
        
        <div class="glass-panel" style="flex: 1; text-align: center; cursor: pointer; border: 2px solid #ff2a5f; background: rgba(255, 42, 95, 0.1);" onclick="selectTruthDare('dare')">
          <span style="font-size: 3.5rem; display: block; margin-bottom: 10px;">😈</span>
          <h3 style="color: #ff2a5f; margin: 0;">CONSEQ.</h3>
        </div>
      </div>
    `;
  } else {
    const isTruth = truthDareState.currentMode === 'truth';
    const color = isTruth ? '#00b0ff' : '#ff2a5f';
    const title = isTruth ? 'VERDADE' : 'CONSEQUÊNCIA';
    const emoji = isTruth ? '😇' : '😈';
    
    content = `
      <p style="text-align: center; color: var(--text-secondary); font-size: 1.2rem;">${title} para:</p>
      <h2 style="text-align: center; color: ${color}; font-size: 2.2rem; margin-top: 5px; margin-bottom: 20px;">${currentPlayer}</h2>
      
      <div class="glass-panel" style="text-align: center; border: 2px solid ${color}; background: rgba(0,0,0,0.4); margin-bottom: 30px;">
        <span style="font-size: 4rem;">${emoji}</span>
        <p style="font-size: 1.4rem; color: white; margin-top: 20px; line-height: 1.4;">${truthDareState.currentText}</p>
      </div>
      
      <button class="btn" style="width: 100%; margin-bottom: 15px; background: linear-gradient(45deg, ${color}, ${isTruth ? '#00e5ff' : '#ff6b8b'});" onclick="nextTruthDarePlayer()">Concluído! Próximo Jogador</button>
    `;
  }
  
  container.innerHTML = `
    <h1 style="margin-bottom: 10px;">V. ou C. 🎭</h1>
    ${content}
    <button class="btn" style="width: 100%; background: transparent; box-shadow: none; padding: 10px;" onclick="navigate('home')">Voltar ao Riot</button>
  `;
  
  return container;
}

// Heads Up Logic
function startHeadsUp() {
  headsUpState.categoryName = null;
  headsUpState.words = [];
  headsUpState.currentWordIndex = 0;
  headsUpState.score = { correct: 0, skip: 0 };
  headsUpState.isPlaying = false;
  headsUpState.isFinished = false;
  headsUpState.timeLeftMs = 0;
  if (headsUpState.intervalAction) {
    clearInterval(headsUpState.intervalAction);
    headsUpState.intervalAction = null;
  }
}

function selectHeadsUpCategory(categoryName) {
  let words;
  
  if (categoryName === 'Aleatório') {
    // Flatten all categories into objects with category metadata
    const allCategories = state.prompts.heads_up.categories;
    words = [];
    Object.keys(allCategories).forEach(cat => {
      allCategories[cat].forEach(word => {
        words.push({ word, category: cat });
      });
    });
  } else {
    words = state.prompts.heads_up.categories[categoryName].map(word => ({ word, category: categoryName }));
  }
  
  headsUpState.categoryName = categoryName;
  headsUpState.words = words.sort(() => Math.random() - 0.5);
  headsUpState.currentWordIndex = 0;
  headsUpState.score = { correct: 0, skip: 0 };
  headsUpState.isPlaying = false;
  headsUpState.isFinished = false;
  render();
}

function startHeadsUpRound() {
  headsUpState.isPlaying = true;
  headsUpState.isFinished = false;
  headsUpState.timeLeftMs = 60000;

  if (headsUpState.intervalAction) clearInterval(headsUpState.intervalAction);

  headsUpState.intervalAction = setInterval(() => {
    headsUpState.timeLeftMs -= 100;

    const timerEl = document.getElementById('headsup-timer');
    if (timerEl) {
      const secs = Math.ceil(headsUpState.timeLeftMs / 1000);
      timerEl.innerText = secs + 's';

      if (headsUpState.timeLeftMs <= 10000) {
        timerEl.style.color = '#ff3b30';
        timerEl.style.textShadow = '0 0 12px rgba(255,59,48,0.8)';
        if (headsUpState.timeLeftMs % 400 < 200) {
          timerEl.style.opacity = '0.4';
        } else {
          timerEl.style.opacity = '1';
        }
      }
    }

    if (headsUpState.timeLeftMs <= 0) {
      clearInterval(headsUpState.intervalAction);
      headsUpState.intervalAction = null;
      headsUpState.isPlaying = false;
      headsUpState.isFinished = true;
      render();
    }
  }, 100);

  render();
}

function headsUpCorrect() {
  headsUpState.score.correct++;
  headsUpState.currentWordIndex++;
  if (headsUpState.currentWordIndex >= headsUpState.words.length) {
    headsUpState.words.sort(() => Math.random() - 0.5);
    headsUpState.currentWordIndex = 0;
  }
  
  const current = headsUpState.words[headsUpState.currentWordIndex];
  const wordEl = document.getElementById('headsup-word');
  const catBadge = document.getElementById('headsup-word-cat');
  if (wordEl) {
    wordEl.style.transition = 'opacity 0.15s';
    wordEl.style.opacity = '0';
    setTimeout(() => {
      wordEl.innerText = current.word;
      wordEl.style.opacity = '1';
      if (catBadge) catBadge.innerText = current.category;
    }, 150);
  }
  
  const scoreEl = document.getElementById('headsup-score');
  if (scoreEl) scoreEl.innerText = headsUpState.score.correct;
}

function headsUpSkip() {
  headsUpState.score.skip++;
  headsUpState.currentWordIndex++;
  if (headsUpState.currentWordIndex >= headsUpState.words.length) {
    headsUpState.words.sort(() => Math.random() - 0.5);
    headsUpState.currentWordIndex = 0;
  }

  const current = headsUpState.words[headsUpState.currentWordIndex];
  const wordEl = document.getElementById('headsup-word');
  const catBadge = document.getElementById('headsup-word-cat');
  if (wordEl) {
    wordEl.style.transition = 'opacity 0.15s';
    wordEl.style.opacity = '0';
    setTimeout(() => {
      wordEl.innerText = current.word;
      wordEl.style.opacity = '1';
      if (catBadge) catBadge.innerText = current.category;
    }, 150);
  }
}

function renderHeadsUp() {
  const container = document.createElement('div');
  container.className = 'view-container';

  const categories = Object.keys(state.prompts.heads_up.categories);
  const categoryEmojis = {
    'Animais': '🦁', 'Filmes': '🎬', 'Celebridades': '⭐',
    'Países': '🌍', 'Profissões': '💼', 'Desportos': '⚽',
    'Comida': '🍕', 'Lugares Famosos': '🗼'
  };

  let content = '';

  if (headsUpState.isFinished) {
    content = `
      <div class="glass-panel" style="text-align: center; border: 2px solid var(--accent-secondary); margin-bottom: 25px;">
        <h2 style="color: var(--accent-secondary); font-size: 2rem; margin: 0 0 5px 0;">⏱️ Tempo Esgotado!</h2>
        <p style="color: var(--text-secondary); margin: 0;">Categoria: <strong style="color:white;">${headsUpState.categoryName}</strong></p>
      </div>
      
      <div style="display: flex; gap: 15px; margin-bottom: 30px; flex-wrap: wrap;">
        <div class="glass-panel" style="flex: 1; min-width: 120px; text-align: center; border: 2px solid #30d158;">
          <span style="font-size: 2.5rem;">✅</span>
          <p style="color: var(--text-secondary); margin: 5px 0 0 0; font-size: 0.9rem;">CERTAS</p>
          <h2 style="color: #30d158; font-size: 3rem; margin: 0; word-break: break-word;">${headsUpState.score.correct}</h2>
        </div>
        <div class="glass-panel" style="flex: 1; min-width: 120px; text-align: center; border: 2px solid #ff9f0a;">
          <span style="font-size: 2.5rem;">⏭️</span>
          <p style="color: var(--text-secondary); margin: 5px 0 0 0; font-size: 0.9rem;">PASSADAS</p>
          <h2 style="color: #ff9f0a; font-size: 3rem; margin: 0; word-break: break-word;">${headsUpState.score.skip}</h2>
        </div>
      </div>
      
      <button class="btn" style="width: 100%; margin-bottom: 10px;" onclick="selectHeadsUpCategory('${headsUpState.categoryName}')">Jogar Novamente</button>
      <button class="btn" style="width: 100%; background: transparent; box-shadow: none;" onclick="startHeadsUp(); render();">Mudar Categoria</button>
    `;
  } else if (headsUpState.isPlaying) {
    const current = headsUpState.words[headsUpState.currentWordIndex];
    const isRandom = headsUpState.categoryName === 'Aleatório';
    content = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 10px;">
        <span style="background: rgba(255,255,255,0.1); padding: 5px 12px; border-radius: 20px; font-size: 0.9rem; text-align: center; flex: 1; min-width: 80px; word-break: break-word;">${headsUpState.categoryName}</span>
        <span id="headsup-timer" style="font-size: 2rem; font-weight: bold; color: #00e5ff; text-shadow: 0 0 10px rgba(0, 229, 255, 0.5); text-align: center; flex: 1; min-width: 60px;">60s</span>
        <span style="background: rgba(255,255,255,0.1); padding: 5px 12px; border-radius: 20px; font-size: 0.9rem; text-align: center; flex: 1; min-width: 80px;">✅ <span id="headsup-score">${headsUpState.score.correct}</span></span>
      </div>

      <div class="glass-panel" style="text-align: center; min-height: 200px; display: flex; flex-direction: column; align-items: center; justify-content: center; margin-bottom: 25px; border: 2px solid rgba(255,255,255,0.15);">
        ${isRandom ? `<span id="headsup-word-cat" style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 2px; color: var(--text-secondary); margin-bottom: 10px; word-break: break-word;">${current.category}</span>` : ''}
        <h2 id="headsup-word" style="font-size: 2.8rem; margin: 0; color: white; line-height: 1.2; word-break: break-word;">${current.word}</h2>
      </div>

      <p style="text-align: center; color: var(--text-secondary); margin-bottom: 20px; font-size: 0.95rem;">
        Segura o telemóvel virado para os outros — eles dão pistas e tu adivinhas!
      </p>

      <div style="display: flex; gap: 15px; flex-wrap: wrap;">
        <button onclick="headsUpSkip()" style="flex: 1; min-width: 130px; padding: 18px; border-radius: 50px; border: 2px solid #ff9f0a; background: rgba(255, 159, 10, 0.15); color: #ff9f0a; font-size: 1.1rem; font-weight: bold; cursor: pointer; font-family: 'Outfit', sans-serif;">
          ⏭️ Passa
        </button>
        <button onclick="headsUpCorrect()" style="flex: 1; min-width: 130px; padding: 18px; border-radius: 50px; border: 2px solid #30d158; background: rgba(48, 209, 88, 0.15); color: #30d158; font-size: 1.1rem; font-weight: bold; cursor: pointer; font-family: 'Outfit', sans-serif;">
          ✅ Certa!
        </button>
      </div>
    `;
  } else if (headsUpState.categoryName) {
    content = `
      <p style="text-align: center; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 2px; margin-bottom: 5px;">Categoria escolhida:</p>
      <h2 style="text-align: center; font-size: 2.2rem; margin-bottom: 30px;">${categoryEmojis[headsUpState.categoryName] || '🎯'} ${headsUpState.categoryName}</h2>
      
      <div class="glass-panel" style="text-align: center; margin-bottom: 30px;">
        <p style="margin: 0;">Passa o telemóvel à pessoa que vai adivinhar. Ela segura-o com o ecrã virado para os amigos — eles dão pistas sem dizer a palavra! Tens <strong>60 segundos</strong>.</p>
      </div>

      <button class="btn" style="width: 100%; background: linear-gradient(45deg, #30d158, #00e5ff); color: #000; font-size: 1.2rem; padding: 18px; margin-bottom: 10px;" onclick="startHeadsUpRound()">🚀 Começar!</button>
      <button class="btn" style="width: 100%; background: transparent; box-shadow: none;" onclick="startHeadsUp(); render();">Escolher Outra Categoria</button>
    `;
  } else {
    // Category selection screen
    const catGrid = categories.map(cat => `
      <div class="glass-panel" style="text-align: center; cursor: pointer; padding: 20px 10px; word-break: break-word;" onclick="selectHeadsUpCategory('${cat}')">
        <span style="font-size: 2.5rem;">${categoryEmojis[cat] || '🎯'}</span>
        <p style="margin: 8px 0 0 0; font-weight: bold; font-size: 0.95rem;">${cat}</p>
      </div>
    `).join('');

    const randomCard = `
      <div class="glass-panel" style="text-align: center; cursor: pointer; padding: 20px 10px; grid-column: span 2; border: 2px solid rgba(255,255,255,0.2); background: linear-gradient(135deg, rgba(255,42,95,0.1), rgba(0,229,255,0.1));" onclick="selectHeadsUpCategory('Aleatório')">
        <span style="font-size: 2.5rem;">🎲</span>
        <p style="margin: 8px 0 0 0; font-weight: bold; font-size: 1rem;">Aleatório</p>
        <p style="margin: 4px 0 0 0; font-size: 0.8rem; color: var(--text-secondary);">Todas as categorias misturadas</p>
      </div>
    `;

    content = `
      <p style="text-align: center; color: var(--text-secondary); margin-bottom: 20px;">Escolhe uma categoria para adivinhar:</p>
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 20px;">
        ${catGrid}
        ${randomCard}
      </div>
    `;
  }

  container.innerHTML = `
    <h1 style="margin-bottom: 10px;">Quem Sou Eu? 🤔</h1>
    ${content}
    <button class="btn" style="width: 100%; background: transparent; box-shadow: none; margin-top: 15px; padding: 10px;" onclick="navigate('home')">Voltar ao Riot</button>
  `;

  return container;
}

// Most Likely To Logic
function startMostLikelyTo() {
  const allPrompts = [...state.prompts.most_likely_to];
  mostLikelyToState.prompts = allPrompts.sort(() => Math.random() - 0.5);
  mostLikelyToState.currentIndex = 0;
}

function nextMostLikelyTo() {
  if (mostLikelyToState.currentIndex < mostLikelyToState.prompts.length - 1) {
    mostLikelyToState.currentIndex++;
  } else {
    mostLikelyToState.currentIndex = 0;
    mostLikelyToState.prompts.sort(() => Math.random() - 0.5);
  }
  render();
}

function renderMostLikelyTo() {
  const container = document.createElement('div');
  container.className = 'view-container';
  
  if (!mostLikelyToState.prompts || mostLikelyToState.prompts.length === 0) {
    startMostLikelyTo();
  }
  
  const currentPrompt = mostLikelyToState.prompts[mostLikelyToState.currentIndex];
  const count = mostLikelyToState.currentIndex + 1;
  const total = mostLikelyToState.prompts.length;
  
  container.innerHTML = `
    <h1>O Mais Provável</h1>
    <p style="text-align: center; color: var(--text-secondary); margin-bottom: 20px;">Apontem ao mesmo tempo para a pessoa que é o mais provável de...</p>
    
    <div class="glass-panel" style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 300px; cursor: pointer; text-align: center; margin-bottom: 20px; position: relative;" onclick="nextMostLikelyTo()">
      <span style="position: absolute; top: 15px; right: 15px; color: var(--text-secondary); font-size: 0.9rem;">${count}/${total}</span>
      <h2 style="font-size: 1.8rem; margin: 0; line-height: 1.4;">${currentPrompt}</h2>
    </div>
    
    <p style="text-align: center; color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 30px;">Toca no cartão para a próxima pergunta</p>
    <button class="btn" style="width: 100%; background: transparent; box-shadow: none; padding: 10px;" onclick="navigate('home')">Voltar ao Riot</button>
  `;
  
  return container;
}

// Higher or Lower Logic
function startHigherOrLower() {
  const suits = ['♠', '♥', '♦', '♣'];
  const values = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  
  let deck = [];
  suits.forEach(suit => {
    values.forEach((value, index) => {
      deck.push({ 
        value, 
        suit, 
        color: (suit === '♥' || suit === '♦') ? '#ff3b30' : 'white',
        numValue: index
      });
    });
  });
  
  higherOrLowerState.deck = deck.sort(() => Math.random() - 0.5);
  higherOrLowerState.currentCard = higherOrLowerState.deck.pop();
  higherOrLowerState.currentPlayerIndex = 0;
  higherOrLowerState.pot = 1;
  higherOrLowerState.gameOver = false;
  higherOrLowerState.message = 'Adivinha: a próxima carta é maior ou menor?';
}

function guessHigherOrLower(guess) {
  if (higherOrLowerState.deck.length === 0) return;
  if (state.players.length === 0) {
    alert("Adiciona pelo menos um jogador!");
    return;
  }
  
  const currentCard = higherOrLowerState.currentCard;
  const nextCard = higherOrLowerState.deck.pop();
  higherOrLowerState.currentCard = nextCard;
  
  let correct = false;
  if (guess === 'higher' && nextCard.numValue > currentCard.numValue) correct = true;
  if (guess === 'lower' && nextCard.numValue < currentCard.numValue) correct = true;
  
  const player = state.players[higherOrLowerState.currentPlayerIndex];
  
  if (correct) {
    higherOrLowerState.pot += 1;
    higherOrLowerState.message = '✅ Acertaste! O pote acumula para ' + higherOrLowerState.pot + ' carta(s). Passa a vez!';
    higherOrLowerState.currentPlayerIndex = (higherOrLowerState.currentPlayerIndex + 1) % state.players.length;
  } else {
    higherOrLowerState.message = '❌ Falhaste! O ' + player + ' tem de beber ' + higherOrLowerState.pot + ' golo(s)! O pote reiniciou.';
    higherOrLowerState.pot = 1;
    higherOrLowerState.currentPlayerIndex = (higherOrLowerState.currentPlayerIndex + 1) % state.players.length;
  }
  
  if (higherOrLowerState.deck.length === 0) {
    higherOrLowerState.gameOver = true;
  }
  
  render();
}

function renderHigherOrLower() {
  const container = document.createElement('div');
  container.className = 'view-container';
  
  if (state.players.length === 0) {
    container.innerHTML = `
      <h1>Cima ou Baixo 🃏</h1>
      <p style="text-align: center; margin-bottom: 20px;">Precisas de jogadores.</p>
      <button class="btn" style="width: 100%; margin-bottom: 10px;" onclick="navigate('players')">Adicionar Jogadores</button>
      <button class="btn" style="width: 100%; background: transparent;" onclick="navigate('home')">Voltar</button>
    `;
    return container;
  }
  
  const currentPlayer = state.players[higherOrLowerState.currentPlayerIndex];
  const card = higherOrLowerState.currentCard;
  
  if (higherOrLowerState.gameOver) {
    container.innerHTML = `
      <h1>Cima ou Baixo 🃏</h1>
      <div class="glass-panel" style="text-align: center; margin-bottom: 20px;">
        <h2 style="color: var(--accent-primary);">Fim do Baralho!</h2>
      </div>
      <button class="btn" style="width: 100%; margin-top: 20px;" onclick="startHigherOrLower(); render();">Jogar de Novo</button>
      <button class="btn" style="width: 100%; background: transparent;" onclick="navigate('home')">Voltar</button>
    `;
    return container;
  }
  
  const cardHTML = card ? `
    <div style="display: flex; justify-content: center; margin-bottom: 20px;">
      <div class="glass-panel" style="width: 150px; height: 220px; display: flex; flex-direction: column; justify-content: space-between; align-items: center; background-color: rgba(20,20,20,0.8); color: ${card.color}; padding: 15px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1);">
        <span style="font-size: 2rem; align-self: flex-start; line-height: 1;">${card.value}<br><span style="font-size: 1.2rem;">${card.suit}</span></span>
        <span style="font-size: 4rem;">${card.suit}</span>
        <span style="font-size: 2rem; align-self: flex-end; line-height: 1; text-align: right;"><span style="font-size: 1.2rem;">${card.suit}</span><br>${card.value}</span>
      </div>
    </div>
  ` : '';
  
  container.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
      <h1 style="margin: 0; font-size: 1.5rem;">Cima ou Baixo 🃏</h1>
      <span style="background: rgba(255,255,255,0.1); padding: 5px 12px; border-radius: 20px; font-weight: bold; font-size: 0.9rem;">
        Pote: ${higherOrLowerState.pot}
      </span>
    </div>
    
    <p style="text-align: center; color: var(--text-secondary); font-size: 1.2rem;">É a vez de:</p>
    <h2 style="text-align: center; color: var(--primary-color); font-size: 2.2rem; margin-top: 5px; margin-bottom: 10px;">${currentPlayer}</h2>
    
    <div style="min-height: 60px; display: flex; align-items: center; justify-content: center; margin-bottom: 15px;">
      <p style="text-align: center; margin: 0; padding: 10px; border-radius: 10px; background: rgba(0,0,0,0.3); color: ${higherOrLowerState.message.includes('❌') ? '#ff3b30' : (higherOrLowerState.message.includes('✅') ? '#30d158' : 'white')};">
         ${higherOrLowerState.message}
      </p>
    </div>
    
    ${cardHTML}
    
    <div style="display: flex; gap: 15px; margin-bottom: 20px;">
      <button class="btn" style="flex: 1; background: linear-gradient(45deg, #30d158, #00e5ff); color: black;" onclick="guessHigherOrLower('higher')">⬆️ Maior</button>
      <button class="btn" style="flex: 1; background: linear-gradient(45deg, #ff3b30, #ff8a80); color: white;" onclick="guessHigherOrLower('lower')">⬇️ Menor</button>
    </div>
    
    <p style="text-align: center; color: var(--text-secondary); font-size: 0.8rem; margin-bottom: 20px;">(O Ás é a carta mais alta)</p>
    
    <button class="btn" style="width: 100%; background: transparent; box-shadow: none; padding: 10px;" onclick="navigate('home')">Voltar ao Riot</button>
  `;
  
  return container;
}

// Russian Roulette Logic
function startRussianRoulette() {
  russianRouletteState.currentPlayerIndex = 0;
  russianRouletteState.currentProbability = Math.floor(Math.random() * 100) + 1;
  russianRouletteState.isDead = false;
  russianRouletteState.message = 'Testa a sorte... Carrega no botão para disparar!';
}

function shootRussianRoulette() {
  if (state.players.length === 0) {
    alert("Adiciona pelo menos um jogador!");
    return;
  }
  
  const roll = Math.floor(Math.random() * 100) + 1;
  const died = roll <= russianRouletteState.currentProbability;
  
  russianRouletteState.isDead = died;
  const player = state.players[russianRouletteState.currentPlayerIndex];
  
  if (died) {
    russianRouletteState.message = `💥 BANG! O ${player} morreu! Bebe tudo!`;
  } else {
    russianRouletteState.message = `💨 Click... O ${player} sobreviveu!`;
  }
  
  render();
}

function nextRussianRoulettePlayer() {
  russianRouletteState.currentPlayerIndex = (russianRouletteState.currentPlayerIndex + 1) % state.players.length;
  russianRouletteState.currentProbability = Math.floor(Math.random() * 100) + 1;
  russianRouletteState.isDead = false;
  russianRouletteState.message = 'Testa a sorte... Carrega no botão para disparar!';
  render();
}

function renderRussianRoulette() {
  const container = document.createElement('div');
  container.className = 'view-container';
  
  if (state.players.length === 0) {
    container.innerHTML = `
      <h1>Roleta Russa 🔫</h1>
      <p style="text-align: center; margin-bottom: 20px;">Precisas de jogadores.</p>
      <button class="btn" style="width: 100%; margin-bottom: 10px;" onclick="navigate('players')">Adicionar Jogadores</button>
      <button class="btn" style="width: 100%; background: transparent;" onclick="navigate('home')">Voltar</button>
    `;
    return container;
  }
  
  const currentPlayer = state.players[russianRouletteState.currentPlayerIndex];
  
  if (russianRouletteState.message.includes('💥') || russianRouletteState.message.includes('💨')) {
    container.innerHTML = `
      <h1 style="margin-bottom: 20px;">Roleta Russa 🔫</h1>
      <div class="glass-panel" style="text-align: center; border: 2px solid ${russianRouletteState.isDead ? '#ff3b30' : '#30d158'}; background: ${russianRouletteState.isDead ? 'rgba(255, 59, 48, 0.2)' : 'rgba(48, 209, 88, 0.2)'}; margin-bottom: 30px; padding: 40px 20px;">
        <span style="font-size: 5rem; display: block; margin-bottom: 20px;">${russianRouletteState.isDead ? '☠️' : '😌'}</span>
        <h2 style="color: ${russianRouletteState.isDead ? '#ff3b30' : '#30d158'}; font-size: 1.8rem; margin: 0;">${russianRouletteState.message}</h2>
      </div>
      <button class="btn" style="width: 100%; margin-bottom: 15px; background: linear-gradient(45deg, ${russianRouletteState.isDead ? '#ff3b30, #ff8a80' : '#30d158, #00e5ff'});" onclick="nextRussianRoulettePlayer()">Próximo Jogador</button>
      <button class="btn" style="width: 100%; background: transparent;" onclick="navigate('home')">Voltar</button>
    `;
    return container;
  }
  
  // Danger stage
  container.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
      <h1 style="margin: 0; font-size: 1.5rem;">Roleta Russa 🔫</h1>
    </div>
    
    <p style="text-align: center; color: var(--text-secondary); font-size: 1.2rem; margin-top: 20px;">É a vez de:</p>
    <h2 style="text-align: center; color: white; font-size: 2.5rem; margin-top: 5px; margin-bottom: 30px;">${currentPlayer}</h2>
    
    <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; margin-bottom: 40px; margin-top: 20px;">
      <p style="text-transform: uppercase; letter-spacing: 3px; color: #ff3b30; font-size: 1rem; margin-bottom: 10px; font-weight: bold;">Risco de Morte</p>
      <div style="font-size: clamp(4rem, 20vw, 6rem); font-weight: 800; color: #ff3b30; text-shadow: 0 0 30px rgba(255, 59, 48, 0.8); line-height: 1; animation: pulse 0.7s infinite alternate;">
        ${russianRouletteState.currentProbability}%
      </div>
    </div>
    
    <button class="btn" style="width: 100%; height: 80px; background: linear-gradient(45deg, #ff3b30, #ff8a80); box-shadow: 0 4px 20px rgba(255, 59, 48, 0.6); font-size: 1.8rem; font-weight: 800; border-radius: 15px; text-transform: uppercase; letter-spacing: 2px;" onclick="shootRussianRoulette()">DISPARAR! 💥</button>
    
    <button class="btn" style="width: 100%; background: transparent; box-shadow: none; padding: 10px; margin-top: 20px;" onclick="navigate('home')">Voltar ao Riot</button>
  `;
  
  return container;
}

// Initialization
async function init() {
  state.prompts = window.promptsData;
  render();
  
  // Register Service Worker for PWA
  if ('serviceWorker' in navigator) {
    try {
      await navigator.serviceWorker.register('./sw.js');
    } catch (e) {
      console.log('SW registration failed');
    }
  }
}

init();
