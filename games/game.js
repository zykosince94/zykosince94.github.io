// Starts the Flash game named on the page in Ruffle, the Flash player in ruffle/.
(() => {
  const container = document.getElementById('player');
  const { game, frameRate } = container.dataset;

  window.RufflePlayer = window.RufflePlayer || {};
  window.RufflePlayer.config = {
    quality: 'high',
    frameRate: Number(frameRate),
    allowFullscreen: true,
    autoplay: 'on',
  };

  const player = window.RufflePlayer.newest().createPlayer();
  container.replaceChildren(player);
  player.ruffle().load(game);

  // The page is longer than the screen on small windows. Keys meant for the game must not scroll it.
  const scrollKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'PageUp', 'PageDown'];
  player.addEventListener('keydown', (event) => {
    if (scrollKeys.includes(event.key)) event.preventDefault();
  });

  // Some phones can't show a game full screen. The button stays hidden there.
  const button = document.getElementById('fullscreen');
  button.hidden = !document.fullscreenEnabled;
  button.addEventListener('click', () => {
    player.ruffle().requestFullscreen();
    player.focus();
  });
})();
