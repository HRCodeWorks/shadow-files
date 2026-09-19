window.addEventListener('load', function() {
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
    const nom = localStorage.getItem('detectiveName');
    document.getElementById('nameafficher').textContent="THE FILES HAVE BEEN WAITING FOR YOU,"+nom;
  });
  const TOTAL_CASES = 6;

function getRank(n) {
    if (n === 0) return 'Rookie Detective';
    if (n <= 1) return 'Field Agent';
    if (n <= 3) return 'Senior Investigator';
    if (n <= 5) return 'Chief Detective';
    return 'Shadow Legend';
}

async function openStats() {
    document.getElementById('statsOverlay').classList.add('open');
    document.getElementById('statsContent').innerHTML = '<div class="loading-txt">Retrieving your file&hellip;</div>';

    const name = localStorage.getItem('detectiveName');

    if (!name) {
        document.getElementById('statsContent').innerHTML = '<div class="error-txt">No detective logged in.<br>Please sign in first.</div>';
        return;
    }

    try {
        const res  = await fetch(`api/getInvestigator.php?name=${encodeURIComponent(name)}`);
        const data = await res.json();
    console.log(data); // ← ouvre la console F12 pour inspecter

        if (!data.success) {
            document.getElementById('statsContent').innerHTML = `<div class="error-txt">${data.message}</div>`;
            return;
        }

        const solved = data.cases_solved ?? 0;
        const pct    = Math.round((solved / TOTAL_CASES) * 100);
        const rank   = getRank(solved);

        document.getElementById('statsContent').innerHTML = `
            <div class="popup-label">Detective Dossier</div>
            <div class="popup-name">${name}</div>
            <div class="divider"></div>
            <div class="stat-row">
                <span class="stat-key">Cases solved</span>
                <span class="stat-val">${solved} / ${TOTAL_CASES}</span>
            </div>
            <div class="progress-wrap">
                <div style="display:flex;justify-content:space-between;">
                    <span class="stat-key">Completion</span>
                    <span class="stat-key" id="pctLabel">0%</span>
                </div>
                <div class="progress-bar-bg">
                    <div class="progress-bar-fill" id="progressFill"></div>
                </div>
            </div>
            <div class="stat-row">
                <span class="stat-key">Rank</span>
                <div class="rank-badge">${rank}</div>
            </div>
        `;

        setTimeout(() => {
            document.getElementById('progressFill').style.width = pct + '%';
            document.getElementById('pctLabel').textContent = pct + '%';
        }, 80);

    } catch (e) {
        document.getElementById('statsContent').innerHTML = '<div class="error-txt">Could not reach the server.<br>Make sure it is running.</div>';
    }
}

window.addEventListener('load', function() {
    
    // Vérification login
    const investigator_id = localStorage.getItem('investigatorId');
    if (!investigator_id) {
        window.location.href = 'page2.html'; // ← redirige vers login
        return;
    }

    // ... reste de ton code (rain, fetch cases, etc.)
});

function logout() {
    localStorage.removeItem('investigatorId');
    localStorage.removeItem('detectiveName');
    window.location.href = 'page2.html';
}


function closeStats() {
    document.getElementById('statsOverlay').classList.remove('open');
}

// Fermer en cliquant dehors
document.getElementById('statsOverlay').addEventListener('click', function(e) {
    if (e.target === this) closeStats();
});