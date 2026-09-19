window.addEventListener('load', function() {

  // Rain
  const rain = document.getElementById('rain');
  for (let i = 0; i < 40; i++) {
    const l = document.createElement('div');
    l.className = 'rain-line';
    l.style.left = Math.random() * 100 + '%';
    l.style.height = (60 + Math.random() * 120) + 'px';
    l.style.animationDuration = (1.5 + Math.random() * 3) + 's';
    l.style.animationDelay = (Math.random() * 4) + 's';
    rain.appendChild(l);
  }

  // Fetch leaderboard 
 fetch('api/leaderboard.php')
  .then(res => res.json())
  .then(response => {
    buildPodium(response.data); 
    buildBoard(response.data);
    })
    .catch(err => {
      console.error('Error fetching leaderboard:', err);
      document.getElementById('podium').innerHTML = '<div class="loading">FAILED TO LOAD FILES</div>';
    });
});

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

function buildPodium(data) {
  const podium = document.getElementById('podium');
  podium.innerHTML = '';

  // Order: 2nd, 1st, 3rd for podium visual
  const order = [1, 0, 2];
  const ranks = ['rank-2', 'rank-1', 'rank-3'];
  const medals = ['2', '1', '3'];

  order.forEach((dataIndex, i) => {
    const investigator = data[dataIndex];
    if (!investigator) return;

    const card = document.createElement('div');
    card.className = `podium-card ${ranks[i]}`;
    card.innerHTML = `
      <div class="podium-avatar">${getInitials(investigator.name)}</div>
      <div class="podium-name">${investigator.name.toUpperCase()}</div>
      <div class="podium-score">${investigator.cases_solved} cases solved</div>
      <div class="podium-block">
        <div class="podium-rank">${medals[i]}</div>
      </div>
    `;
    podium.appendChild(card);
  });
}

function buildBoard(data) {
  const board = document.getElementById('board');
  const topClasses = ['top1', 'top2', 'top3'];

  let html = `
    <div class="board-header">
      <span>Rank</span>
      <span>Detective</span>
      <span style="text-align:right">Cases Solved</span>
    </div>
  `;

  data.forEach((inv, i) => {
    html += `
      <div class="board-row ${topClasses[i] || ''}">
        <div class="board-rank">#${i + 1}</div>
        <div class="board-name">${inv.name}</div>
        <div class="board-score">${inv.cases_solved}</div>
      </div>
    `;
  });

  board.innerHTML = html;
}