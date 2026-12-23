const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));
document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
  document.querySelector('#service').value = link.dataset.service;
}));
document.querySelector('#request-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = `Hello River City Refunds, my name is ${data.get('name').trim()}. I would like to request a consultation about ${data.get('service')}. Preferred contact time: ${data.get('time')}.`;
  const separator = /iPad|iPhone|iPod/.test(navigator.userAgent) ? '&' : '?';
  document.querySelector('#status').textContent = 'Your messaging app should open with a draft. Please send it to complete your request. You can also call 319-835-6302.';
  window.location.href = `sms:+13198356302${separator}body=${encodeURIComponent(message)}`;
});
document.querySelector('#year').textContent = new Date().getFullYear();
