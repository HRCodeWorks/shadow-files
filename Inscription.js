// ---- RAIN ANIMATION ----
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

// ---- SIGNUP ----
document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const nom   = document.getElementById('name').value.trim();
    const mdp   = document.getElementById('mdp').value.trim();
    const mdpc  = document.getElementById('mdpc').value.trim();
    const error = document.getElementById('error');

    error.textContent = '';

    if (nom === '') {
        error.textContent = "⚠ Please enter your name, Detective !";
        return;
    }
    if (mdp === '') {
        error.textContent = "⚠ Please enter your Access code, Detective !";
        return;
    }
    if (mdp.length < 4) {
        error.textContent = "⚠ Access code must be at least 8 characters !";
        return;
    }
    if (mdp !== mdpc) {
        error.textContent = "⚠ Please verify your password, Detective !";
        return;
    }

    fetch('api/signup.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nom, password: mdp })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            localStorage.setItem('detectiveName', nom);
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

// ---- BACK BUTTON ----
document.getElementById('goBack').addEventListener('click', function() {
    window.location.href = 'page1.html';
});