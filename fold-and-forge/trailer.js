// The YouTube player loads only after a click, so opening the page sends nothing to YouTube.
document.querySelectorAll('.film a').forEach(a => a.addEventListener('click', e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/U-Jcf-K6NW8?autoplay=1&playsinline=1&rel=0';
  f.title = 'Fold & Forge trailer';
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.allowFullscreen = true;
  a.replaceWith(f);
  f.focus();
}));
