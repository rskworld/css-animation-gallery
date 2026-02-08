/**
 * Copy to clipboard - for Bootstrap-style "Copy code" on rskworld.in
 * Author: Molla Samser | Website: https://rskworld.in | Year: 2026
 */
(function () {
  'use strict';

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      return Promise.resolve();
    } finally {
      document.body.removeChild(ta);
    }
  }

  function initCopyButtons() {
    document.querySelectorAll('.btn-copy[data-copy-target]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = this.getAttribute('data-copy-target');
        var el = document.getElementById(id);
        if (!el) return;
        var text = el.textContent;
        copyToClipboard(text).then(function () {
          var label = btn.textContent;
          btn.textContent = 'Copied!';
          btn.classList.add('copied');
          setTimeout(function () {
            btn.textContent = label;
            btn.classList.remove('copied');
          }, 2000);
        });
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCopyButtons);
  } else {
    initCopyButtons();
  }
})();
