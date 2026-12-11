// ==UserScript==
// @name         Ubersmith Shift-Click Select
// @namespace    ubersmith-shift-select
// @version      1.2.0
// @description  Restores shift-click range selection of tickets in any Ubersmith ticket list.
// @author       Qui Le
// @homepageURL  https://github.com/LEQUI000/user-scripts
// @updateURL    https://raw.githubusercontent.com/LEQUI000/user-scripts/main/ubersmith-selector.user.js
// @downloadURL  https://raw.githubusercontent.com/LEQUI000/user-scripts/main/ubersmith-selector.user.js
// @match        *://*/*admin/supportmgr/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==
// Ubersmith Shift-Click Select
// Click one ticket checkbox, then Shift+click another: every ticket between
// them is set to match the second click (checked or unchecked).
(() => {
  const SELECTOR = 'input[type="checkbox"][name^="selected_ticket["]';
  let lastClicked = null;

  const visibleBoxes = () =>
    [...document.querySelectorAll(SELECTOR)].filter(
      (cb) => !cb.disabled && cb.offsetParent !== null
    );

  // Stop the browser from highlighting text while shift-clicking.
  document.addEventListener(
    'mousedown',
    (e) => {
      if (e.shiftKey && e.target.matches && e.target.matches(SELECTOR)) {
        e.preventDefault();
      }
    },
    true
  );

  document.addEventListener(
    'click',
    (e) => {
      const cb = e.target;
      if (!(cb instanceof HTMLInputElement) || !cb.matches(SELECTOR)) return;

      if (e.shiftKey && lastClicked && lastClicked !== cb && document.contains(lastClicked)) {
        const boxes = visibleBoxes();
        const a = boxes.indexOf(lastClicked);
        const b = boxes.indexOf(cb);
        if (a !== -1 && b !== -1) {
          const [start, end] = a < b ? [a, b] : [b, a];
          const state = cb.checked; // state after this click
          for (let i = start; i <= end; i++) {
            const box = boxes[i];
            if (box !== cb && box.checked !== state) {
              box.checked = state;
              // Let Ubersmith's own handlers (counters, bulk-action bar) react.
              box.dispatchEvent(new Event('input', { bubbles: true }));
              box.dispatchEvent(new Event('change', { bubbles: true }));
            }
          }
        }
        const sel = window.getSelection && window.getSelection();
        if (sel) sel.removeAllRanges();
      }
      lastClicked = cb;
    },
    true
  );
})();
