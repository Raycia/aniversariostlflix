(function () {
  function startCountdown() {
    var wrap = document.getElementById('countdown-wrap');
    if (!wrap) return;

    var targetValue = wrap.getAttribute('data-countdown-target') || '2026-06-09T23:00:00Z';
    var target = new Date(targetValue);

    function pad(n) {
      return String(n).padStart(2, '0');
    }

    function tick() {
      var diff = target.getTime() - Date.now();

      var days = diff <= 0 ? 0 : Math.floor(diff / 86400000);
      var hours = diff <= 0 ? 0 : Math.floor((diff % 86400000) / 3600000);
      var mins = diff <= 0 ? 0 : Math.floor((diff % 3600000) / 60000);
      var secs = diff <= 0 ? 0 : Math.floor((diff % 60000) / 1000);

      document.getElementById('cd-days').textContent = pad(days);
      document.getElementById('cd-hours').textContent = pad(hours);
      document.getElementById('cd-mins').textContent = pad(mins);
      document.getElementById('cd-secs').textContent = pad(secs);
    }

    tick();
    setInterval(tick, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startCountdown);
  } else {
    startCountdown();
  }
})();
document.addEventListener('DOMContentLoaded', function() {
  hsLoadForm();

  document.querySelectorAll('.cta-btn').forEach(function(btn) {
    btn.addEventListener('click', function(event) {
      event.preventDefault();
      var formCard = document.getElementById('hero-form-card');
      if (formCard) {
        formCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
});

function hsLoadForm() {
  var container = document.getElementById('hs-form-container');
  if (!container || container.getAttribute('data-loaded') === 'true') return;

  var portalId = container.getAttribute('data-portal-id');
  var formId = container.getAttribute('data-form-id');
  var region = container.getAttribute('data-region') || 'na1';

  if (!portalId || !formId) return;

  function renderForm() {
    if (!window.hbspt || !window.hbspt.forms) {
      setTimeout(renderForm, 100);
      return;
    }

    container.innerHTML = '';
    window.hbspt.forms.create({
      region: region,
      portalId: portalId,
      formId: formId,
      target: '#hs-form-container'
    });
    container.setAttribute('data-loaded', 'true');
  }

  if (window.hbspt && window.hbspt.forms) {
    renderForm();
    return;
  }

  if (!document.querySelector('script[data-hs-forms-v2]')) {
    var script = document.createElement('script');
    script.src = 'https://js.hsforms.net/forms/v2.js';
    script.async = true;
    script.defer = true;
    script.setAttribute('data-hs-forms-v2', 'true');
    script.onload = renderForm;
    document.head.appendChild(script);
  } else {
    renderForm();
  }
}