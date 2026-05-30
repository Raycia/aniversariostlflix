(function () {
  function initProgress() {
    var block = document.querySelector('.progress-block');
    var fill = document.querySelector('.progress-fill');
    var label = document.querySelector('.progress-block__top strong');

    if (!block || !fill) return;

    var target = Number(block.getAttribute('data-progress') || 67);
    target = Math.max(0, Math.min(100, target));

    requestAnimationFrame(function () {
      fill.style.width = target + '%';
    });

    if (label) {
      label.textContent = target + '%';
    }
  }

  function initGroupButton() {
    var button = document.querySelector('.group-button');
    if (!button) return;

    button.addEventListener('click', function (event) {
      if (button.getAttribute('href') === '#') {
        event.preventDefault();
      }
    });

    button.addEventListener('pointermove', function (event) {
      var rect = button.getBoundingClientRect();
      var x = ((event.clientX - rect.left) / rect.width) * 100;
      var y = ((event.clientY - rect.top) / rect.height) * 100;
      button.style.setProperty('--cta-x', x + '%');
      button.style.setProperty('--cta-y', y + '%');
    });
  }

  function init() {
    document.body.classList.add('thank-you-ready');
    initProgress();
    initGroupButton();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
