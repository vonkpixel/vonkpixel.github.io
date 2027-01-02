// Address of the Steam page, like https://store.steampowered.com/app/123456/. Everything about Steam stays hidden while this is empty.
const STEAM_URL = '';

if (STEAM_URL) {
  document.querySelectorAll('a[data-steam]').forEach(a => { a.href = STEAM_URL; });
  document.querySelectorAll('[data-steam]').forEach(e => { e.hidden = false; });
}
