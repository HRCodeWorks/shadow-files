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
});

//LOGIN
document.getElementById('continue').addEventListener('click', function() {
    const name   = document.getElementById('name').value.trim();
    const passwd = document.getElementById('passwd').value.trim();
    const error  = document.getElementById('error');

    error.textContent = '';
    if (name === '') {
        error.textContent = "⚠ Please enter your name, Detective !";
        return;
    }
    if (passwd === '') {
        error.textContent = "⚠ Please enter your Access code, Detective !";
        return;
    }

    fetch('api/login.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, password: passwd })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            localStorage.setItem('detectiveName', name);
            localStorage.setItem('investigatorId', data.investigator_id);
            window.location.href = 'page3.html';
        } else {
            error.textContent = "⚠ " + data.message;
        }
    })
    .catch(function() {
        error.textContent = "⚠ Server error, try again.";
    });
});

function goBack() { window.location.href = "page1.html"; }
function goInscription() { window.location.href = "Inscription.html"; }