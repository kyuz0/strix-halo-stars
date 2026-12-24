// Keep listening in the current tab while the chosen app opens separately.
const platforms = document.querySelector('#subscribe .platform-links');
function trackSubscriptionLink(event) {
  const link = event.target.closest('a');
  if (!link || event.defaultPrevented || event.button > 1) return;
  const platform = link.textContent.trim();
  const goal = platform === 'RSS feed' ? 'RSS feed click' : 'Podcast app click';
  window.plausible?.(goal, { props: { platform } });
}
platforms.addEventListener('click', trackSubscriptionLink);
platforms.addEventListener('auxclick', trackSubscriptionLink);
