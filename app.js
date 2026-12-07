(function () {
  'use strict';
  // Email is assembled on click so it is not in the page source for scrapers.
  var user = 'amir.abdelsayed';
  var host = 'gmail' + '.com';
  var btn = document.getElementById('mail');
  if (!btn) { return; }
  btn.addEventListener('click', function () {
    var address = user + '@' + host;
    var out = document.getElementById('addr');
    out.textContent = address;
    out.hidden = false;
    window.location.href = 'mailto:' + address;
  });
})();
