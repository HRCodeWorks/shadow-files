const SERVER = 'api';

const CASES_META = [
    { id: 1, num: 'FILE #001', title: 'The Ember Lounge Arson'      },
    { id: 2, num: 'FILE #002', title: 'The Vanished Wife'            },
    { id: 3, num: 'FILE #003', title: 'The Jewelry Store Heist'      },
    { id: 4, num: 'FILE #004', title: 'Wrongly Accused'              },
    { id: 5, num: 'FILE #005', title: 'The Abandoned Asylum Files'   },
    { id: 6, num: 'FILE #006', title: 'The Car Wash Auto Theft'      },
];

// Rain
function initRain() {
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
}

// Animate a number counting up
function countUp(el, target, duration = 1000) {
    const start = Date.now();
    const tick = () => {
        const elapsed = Date.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        el.textContent = Math.round(progress * target);
        if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}

async function loadStats() {
    initRain();

    try {
        const res  = await fetch(`${SERVER}/globalStats.php`);
        const data = await res.json();

        if (!data.success) throw new Error(data.message);

        setTimeout(() => {
            countUp(document.getElementById('statInvestigators'), data.total_investigators, 800);
            countUp(document.getElementById('statCases'),         data.total_cases,         600);
            countUp(document.getElementById('statSolved'),        data.total_solved,         1000);
        }, 400);

        const casesData = data.cases || [];
        const maxSolved = Math.max(...casesData.map(c => parseInt(c.solved_count) || 0), 1);
        const list = document.getElementById('caseList');

        const rows = CASES_META.map(meta => {
            const dbRow = casesData.find(c => parseInt(c.id) === meta.id);
            const count = dbRow ? parseInt(dbRow.solved_count) || 0 : 0;
            return { ...meta, count };
        });

        rows.sort((a, b) => b.count - a.count);

        list.innerHTML = rows.map(r => `
            <div class="case-row">
                <div class="case-num">${r.num}</div>
                <div class="case-name">${r.title}</div>
                <div class="case-bar-wrap">
                    <div class="case-bar-bg">
                        <div class="case-bar-fill" data-pct="${Math.round((r.count / maxSolved) * 100)}"></div>
                    </div>
                </div>
                <div>
                    <div class="case-solve-count">${r.count}</div>
                    <span class="case-solve-label">solves</span>
                </div>
            </div>
        `).join('');

        // Animate bars
        setTimeout(() => {
            document.querySelectorAll('.case-bar-fill').forEach(el => {
                el.style.width = el.dataset.pct + '%';
            });
        }, 500);

    } catch (err) {
        document.getElementById('caseList').innerHTML = `
            <div class="loading-txt">Could not reach the server — make sure it is running.</div>`;
        console.error('Stats error:', err);
    }
}

window.addEventListener('load', loadStats);