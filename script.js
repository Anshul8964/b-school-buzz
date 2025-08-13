function flipCard(card, forceState) {
  if (forceState === 'flip') { card.classList.add('flipped'); return; }
  if (forceState === 'unflip') { card.classList.remove('flipped'); return; }
  card.classList.toggle('flipped');
}

document.querySelectorAll('.flip-card').forEach(card => {
  card.addEventListener('click', e => {
    if (e.target.closest('.person-name')) return;
    flipCard(card);
  });
  card.addEventListener('keypress', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flipCard(card);
    }
  });

  let startX = 0, startY = 0, moved = false;
  card.addEventListener('touchstart', e => {
    const t = e.changedTouches[0];
    startX = t.clientX; startY = t.clientY; moved = false;
  }, { passive: true });
  card.addEventListener('touchmove', () => { moved = true; }, { passive: true });
  card.addEventListener('touchend', e => {
    const t = e.changedTouches[0];
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;
    if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0) { flipCard(card, 'flip'); }
      else { flipCard(card, 'unflip'); }
    } else if (!moved) {
      flipCard(card);
    }
  }, { passive: true });
});
