// Shared site script — quiz controls
document.addEventListener('DOMContentLoaded', function () {
  var showAllBtn = document.getElementById('showAllBtn');
  var hideAllBtn = document.getElementById('hideAllBtn');
  var details = document.querySelectorAll('.qa-item details');

  if (showAllBtn) {
    showAllBtn.addEventListener('click', function () {
      details.forEach(function (d) { d.open = true; });
    });
  }
  if (hideAllBtn) {
    hideAllBtn.addEventListener('click', function () {
      details.forEach(function (d) { d.open = false; });
    });
  }
});
