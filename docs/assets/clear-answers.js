/* "Clear my answers" on the application and referee forms.

   The block marked data-clear asks once more, then `forget` removes what the
   page saved on this device and the page reloads empty. Load this before the
   form's own script, which calls icsClearAnswers(form, forget). */
(function () {
  'use strict';

  var FLAG = 'ics-answers-cleared';

  window.icsClearAnswers = function (form, forget) {
    var box = form.querySelector('[data-clear]');
    if (!box) return;
    var note = box.querySelector('[data-clear-note]');
    var ask = box.querySelector('[data-clear-ask]');
    var confirm = box.querySelector('[data-clear-confirm]');
    var text = note.textContent;

    function asking(on) {
      ask.hidden = on;
      confirm.hidden = !on;
      note.textContent = on ? 'This removes everything you’ve entered on this page. It can’t be undone.' : text;
    }
    ask.addEventListener('click', function () { asking(true); note.focus(); });
    box.querySelector('[data-clear-no]').addEventListener('click', function () { asking(false); ask.focus(); });
    box.querySelector('[data-clear-yes]').addEventListener('click', function () {
      form.reset();  // so the browser doesn't put the answers back after the reload
      forget();
      try { sessionStorage.setItem(FLAG, '1'); } catch (e) { /* no message, still cleared */ }
      location.reload();
    });

    var cleared = false;
    try { cleared = sessionStorage.getItem(FLAG) === '1'; sessionStorage.removeItem(FLAG); } catch (e) { /* storage unavailable */ }
    if (cleared) note.textContent = 'Your answers have been cleared from this device.';
  };
})();
