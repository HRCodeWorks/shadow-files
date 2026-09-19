window.addEventListener('load', function() {
      const rain = document.getElementById('rain');
      if (!rain) return;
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