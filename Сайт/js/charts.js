(function () {
  var years = ['2019','2020','2021','2022','2023','2024','2025'];
  var data = {
    gdp:  [4.1,-0.6,7.2,-0.7,-3.0,-0.3,0.6],
    inf:  [2.3,-0.6,4.5,19.4,9.1,3.7,4.8],
    une:  [4.4,6.9,6.2,5.6,6.4,7.5,7.5],
    debt: [8.5,18.6,17.8,18.5,19.6,23.6,24.1],
    bal:  [0.1,-5.4,-2.4,-1.0,-3.4,-1.5,-2.0]
  };

  // Таблиця
  var rows = [
    ['Приріст реального ВВП, %', data.gdp],
    ['Інфляція (HICP), %', data.inf],
    ['Безробіття, %', data.une],
    ['Держборг, % ВВП', data.debt],
    ['Баланс бюджету, % ВВП', data.bal]
  ];
  var tb = document.querySelector('#tbl-main tbody');
  rows.forEach(function (r) {
    var tr = document.createElement('tr');
    var html = '<td>' + r[0] + '</td>';
    r[1].forEach(function (v) { html += '<td>' + String(v).replace('.', ',') + '</td>'; });
    tr.innerHTML = html;
    tb.appendChild(tr);
  });

  if (typeof Chart === 'undefined') {
    document.querySelectorAll('.chartbox').forEach(function (b) {
      b.innerHTML = '<p class="note">Графіки не завантажились: потрібне підключення до інтернету.</p>';
    });
    return;
  }

  var css = getComputedStyle(document.documentElement);
  var accent = css.getPropertyValue('--accent').trim() || '#0b5fa5';
  var warn = css.getPropertyValue('--warn').trim() || '#c0392b';
  var text = css.getPropertyValue('--muted').trim() || '#5b6578';
  Chart.defaults.color = text;
  Chart.defaults.font.family = 'system-ui, sans-serif';

  function opts(extra) {
    return Object.assign({ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }, extra || {});
  }

  new Chart(document.getElementById('c-gdp'), {
    type: 'bar',
    data: { labels: years, datasets: [{ data: data.gdp, backgroundColor: data.gdp.map(function (v) { return v < 0 ? warn : accent; }) }] },
    options: opts()
  });
  new Chart(document.getElementById('c-inf'), {
    type: 'line',
    data: { labels: years, datasets: [
      { label: 'Інфляція', data: data.inf, borderColor: warn, backgroundColor: warn, tension: .25 },
      { label: 'Ціль ЄЦБ 2%', data: years.map(function () { return 2; }), borderColor: text, borderDash: [6,4], pointRadius: 0 }
    ] },
    options: opts({ plugins: { legend: { display: true } } })
  });
  new Chart(document.getElementById('c-une'), {
    type: 'line',
    data: { labels: years, datasets: [{ data: data.une, borderColor: accent, backgroundColor: accent, tension: .25 }] },
    options: opts()
  });
  new Chart(document.getElementById('c-debt'), {
    type: 'line',
    data: { labels: years, datasets: [
      { label: 'Держборг', data: data.debt, borderColor: accent, backgroundColor: accent, tension: .25 },
      { label: 'Поріг 60%', data: years.map(function () { return 60; }), borderColor: warn, borderDash: [6,4], pointRadius: 0 }
    ] },
    options: opts({ plugins: { legend: { display: true } }, scales: { y: { min: 0, max: 70 } } })
  });

  var comp = [['Виробнича',75],['Інвестиційно-інноваційна',70],['Макроекономічна',70],['Демографічна',72.5],['Соціальна',66.2],['Енергетична',65],['Зовнішньоекономічна',55],['Фінансова',55],['Продовольча',45]];
  new Chart(document.getElementById('c-comp'), {
    type: 'bar',
    data: { labels: comp.map(function (c) { return c[0]; }),
      datasets: [{ data: comp.map(function (c) { return c[1]; }),
        backgroundColor: comp.map(function (c) { return c[1] >= 70 ? '#43a047' : c[1] >= 65 ? '#fdd835' : c[1] >= 50 ? '#fb8c00' : '#e53935'; }) }] },
    options: opts({ indexAxis: 'y', scales: { x: { min: 0, max: 100, title: { display: true, text: 'Інтегральний бал (0–100); середнє по країні — 63,8' } } } })
  });
})();
