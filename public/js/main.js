document.addEventListener('DOMContentLoaded', () => {

  // ===== FORMAT DATES =====
  document.querySelectorAll('.format-date').forEach(el => {
    const d = new Date(el.textContent);
    if (!isNaN(d)) el.textContent = d.toLocaleDateString('fr-FR');
  });

  // ===== CONFIRM DELETE =====
  document.querySelectorAll('form[action*="supprimer"]').forEach(form => {
    form.addEventListener('submit', e => {
      const name = form.dataset.name || 'cet élément';
      if (!confirm(`Êtes-vous sûr de vouloir supprimer ${name} ?`)) {
        e.preventDefault();
      }
    });
  });

  // ===== AUTO DISMISS ALERTS =====
  document.querySelectorAll('.alert').forEach(alert => {
    setTimeout(() => {
      alert.style.transition = 'opacity 0.5s';
      alert.style.opacity = '0';
      setTimeout(() => alert.remove(), 500);
    }, 4000);
  });

  // ===== ACTIVE NAV LINK =====
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href !== '/' && currentPath.startsWith(href)) {
      link.style.background = 'rgba(255,255,255,0.25)';
      link.style.color = '#fff';
    } else if (href === '/' && currentPath === '/') {
      link.style.background = 'rgba(255,255,255,0.25)';
      link.style.color = '#fff';
    }
  });

});