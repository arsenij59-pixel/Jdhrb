// Before / After — сравнение по ползунку
(function () {
  const slider = document.getElementById('ba-slider');
  if (!slider) return;
  const range = slider.querySelector('.ba-range');

  function update() {
    slider.style.setProperty('--pos', range.value + '%');
  }

  range.addEventListener('input', update);
  update();
})();
