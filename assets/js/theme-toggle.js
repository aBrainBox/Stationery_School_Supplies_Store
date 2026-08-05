/* ==========================================================================
   Stationery Store - Theme & RTL Toggle Module
   Persistent via localStorage for theme (light/dark) and layout (LTR/RTL)
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'papercraft_theme';
  const DIR_STORAGE_KEY = 'papercraft_dir';

  // Get current stored theme or default to system/light
  function getPreferredTheme() {
    const storedTheme = localStorage.getItem(STORAGE_KEY);
    if (storedTheme) {
      return storedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  // Get current stored direction or default to ltr
  function getPreferredDir() {
    return localStorage.getItem(DIR_STORAGE_KEY) || 'ltr';
  }

  // Apply theme to HTML tag and update toggle buttons
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
    updateToggleIcons(theme);
  }

  // Apply direction (rtl/ltr) to HTML tag and update RTL buttons
  function setDir(dir) {
    document.documentElement.setAttribute('dir', dir);
    localStorage.setItem(DIR_STORAGE_KEY, dir);
    updateRtlBtns(dir);
  }

  // Update icons on any element with .theme-toggle-btn
  function updateToggleIcons(theme) {
    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
    toggleBtns.forEach((btn) => {
      const icon = btn.querySelector('i');
      if (icon) {
        if (theme === 'dark') {
          icon.className = 'fas fa-sun';
          btn.setAttribute('title', 'Switch to Light Mode');
          btn.setAttribute('aria-label', 'Switch to Light Mode');
        } else {
          icon.className = 'fas fa-moon';
          btn.setAttribute('title', 'Switch to Dark Mode');
          btn.setAttribute('aria-label', 'Switch to Dark Mode');
        }
      }
    });
  }

  // Update text and style on any element with .rtl-toggle-btn
  function updateRtlBtns(dir) {
    const rtlBtns = document.querySelectorAll('.rtl-toggle-btn');
    rtlBtns.forEach((btn) => {
      if (dir === 'rtl') {
        btn.textContent = 'LTR';
        btn.setAttribute('title', 'Switch to Left-to-Right (LTR)');
        btn.setAttribute('aria-label', 'Switch to Left-to-Right (LTR)');
        btn.style.backgroundColor = 'var(--primary)';
        btn.style.color = '#FFFFFF';
      } else {
        btn.textContent = 'RTL';
        btn.setAttribute('title', 'Switch to Right-to-Left (RTL)');
        btn.setAttribute('aria-label', 'Switch to Right-to-Left (RTL)');
        btn.style.backgroundColor = '';
        btn.style.color = '';
      }
    });
  }

  // Initial set before page render to avoid flash
  const initialTheme = getPreferredTheme();
  const initialDir = getPreferredDir();
  document.documentElement.setAttribute('data-theme', initialTheme);
  document.documentElement.setAttribute('dir', initialDir);

  // Attach event listener once DOM loaded
  document.addEventListener('DOMContentLoaded', () => {
    updateToggleIcons(initialTheme);
    updateRtlBtns(initialDir);

    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
    toggleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
      });
    });

    const rtlBtns = document.querySelectorAll('.rtl-toggle-btn');
    rtlBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const currentDir = document.documentElement.getAttribute('dir');
        const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
        setDir(newDir);
      });
    });
  });

  // Listen to OS theme changes if user hasn't explicitly overridden
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });
})();
