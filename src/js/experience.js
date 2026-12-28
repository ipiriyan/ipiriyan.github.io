// Turns the companies in the Experience section into a list you can click through.
// You should not need to edit this: it reads the company names from index.html.
{
  const box = document.querySelector('.jobs');
  const jobs = [...box.querySelectorAll('.job')];
  let current = 0;

  // 1. Build the list: one button (tab) per company
  const list = document.createElement('div');
  list.className = 'job-tabs';
  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-label', 'Companies');

  const tabs = jobs.map((job, i) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'job-tab';
    tab.id = `job-tab-${i}`;
    tab.textContent = job.querySelector('h3').textContent;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', `job-${i}`);
    tab.addEventListener('click', () => show(i));

    job.id = `job-${i}`;
    job.tabIndex = 0;
    job.setAttribute('role', 'tabpanel');
    job.setAttribute('aria-labelledby', tab.id);
    return tab;
  });

  // 2. Show one company. Going past the last one wraps round to the first, and back.
  function show(i) {
    current = (i + jobs.length) % jobs.length;
    jobs.forEach((job, n) => { job.hidden = n !== current; });
    tabs.forEach((tab, n) => {
      tab.setAttribute('aria-selected', n === current);
      tab.tabIndex = n === current ? 0 : -1;
    });
  }

  // 3. Keyboard: the arrow keys cycle through the list
  list.addEventListener('keydown', (event) => {
    const step = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    show(current + step);
    tabs[current].focus({ preventScroll: true });
  });

  list.append(...tabs);
  box.prepend(list);
  box.classList.add('is-ready');
  show(0);
}
