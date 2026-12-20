(function () {
  var STORAGE_KEY = "book-site-lang";
  var SUPPORTED = ["hy", "en", "ru"];

  function LanguageController() {
    this.current = "hy";
  }

  LanguageController.prototype.readStored = function () {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  };

  LanguageController.prototype.writeStored = function (lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      return;
    }
  };

  LanguageController.prototype.resolve = function () {
    var params = new URLSearchParams(window.location.search);
    var fromUrl = params.get("lang");
    if (SUPPORTED.indexOf(fromUrl) !== -1) {
      return fromUrl;
    }
    var stored = this.readStored();
    if (SUPPORTED.indexOf(stored) !== -1) {
      return stored;
    }
    return "hy";
  };

  LanguageController.prototype.dictionary = function () {
    return window.SITE_I18N[this.current] || window.SITE_I18N.hy;
  };

  LanguageController.prototype.apply = function (lang) {
    this.current = SUPPORTED.indexOf(lang) !== -1 ? lang : "hy";
    this.writeStored(this.current);
    document.documentElement.lang = this.current;

    var dict = this.dictionary();
    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      if (dict[key]) {
        node.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (node) {
      var key = node.getAttribute("data-i18n-placeholder");
      if (dict[key]) {
        node.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (node) {
      var key = node.getAttribute("data-i18n-aria");
      if (dict[key]) {
        node.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (node) {
      var key = node.getAttribute("data-i18n-alt");
      if (dict[key]) {
        node.setAttribute("alt", dict[key]);
      }
    });

    var titleKey = document.body.getAttribute("data-title-key");
    var descKey = document.body.getAttribute("data-description-key");
    if (titleKey && dict[titleKey]) {
      document.title = dict[titleKey];
    }
    var meta = document.querySelector('meta[name="description"]');
    if (meta && descKey && dict[descKey]) {
      meta.setAttribute("content", dict[descKey]);
    }

    document.querySelectorAll("[data-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-lang") === this.current ? "true" : "false");
    }, this);

    document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: this.current, dict: dict } }));
  };

  LanguageController.prototype.bind = function () {
    var self = this;
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      button.addEventListener("click", function () {
        var lang = button.getAttribute("data-lang");
        var url = new URL(window.location.href);
        url.searchParams.set("lang", lang);
        window.history.replaceState({}, "", url);
        self.apply(lang);
      });
    });
  };

  LanguageController.prototype.start = function () {
    this.bind();
    this.apply(this.resolve());
  };

  window.LanguageController = LanguageController;
})();
