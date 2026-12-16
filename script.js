(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const yearEl = document.getElementById('year');
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyText = document.getElementById('copyEmailText');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Restore saved theme or system preference
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-theme', 'dark');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
    });
  }

  // Trigger A4 CV print dialog
  document.querySelectorAll('.print-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.print();
    });
  });

  // Copy email helper
  if (copyBtn && copyText) {
    const email = copyBtn.getAttribute('data-email') || 'siambillahf@gmail.com';
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        copyText.textContent = 'Copied!';
        setTimeout(() => {
          copyText.textContent = email;
        }, 1800);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
})();
