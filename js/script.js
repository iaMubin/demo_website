/* ============================================
   WRENNON — Shared JS
   ============================================ */

// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('open');
    });
  }

  // Terminal typing animation (only runs if a terminal exists on the page)
  const body = document.getElementById('terminalBody');
  if (body) runTerminal(body);

  // Contact form handling (static — no backend yet)
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.style.display = 'none';
      const success = document.getElementById('formSuccess');
      if (success) success.classList.add('show');
    });
  }
});

const terminalLines = [
  { text: '$ wrennon init --company "Acme Logistics"', cls: 't-line', delay: 0 },
  { text: '→ analyzing process docs...', cls: 't-accent', delay: 900 },
  { text: '→ mapping 4 workflows: dispatch, intake, support, billing', cls: 't-line', delay: 1800 },
  { text: '→ training agent on company tone + escalation rules', cls: 't-accent', delay: 2700 },
  { text: '✓ agent ready — connected to Zendesk, internal API', cls: 't-ok', delay: 3700 },
];

function typeLine(line, container) {
  return new Promise((resolve) => {
    const div = document.createElement('div');
    div.className = line.cls;
    container.appendChild(div);
    let i = 0;
    const interval = setInterval(() => {
      div.textContent = line.text.slice(0, i + 1);
      i++;
      if (i === line.text.length) {
        clearInterval(interval);
        resolve();
      }
    }, 18);
  });
}

async function runTerminal(container) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    terminalLines.forEach((l) => {
      const div = document.createElement('div');
      div.className = l.cls;
      div.textContent = l.text;
      container.appendChild(div);
    });
    return;
  }
  container.innerHTML = '';
  for (const line of terminalLines) {
    await new Promise((r) => setTimeout(r, line.delay === 0 ? 0 : 150));
    await typeLine(line, container);
  }
  const cursorLine = document.createElement('div');
  cursorLine.innerHTML = '<span class="t-line">$ </span><span class="cursor"></span>';
  container.appendChild(cursorLine);
}
