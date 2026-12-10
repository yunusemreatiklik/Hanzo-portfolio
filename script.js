const buttons = [...document.querySelectorAll('[data-filter]')];
const projects = [...document.querySelectorAll('[data-tags]')];
for (const button of buttons) button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
  for (const project of projects) project.hidden = filter !== 'all' && !project.dataset.tags.split(' ').includes(filter);
});
