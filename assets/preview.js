/* Standalone interactions only: no analytics, credentials, storage, or lead delivery. */
(() => {
  const showMessage = text => {
    let status = document.querySelector('.portfolio-preview-message');
    if (!status) { status = document.createElement('div'); status.className = 'portfolio-preview-message'; status.setAttribute('role', 'status'); document.body.append(status); }
    status.textContent = text;
    clearTimeout(window.portfolioMessageTimer);
    window.portfolioMessageTimer = setTimeout(() => status.remove(), 6000);
  };
  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (href.startsWith('#') && href.length > 1 && !document.getElementById(decodeURIComponent(href.slice(1)))) {
      event.preventDefault(); showMessage('Portfolio example: this CMS destination is disconnected in the standalone preview.'); return;
    }
    if (/^https?:\/\/[^/]*\.example(?:\/|$)/.test(href) || /^(tel:|mailto:)/.test(href) || link.hasAttribute('data-toggle')) {
      event.preventDefault(); showMessage('Portfolio example: this dealership action is intentionally disconnected. No request was sent.');
    }
  });
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', event => { event.preventDefault(); showMessage('Portfolio form preview only. No personal details were sent or saved.'); });
    form.querySelectorAll('input[autocomplete]').forEach(input => input.autocomplete = 'off');
    const submit = form.querySelector('[type="submit"]');
    if (submit) { submit.textContent = 'Preview only — delivery disconnected'; submit.disabled = true; }
  });
  document.querySelectorAll('[role="tab"]').forEach(tab => tab.addEventListener('click', () => {
    const parent = tab.closest('[role="tablist"]');
    if (!parent) return;
    parent.querySelectorAll('[role="tab"]').forEach(other => {
      const selected = other === tab;
      other.setAttribute('aria-selected', String(selected));
      const panel = document.getElementById(other.getAttribute('aria-controls'));
      if (panel) panel.hidden = !selected;
    });
  }));
  document.querySelectorAll('[data-research-trim]').forEach(button => button.addEventListener('click', () => {
    const select = document.querySelector('#inquiry-trim');
    if (select) { select.value = button.dataset.researchTrim; document.getElementById('request')?.scrollIntoView({behavior:'smooth'}); }
  }));
  document.querySelector('.nav-toggle')?.addEventListener('click', event => {
    const button = event.currentTarget;
    const expanded = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(expanded));
    document.getElementById(button.getAttribute('aria-controls'))?.classList.toggle('is-open', expanded);
  });
})();
