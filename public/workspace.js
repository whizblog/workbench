import { requestExample } from './logic.js?v=task2';
const forms = [...document.querySelectorAll('[data-builder]')],
  search = document.getElementById('endpoint-search');
function values(form) {
  return Object.fromEntries(
    [...form.querySelectorAll('[data-param]')].map((i) => [i.name, i.value]),
  );
}
function render(form) {
  const panel = document.querySelector(
    '[data-code-panel="' + form.dataset.builder + '"]',
  );
  if (!panel) return;
  const language =
    panel.querySelector('[data-language][aria-pressed="true"]')?.dataset
      .language || 'curl';
  panel.querySelector('[data-request-code]').textContent = requestExample(
    { method: form.dataset.method, path: form.dataset.path },
    language,
    values(form),
  );
}
for (const form of forms) {
  form.addEventListener('input', () => render(form));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = values(form),
      out = form.querySelector('[data-mock-status]'),
      panel = document.querySelector(
        '[data-code-panel="' + form.dataset.builder + '"]',
      );
    let response = JSON.parse(form.dataset.response);
    if (form.dataset.method === 'POST') {
      try {
        if (new URL(data.url).protocol !== 'https:') throw new Error();
      } catch {
        out.textContent = 'Use an absolute HTTPS destination.';
        return;
      }
      if (!data.title?.trim()) {
        out.textContent = 'A title is required.';
        return;
      }
      response = { ...response, ...data, id: 'bookmark_preview' };
    } else if (Array.isArray(response.items)) {
      if (data.collection)
        response.items = response.items.filter(
          (i) => i.collection === data.collection,
        );
      if (data.limit) {
        const limit = Number(data.limit);
        if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
          out.textContent = 'Limit must be a whole number from 1 to 100.';
          return;
        }
        response.items = response.items.slice(0, limit);
      }
      response.total = response.items.length;
    }
    panel.querySelector('.response-json code').textContent = JSON.stringify(
      response,
      null,
      2,
    );
    out.textContent = 'Local preview generated. No network request was sent.';
    render(form);
  });
  render(form);
}
for (const b of document.querySelectorAll('[data-language]'))
  b.addEventListener('click', () => {
    const id = b.closest('[data-code-panel]').dataset.codePanel;
    const form = forms.find((f) => f.dataset.builder === id);
    if (form) render(form);
  });
search.addEventListener('input', () => {
  for (const link of document.querySelectorAll('[data-endpoint-link]')) {
    const form = forms.find(
      (f) => f.dataset.builder === link.dataset.endpointLink,
    );
    link.hidden = !(link.textContent + ' ' + form.dataset.path)
      .toLowerCase()
      .includes(search.value.toLowerCase());
  }
});
