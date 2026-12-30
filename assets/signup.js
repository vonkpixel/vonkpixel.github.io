// Address of the sign-up service. The forms stay hidden while this is empty.
const SIGNUP_URL = '';

const signupSend = async (path, data) => {
  const r = await fetch(SIGNUP_URL + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) });
  return r.ok ? null : (await r.json().catch(() => ({}))).error || 'server';
};
const signupTrouble = {
  email: 'That email address does not look right. Please check it.',
  slow: 'That was a lot of tries. Please wait a minute and try again.',
  busy: 'We cannot send more emails right now. Please try again tomorrow.',
  link: 'This link no longer works. Please sign up again on our home page.',
  server: 'Something went wrong on our side. Please try again later.',
};
const signupRun = async (box, button, path, data, done) => {
  const status = box.querySelector('.status');
  button.disabled = true; status.className = 'status'; status.textContent = 'One moment...';
  let error;
  try { error = await signupSend(path, data); } catch { error = 'server'; }
  button.disabled = false;
  status.textContent = error ? signupTrouble[error] || signupTrouble.server : done;
  status.classList.add(error ? 'bad' : 'good');
  return error;
};

// Everything about the launch email stays hidden until the service runs.
if (SIGNUP_URL) document.querySelectorAll('[data-signup]').forEach(e => { e.hidden = false; });

const newsBox = document.querySelector('#news');
if (newsBox && SIGNUP_URL) {
  if (location.hash === '#news') newsBox.scrollIntoView();
  const form = newsBox.querySelector('form');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const error = await signupRun(newsBox, form.querySelector('button'), '/subscribe', Object.fromEntries(new FormData(form)),
      'Almost done! We sent you an email. Open the link in it to confirm. Nothing there? Check your spam folder.');
    form.email.setAttribute('aria-invalid', error === 'email');
    if (error === 'email') form.email.focus(); else if (!error) form.hidden = true;
  });
}

const confirmBox = document.querySelector('#confirm');
if (confirmBox) {
  const button = confirmBox.querySelector('button'), token = location.hash.slice(1);
  if (!token || !SIGNUP_URL) { button.hidden = true; const s = confirmBox.querySelector('.status'); s.textContent = signupTrouble.link; s.classList.add('bad'); }
  button.addEventListener('click', async () => {
    const error = await signupRun(confirmBox, button, '/confirm', { token }, 'You are on the list. Thank you! You will get one email from us when Fold & Forge comes out.');
    if (!error || error === 'link') button.hidden = true;
    if (!error) {
      confirmBox.querySelector('h1').textContent = 'Welcome to the forge';
      confirmBox.querySelector('p').hidden = true;
      history.replaceState(null, '', location.pathname);
    }
  });
}
