(function () {
  function ContentsExplorer() {
    this.root = document.getElementById("contents-root");
    this.search = document.getElementById("contents-search");
    this.empty = document.getElementById("contents-empty");
    this.data = window.BOOK_CONTENTS;
  }

  ContentsExplorer.prototype.lang = function () {
    return document.documentElement.lang || "hy";
  };

  ContentsExplorer.prototype.dict = function () {
    return window.SITE_I18N[this.lang()] || window.SITE_I18N.hy;
  };

  ContentsExplorer.prototype.pageLabel = function (chapter) {
    if (chapter.pageStart === chapter.pageEnd) {
      return String(chapter.pageStart);
    }
    return chapter.pageStart + "–" + chapter.pageEnd;
  };

  ContentsExplorer.prototype.matches = function (chapter, query) {
    if (!query) {
      return true;
    }
    var haystack = [
      chapter.id,
      chapter.title.en,
      chapter.title.ru,
      chapter.title.hy
    ].join(" ").toLowerCase();
    return haystack.indexOf(query) !== -1;
  };

  ContentsExplorer.prototype.partMatches = function (part, query) {
    if (!query) {
      return true;
    }
    var haystack = [part.id, part.title.en, part.title.ru, part.title.hy, part.topics.join(" ")].join(" ").toLowerCase();
    return haystack.indexOf(query) !== -1;
  };

  ContentsExplorer.prototype.escapeHtml = function (text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };

  ContentsExplorer.prototype.highlight = function (text, query) {
    var safe = this.escapeHtml(text);
    if (!query) {
      return safe;
    }
    var index = text.toLowerCase().indexOf(query);
    if (index === -1) {
      return safe;
    }
    return (
      this.escapeHtml(text.slice(0, index)) +
      "<mark>" +
      this.escapeHtml(text.slice(index, index + query.length)) +
      "</mark>" +
      this.escapeHtml(text.slice(index + query.length))
    );
  };

  ContentsExplorer.prototype.render = function () {
    if (!this.root || !this.data) {
      return;
    }

    var lang = this.lang();
    var dict = this.dict();
    var query = this.search ? this.search.value.trim().toLowerCase() : "";
    var html = "";
    var visibleCount = 0;
    var self = this;

    this.data.parts.forEach(function (part) {
      var chapters = self.data.chapters.filter(function (chapter) {
        return chapter.partId === part.id;
      });
      var visibleChapters = chapters.filter(function (chapter) {
        return self.matches(chapter, query) || self.partMatches(part, query);
      });
      if (!visibleChapters.length) {
        return;
      }
      visibleCount += visibleChapters.length;
      html += '<details class="contents-part paper-card"' + (query ? " open" : "") + ">";
      html += "<summary>" + part.id + " · " + self.highlight(part.title[lang], query) + "</summary>";
      html += '<ul class="chapter-list">';
      visibleChapters.forEach(function (chapter) {
        var indent = chapter.parentId ? " subsection" : "";
        html += '<li class="' + indent + '">';
        html += '<p class="chapter-title"><strong>' + chapter.id + "</strong> ";
        html += self.highlight(chapter.title[lang], query) + "</p>";
        html += '<p class="chapter-pages"><span class="meta">' + dict.pagesLabel + " " + self.pageLabel(chapter) + "</span></p>";
        html += '<p class="chapter-links"><a href="' + self.data.pdf.en + "#page=" + chapter.pageStart + '">' + dict.openEnPage + " " + chapter.pageStart + "</a>";
        html += '<a href="' + self.data.pdf.ru + "#page=" + chapter.pageStart + '">' + dict.openRuPage + " " + chapter.pageStart + "</a></p>";
        html += "</li>";
      });
      html += "</ul></details>";
    });

    this.root.innerHTML = html;
    if (this.empty) {
      this.empty.hidden = visibleCount !== 0;
    }
  };

  ContentsExplorer.prototype.setAll = function (open) {
    this.root.querySelectorAll("details").forEach(function (item) {
      item.open = open;
    });
  };

  ContentsExplorer.prototype.bind = function () {
    var self = this;
    if (!this.root) {
      return;
    }
    if (this.search) {
      this.search.addEventListener("input", function () {
        self.render();
      });
    }
    var expand = document.getElementById("expand-all");
    var collapse = document.getElementById("collapse-all");
    var clear = document.getElementById("clear-search");
    if (expand) {
      expand.addEventListener("click", function () {
        self.setAll(true);
      });
    }
    if (collapse) {
      collapse.addEventListener("click", function () {
        self.setAll(false);
      });
    }
    if (clear) {
      clear.addEventListener("click", function () {
        if (self.search) {
          self.search.value = "";
        }
        self.render();
      });
    }
    document.addEventListener("languagechange", function () {
      self.render();
    });
    this.render();
  };

  window.ContentsExplorer = ContentsExplorer;
})();
