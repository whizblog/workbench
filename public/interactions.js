import { requestExample } from './logic.js';
const links = [...document.querySelectorAll('[data-endpoint-link]')],
  docs = [...document.querySelectorAll('[data-endpoint-panel]')],
  panels = [...document.querySelectorAll('[data-code-panel]')];
if (links.length) {
  function select(id) {
    for (const doc of docs) doc.hidden = doc.dataset.endpointPanel !== id;
    for (const p of panels) p.hidden = p.dataset.codePanel !== id;
    for (const link of links) {
      if (link.dataset.endpointLink === id)
        link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }
  links.forEach((link) =>
    link.addEventListener('click', (e) => {
      e.preventDefault();
      select(link.dataset.endpointLink);
    }),
  );
  for (const panel of panels) {
    for (const button of panel.querySelectorAll('[data-language]'))
      button.addEventListener('click', () => {
        for (const other of panel.querySelectorAll('[data-language]'))
          other.setAttribute('aria-pressed', String(other === button));
        panel.querySelector('[data-request-code]').textContent = requestExample(
          { method: panel.dataset.method, path: panel.dataset.path },
          button.dataset.language,
        );
        panel.querySelector('.copy-status').textContent = '';
      });
    panel.querySelector('[data-copy]').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(
          panel.querySelector('[data-request-code]').textContent,
        );
        panel.querySelector('.copy-status').textContent = 'Copied example.';
      } catch {
        panel.querySelector('.copy-status').textContent =
          'Clipboard unavailable. Select the code to copy it.';
      }
    });
  }
  select(links[0].dataset.endpointLink);
}
