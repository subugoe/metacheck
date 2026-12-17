/* Announces the Open Metadata Checker in a modal dialog.
   Shown until the visitor closes it or follows the link, then not again in that browser.
   The same link is in the static #successor-notice banner, which needs no JavaScript. */
(function () {
  var KEY = 'metacheck-successor-notice-seen';
  var URL = 'https://sub-analytics.pages.gwdg.de/open_metadata_check/';

  // Storage can be blocked; the dialog then shows on every page load.
  function seen() {
    try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; }
  }
  function markSeen() {
    try { localStorage.setItem(KEY, '1'); } catch (e) { /* ignore */ }
  }

  if (!window.HTMLDialogElement || seen()) return;

  var dialog = document.createElement('dialog');
  dialog.id = 'successor-dialog';
  dialog.setAttribute('closedby', 'any');
  dialog.setAttribute('aria-labelledby', 'successor-dialog-title');
  // data-toc-skip keeps the heading out of the page's table of contents
  dialog.innerHTML =
    '<h1 id="successor-dialog-title" data-toc-skip>The Open Metadata Checker is here</h1>' +
    '<p>It replaces the retired metacheck web app: check the Crossref metadata ' +
    'of open access articles directly in your browser.</p>' +
    '<p lang="de"><em>Der Open Metadata Checker ersetzt die eingestellte metacheck-Web-Anwendung ' +
    'und prüft Crossref-Metadaten von Open-Access-Artikeln direkt im Browser.</em></p>' +
    '<a class="btn btn-primary btn-lg" href="' + URL + '" autofocus>Go to the Open Metadata Checker</a>' +
    '<form method="dialog"><button class="btn btn-link">Stay on this page</button></form>';
  document.body.appendChild(dialog);

  dialog.addEventListener('close', markSeen);
  dialog.querySelector('a').addEventListener('click', markSeen);

  // Click outside to close, for browsers without closedby support (Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    var outside = function (e) {
      var r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    var pressedOutside = false;
    dialog.addEventListener('pointerdown', function (e) { pressedOutside = outside(e); });
    dialog.addEventListener('pointerup', function (e) {
      if (pressedOutside && outside(e)) dialog.close();
    });
  }

  dialog.showModal();
})();
