/*
  Ember & Salt — minimal JS

  By design, this template keeps JavaScript to a minimum:
  - Mobile nav open/close is done with a CSS checkbox hack (see styles.css).
  - Menu category tabs are done with CSS radio inputs (see menu.html / styles.css).

  The only JS on the site handles the contact form, since there's no backend
  wired up yet. Swap the code inside the submit handler for a real request
  (fetch to your API, a form service like Formspree, etc.) when you're ready.
*/

(function () {
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');

  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Placeholder behavior: show a confirmation and reset the form.
    // Replace this block with a real submission (fetch/POST) when ready.
    success.classList.add('is-visible');
    form.reset();
    success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
})();
