const rollButton = document.getElementById('rollButton');
const resultEl = document.getElementById('result');
const dice = [
  document.getElementById('die1'),
  document.getElementById('die2')
];

const pipLayouts = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8]
};

const createPips = (die) => {
  die.innerHTML = '';
  for (let i = 0; i < 9; i += 1) {
    const pip = document.createElement('span');
    pip.className = 'pip';
    pip.dataset.index = i;
    die.appendChild(pip);
  }
};

const updateDie = (die, value) => {
  die.classList.add('rolling');
  setTimeout(() => die.classList.remove('rolling'), 600);

  const pips = die.querySelectorAll('.pip');
  pips.forEach((pip) => {
    pip.style.opacity = pipLayouts[value].includes(Number(pip.dataset.index)) ? 1 : 0;
  });
};

const rollDice = () => {
  const values = dice.map(() => Math.floor(Math.random() * 6) + 1);
  values.forEach((value, idx) => updateDie(dice[idx], value));
  const total = values.reduce((sum, curr) => sum + curr, 0);
  resultEl.textContent = `Résultat : ${values[0]} + ${values[1]} = ${total}`;

  // Vérifier le pari après l'animation
  const betInput = document.getElementById('betInput');
  const betResult = document.getElementById('betResult');
  const bet = parseInt(betInput.value, 10);

  // Reset
  betResult.textContent = '';
  betResult.className = 'bet-result';

  if (!isNaN(bet) && bet >= 2 && bet <= 12) {
    setTimeout(() => {
      if (bet === total) {
        betResult.textContent = '🎉 C\'est gagné !!!';
        betResult.className = 'bet-result win';
      } else {
        betResult.textContent = '😢 C\'est perdu !';
        betResult.className = 'bet-result lose';
      }
    }, 650);
  }
};

// init
dice.forEach(createPips);
rollButton.addEventListener('click', () => {
  rollButton.disabled = true;
  rollDice();
  setTimeout(() => {
    rollButton.disabled = false;
  }, 650);
});
