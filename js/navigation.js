(function () {
  function NavigationController() {
    this.toggle = document.querySelector(".nav-toggle");
    this.nav = document.querySelector(".site-nav");
  }

  NavigationController.prototype.isOpen = function () {
    return this.nav && this.nav.classList.contains("is-open");
  };

  NavigationController.prototype.setOpen = function (open) {
    if (!this.toggle || !this.nav) {
      return;
    }
    this.nav.classList.toggle("is-open", open);
    this.toggle.setAttribute("aria-expanded", open ? "true" : "false");
    var dict = window.SITE_I18N[document.documentElement.lang] || window.SITE_I18N.hy;
    this.toggle.setAttribute("aria-label", open ? dict.navClose : dict.navOpen);
  };

  NavigationController.prototype.bind = function () {
    var self = this;
    if (!this.toggle || !this.nav) {
      return;
    }

    this.toggle.addEventListener("click", function () {
      self.setOpen(!self.isOpen());
    });

    this.nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        self.setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && self.isOpen()) {
        self.setOpen(false);
        self.toggle.focus();
      }
    });

    document.addEventListener("languagechange", function () {
      self.setOpen(self.isOpen());
    });
  };

  window.NavigationController = NavigationController;
})();
