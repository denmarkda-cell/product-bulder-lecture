function toggleTheme() {
  const html = document.documentElement;
  const btn = document.getElementById('themeBtn');
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  btn.textContent = isDark ? '🌙 다크 모드' : '☀️ 라이트 모드';
}

function pickNumbers() {
  const numbers = [];
  while (numbers.length < 6) {
    const n = Math.floor(Math.random() * 45) + 1;
    if (!numbers.includes(n)) numbers.push(n);
  }
  return numbers.sort((a, b) => a - b);
}

function ballColor(n) {
  if (n <= 10) return 'yellow';
  if (n <= 20) return 'blue';
  if (n <= 30) return 'red';
  if (n <= 40) return 'gray';
  return 'green';
}

function generateLotto() {
  const count = parseInt(document.getElementById('count').value);
  const results = document.getElementById('results');
  results.innerHTML = '';

  for (let i = 0; i < count; i++) {
    const numbers = pickNumbers();
    const row = document.createElement('div');
    row.className = 'row';

    const label = document.createElement('span');
    label.className = 'game-label';
    label.textContent = `${i + 1}게임`;
    row.appendChild(label);

    numbers.forEach(n => {
      const ball = document.createElement('span');
      ball.className = `ball ${ballColor(n)}`;
      ball.textContent = n;
      row.appendChild(ball);
    });

    results.appendChild(row);
  }
}
