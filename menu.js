const header = document.querySelector('header');
const button = header.querySelector('.menu-button');
button.addEventListener('click', () => {
  const open = header.classList.toggle('menu-open');
  button.setAttribute('aria-expanded', String(open));
  button.textContent = open ? 'Close' : 'Menu';
});
