(function () {
  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function PageGallery() {
    this.track = document.querySelector(".gallery-track");
    this.dialog = document.getElementById("page-lightbox");
    this.image = document.getElementById("lightbox-image");
    this.caption = document.getElementById("lightbox-caption");
    this.items = Array.prototype.slice.call(document.querySelectorAll(".gallery-item button"));
    this.index = 0;
    this.lastFocus = null;
  }

  PageGallery.prototype.scrollByCard = function (direction) {
    if (!this.track) {
      return;
    }
    var card = this.track.querySelector(".gallery-item");
    var amount = card ? card.getBoundingClientRect().width + 16 : 280;
    this.track.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  PageGallery.prototype.open = function (index) {
    if (!this.dialog || !this.items[index]) {
      return;
    }
    this.index = index;
    this.lastFocus = document.activeElement;
    var button = this.items[index];
    var img = button.querySelector("img");
    this.image.src = img.getAttribute("src");
    this.image.alt = img.getAttribute("alt");
    this.image.hidden = false;
    this.caption.textContent = button.getAttribute("data-caption") || img.getAttribute("alt");
    if (typeof this.dialog.showModal === "function") {
      this.dialog.showModal();
    }
    var close = document.getElementById("lightbox-close");
    if (close) {
      close.focus();
    }
  };

  PageGallery.prototype.close = function () {
    if (this.dialog && this.dialog.open) {
      this.dialog.close();
    }
    if (this.image) {
      this.image.hidden = true;
      this.image.removeAttribute("src");
    }
    if (this.caption) {
      this.caption.textContent = "";
    }
    if (this.lastFocus) {
      this.lastFocus.focus();
    }
  };

  PageGallery.prototype.bind = function () {
    var self = this;
    var prev = document.getElementById("gallery-prev");
    var next = document.getElementById("gallery-next");
    if (prev) {
      prev.addEventListener("click", function () {
        self.scrollByCard(-1);
      });
    }
    if (next) {
      next.addEventListener("click", function () {
        self.scrollByCard(1);
      });
    }
    this.items.forEach(function (button, index) {
      button.addEventListener("click", function () {
        self.open(index);
      });
    });
    var close = document.getElementById("lightbox-close");
    var lightPrev = document.getElementById("lightbox-prev");
    var lightNext = document.getElementById("lightbox-next");
    if (close) {
      close.addEventListener("click", function () {
        self.close();
      });
    }
    if (lightPrev) {
      lightPrev.addEventListener("click", function () {
        self.open((self.index + self.items.length - 1) % self.items.length);
      });
    }
    if (lightNext) {
      lightNext.addEventListener("click", function () {
        self.open((self.index + 1) % self.items.length);
      });
    }
    if (this.dialog) {
      this.dialog.addEventListener("cancel", function (event) {
        event.preventDefault();
        self.close();
      });
    }
  };

  function HomeCatalog() {
    this.partRoot = document.getElementById("part-grid");
    this.weekRoot = document.getElementById("week-list");
  }

  HomeCatalog.prototype.lang = function () {
    return document.documentElement.lang || "hy";
  };

  HomeCatalog.prototype.render = function () {
    var data = window.BOOK_CONTENTS;
    if (!data) {
      return;
    }
    var lang = this.lang();
    var dict = window.SITE_I18N[lang] || window.SITE_I18N.hy;
    if (this.partRoot) {
      this.partRoot.innerHTML = data.parts.map(function (part) {
        return (
          '<article class="part-card">' +
          '<p class="tech-label">' + part.id + "</p>" +
          "<h3>" + escapeHtml(part.title[lang]) + "</h3>" +
          "<p>" + escapeHtml(part.summary[lang]) + "</p>" +
          '<ul class="topic-list">' + part.topics.map(function (topic) { return "<li>" + escapeHtml(topic) + "</li>"; }).join("") + "</ul>" +
          '<a href="contents.html">' + dict.partLink + "</a>" +
          "</article>"
        );
      }).join("");
    }
    if (this.weekRoot) {
      this.weekRoot.innerHTML = data.weeks.map(function (week) {
        return (
          '<article class="timeline-card">' +
          '<p class="tech-label">' + dict.weekLabel + " " + String(week.week).padStart(2, "0") + " · " + week.chapters + "</p>" +
          "<p>" + escapeHtml(week[lang]) + "</p>" +
          "</article>"
        );
      }).join("");
    }
  };

  HomeCatalog.prototype.bind = function () {
    var self = this;
    this.render();
    document.addEventListener("languagechange", function () {
      self.render();
    });
  };

  function SiteApp() {
    this.language = new window.LanguageController();
    this.navigation = new window.NavigationController();
    this.contents = new window.ContentsExplorer();
    this.downloads = new window.DownloadChecker();
    this.gallery = new PageGallery();
    this.catalog = new HomeCatalog();
  }

  SiteApp.prototype.start = function () {
    this.language.start();
    this.navigation.bind();
    this.contents.bind();
    this.downloads.bind();
    this.gallery.bind();
    this.catalog.bind();
    var year = document.getElementById("year");
    if (year) {
      year.textContent = String(new Date().getFullYear());
    }
    var cover = document.getElementById("hero-cover");
    if (cover) {
      var syncCover = function (lang, dict) {
        if (lang === "ru") {
          cover.src = "assets/images/cover-ru.webp";
          cover.alt = dict.coverAltRu;
        } else {
          cover.src = "assets/images/cover-en.webp";
          cover.alt = dict.coverAltEn;
        }
      };
      syncCover(this.language.current, this.language.dictionary());
      document.addEventListener("languagechange", function (event) {
        syncCover(event.detail.lang, event.detail.dict);
      });
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    new SiteApp().start();
  });
})();
