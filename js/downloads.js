(function () {
  function DownloadChecker() {
    this.cards = document.querySelectorAll("[data-pdf-check]");
  }

  DownloadChecker.prototype.check = function () {
    var dict = window.SITE_I18N[document.documentElement.lang] || window.SITE_I18N.hy;
    this.cards.forEach(function (card) {
      var url = card.getAttribute("data-pdf-check");
      var warning = card.querySelector("[data-missing-pdf]");
      if (!url || !warning) {
        return;
      }
      fetch(url, { method: "HEAD" })
        .then(function (response) {
          warning.hidden = response.ok;
          if (!response.ok) {
            warning.textContent = dict.missingPdf;
          }
        })
        .catch(function () {
          warning.hidden = true;
        });
    });
  };

  DownloadChecker.prototype.bind = function () {
    var self = this;
    if (!this.cards.length) {
      return;
    }
    this.check();
    document.addEventListener("languagechange", function () {
      self.check();
    });
  };

  window.DownloadChecker = DownloadChecker;
})();
