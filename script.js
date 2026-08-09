const modal = document.querySelector('#play-modal');

document.querySelectorAll('[data-open-modal]').forEach((button) => {
  button.addEventListener('click', () => modal.showModal());
});

document.querySelectorAll('[data-game]').forEach((button) => {
  button.addEventListener('click', () => {
    modal.querySelector('h2').textContent = `Play ${button.dataset.game}.`;
    modal.showModal();
  });
});

modal.querySelector('.close').addEventListener('click', () => modal.close());
modal.addEventListener('click', (event) => {
  if (event.target === modal) modal.close();
});

document.querySelector('[data-scroll-games]').addEventListener('click', () => {
  document.querySelector('#games').scrollIntoView({ behavior: 'smooth' });
});

document.querySelectorAll('[data-filter]').forEach((filterButton) => {
  filterButton.addEventListener('click', () => {
    document.querySelector('.filters .selected').classList.remove('selected');
    filterButton.classList.add('selected');
    document.querySelectorAll('.game-card').forEach((card) => {
      card.classList.toggle('hidden', filterButton.dataset.filter !== 'all' && card.dataset.category !== filterButton.dataset.filter);
    });
  });
});
