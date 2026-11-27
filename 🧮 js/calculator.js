// Калькулятор: сумма услуг × коэффициент типа авто
(function () {
  const form = document.getElementById('calc-form');
  if (!form) return;

  const totalEl = document.getElementById('calc-total');
  const coeffs = { sedan: 1, crossover: 1.2, suv: 1.4 };

  function calc() {
    const type = form.querySelector('input[name="cartype"]:checked').value;
    const services = form.querySelectorAll('input[name="service"]:checked');
    let sum = 0;
    services.forEach(s => sum += parseInt(s.dataset.price, 10));
    const total = Math.round(sum * coeffs[type]);
    totalEl.textContent = total.toLocaleString('ru-RU');
  }

  form.addEventListener('change', calc);
  form.addEventListener('input', calc);
  calc();
})();
