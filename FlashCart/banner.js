
  const track = document.getElementById('banner-track');
  const dotsEl = document.getElementById('dots');
  const total = track.children.length;
  let current = 0;
  let timer;

  // Create one dot per slide
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('span');
    dot.addEventListener('click', () => {
      goTo(i);
      restart();
    });
    dotsEl.appendChild(dot);
  }

  // Slide to a given index, wrapping around at the ends
  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = 'translateX(-' + current * 100 + '%)';

    [...dotsEl.children].forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  }

  // Auto-slide every 3 seconds
  function restart() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 3000);
  }

  document.getElementById('next').addEventListener('click', () => {
    goTo(current + 1);
    restart();
  });

  document.getElementById('prev').addEventListener('click', () => {
    goTo(current - 1);
    restart();
  });

  goTo(0);
  restart();
