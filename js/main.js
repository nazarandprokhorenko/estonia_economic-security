// Підставляє фото, якщо файл photo.jpg існує поруч із index.html
(function () {
  var box = document.getElementById('photo');
  if (!box) return;
  var img = new Image();
  img.onload = function () { box.textContent = ''; img.alt = 'Прохоренко Назар'; box.appendChild(img); };
  img.src = 'photo.jpg';
})();
