(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* The front page is dated today -------------------------------------- */

  var today = document.querySelector("[data-today]");
  if (today) {
    var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var months = ["January", "February", "March", "April", "May", "June", "July",
      "August", "September", "October", "November", "December"];
    var now = new Date();
    today.textContent = days[now.getDay()] + ", " + now.getDate() + " " +
      months[now.getMonth()] + " " + now.getFullYear();
  }

  /* The device plates -------------------------------------------------- */

  var screens = [
    {
      key: "home",
      src: "assets/screens/02-home.png",
      no: "Plate I",
      caption: "Home. Search, favourites and the browse tiles.",
      alt: "KO3 home screen: the Archive of Our Own masthead, a Search works bar, and tiles for Latest works, Fandoms, Author, Tag, Sign in, Downloads and Open work."
    },
    {
      key: "works",
      src: "assets/screens/06-works.png",
      no: "Plate II",
      caption: "A work listing. Rating, warnings, ships and tags on one card.",
      alt: "KO3 work listing: three works with 2 by 2 marks, bold titles, bylines, fandom and relationship lines, a folded tag row, a summary and word counts."
    },
    {
      key: "filters",
      src: "assets/screens/63-filter-tiles.png",
      no: "Plate III",
      caption: "Filters. Include and exclude, AO3's own facets.",
      alt: "The KO3 filter screen: a Sort by tile and a two-column grid of filter dimensions, each with a bold name and a count hint."
    },
    {
      key: "details",
      src: "assets/screens/07-work-details.png",
      no: "Plate IV",
      caption: "Work details. Read, refresh, and the work's record.",
      alt: "KO3 work details: the work title, author, Read and Refresh actions, facts, tags, summary and series row."
    },
    {
      key: "updates",
      src: "assets/screens/76-updates.png",
      no: "Plate V",
      caption: "Updates. New chapters, waiting for your say-so.",
      alt: "The KO3 Updates screen: Check for updates now, then rows for The Winter Sea with 2 new chapters, Vanished no longer on AO3, and A Quiet Harbour."
    }
  ];

  var tablist = document.querySelector(".plate-tabs");
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".plate-tab"));
  var panel = document.getElementById("device-panel");
  var image = panel ? panel.querySelector(".device__img") : null;
  var captionNo = document.querySelector(".device-caption__no");
  var captionText = document.querySelector(".device-caption__text");
  var current = 0;
  var refreshId = 0;
  var flashTimer = 0;
  var clearTimer = 0;

  screens.forEach(function (screen) {
    var preload = new Image();
    preload.src = screen.src;
  });

  function paint(index) {
    var screen = screens[index];
    if (!screen || !image) return;
    image.src = screen.src;
    image.alt = screen.alt;
    if (captionNo) captionNo.textContent = screen.no;
    if (captionText) captionText.textContent = screen.caption;
  }

  function select(index, animate) {
    index = Math.max(0, Math.min(screens.length - 1, index));
    if (index === current) return;
    current = index;

    tabs.forEach(function (tab, i) {
      var on = i === index;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
      if (on && panel) panel.setAttribute("aria-labelledby", tab.id);
    });

    if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !panel) {
      paint(index);
      return;
    }

    var thisRefresh = ++refreshId;
    window.clearTimeout(flashTimer);
    window.clearTimeout(clearTimer);
    panel.classList.remove("is-refreshing");
    // Force the animation to restart when the reader taps quickly.
    void panel.offsetWidth;
    panel.classList.add("is-refreshing");

    flashTimer = window.setTimeout(function () {
      if (thisRefresh !== refreshId) return;
      paint(index);
    }, 190);

    clearTimer = window.setTimeout(function () {
      if (thisRefresh !== refreshId) return;
      panel.classList.remove("is-refreshing");
    }, 520);
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      select(index, true);
    });
  });

  if (tablist) {
    tablist.addEventListener("keydown", function (event) {
      var index = tabs.indexOf(document.activeElement);
      if (index === -1) return;
      var next = index;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      tabs[next].focus();
      select(next, true);
    });
  }

  /* The ASCII fandom field --------------------------------------------- */

  var canvas = document.querySelector("[data-fandom-field]");

  if (canvas && canvas.getContext) {
    var names = Array.isArray(window.KO3_FANDOMS) && window.KO3_FANDOMS.length
      ? window.KO3_FANDOMS
      : ["Harry Potter - J. K. Rowling", "Merlin (TV)", "Good Omens (TV)", "Star Trek", "Doctor Who", "Naruto (Anime & Manga)"];
    var ctx = canvas.getContext("2d", { alpha: true });
    var field = canvas.parentElement;
    var rows = [];
    var width = 0;
    var height = 0;
    var rowHeight = 12;
    var frame = 0;
    var running = false;
    var started = 0;
    var visible = false;
    var lastDraw = 0;

    var build = function () {
      if (!ctx || !field) return;
      var rect = field.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      var dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = '10px "Departure Mono", "Courier New", monospace';
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = "rgba(0,0,0,0.1)";

      var charWidth = Math.max(5.2, ctx.measureText("M").width);
      rowHeight = 12;
      var columns = Math.ceil(width / charWidth) + 8;
      var rowCount = Math.ceil(height / rowHeight) + 1;
      rows = [];

      for (var r = 0; r < rowCount; r += 1) {
        var text = "";
        var k = (r * 7) % names.length;
        while (text.length < columns) {
          text += names[k % names.length] + "  ·  ";
          k += 1;
        }
        rows.push({ text: text, x: -(r % 5) * (charWidth * 2.4) });
      }
    };

    var draw = function (now) {
      if (!ctx || !width || !height) return;
      ctx.clearRect(0, 0, width, height);
      ctx.font = '10px "Departure Mono", "Courier New", monospace';
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = "rgba(0,0,0,0.1)";

      var sweep = reduceMotion ? width * 0.36 : ((now - started) * 0.032) % (width + 360);
      var band = 138;

      for (var i = 0; i < rows.length; i += 1) {
        var row = rows[i];
        var y = i * rowHeight + 11;
        ctx.fillStyle = "rgba(0,0,0,0.09)";
        ctx.fillText(row.text, row.x, y);

        var phase = sweep + i * 22 - 180;
        ctx.save();
        ctx.beginPath();
        ctx.rect(phase - band / 2, y - rowHeight + 2, band, rowHeight);
        ctx.clip();
        ctx.fillStyle = "rgba(0,0,0,0.52)";
        ctx.fillText(row.text, row.x, y);
        ctx.restore();
      }
    };

    var loop = function (now) {
      if (!running) return;
      if (now - lastDraw > 45) {
        draw(now);
        lastDraw = now;
      }
      frame = window.requestAnimationFrame(loop);
    };

    var start = function () {
      if (running || reduceMotion) return;
      running = true;
      frame = window.requestAnimationFrame(loop);
    };

    var stop = function () {
      running = false;
      window.cancelAnimationFrame(frame);
    };

    var restart = function () {
      if (reduceMotion) {
        draw(0);
        return;
      }
      stop();
      if (visible && !document.hidden) start();
    };

    started = performance.now();
    build();

    if ("ResizeObserver" in window && field) {
      var resizeFrame = 0;
      var observer = new ResizeObserver(function () {
        window.cancelAnimationFrame(resizeFrame);
        resizeFrame = window.requestAnimationFrame(function () {
          var oldWidth = width;
          build();
          if (reduceMotion || !running || oldWidth !== width) draw(performance.now());
        });
      });
      observer.observe(field);
    } else {
      window.addEventListener("resize", function () {
        build();
        draw(performance.now());
      });
    }

    if ("IntersectionObserver" in window && field) {
      var seen = new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) {
          started = performance.now() - 1200;
          restart();
        } else {
          stop();
        }
      }, { rootMargin: "120px 0px", threshold: 0.01 });
      seen.observe(field);
    } else {
      visible = true;
      restart();
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
      else if (visible) start();
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        build();
        if (reduceMotion) draw(0);
        else if (visible) start();
      });
    }

    if (reduceMotion) draw(0);
  }

  /* The sample tag row -------------------------------------------------- */

  var tagbox = document.querySelector(".tagbox");
  var tagboxMore = tagbox ? tagbox.querySelector(".tagbox__more") : null;
  var tagboxAll = tagbox ? tagbox.querySelector(".tagbox__all") : null;
  var tagboxAction = tagbox ? tagbox.querySelector(".tagbox__action") : null;

  if (tagbox) {
    tagbox.addEventListener("click", function () {
      var open = tagbox.getAttribute("aria-expanded") === "true";
      tagbox.setAttribute("aria-expanded", open ? "false" : "true");
      tagbox.classList.toggle("is-open", !open);
      if (tagboxMore) tagboxMore.hidden = !open;
      if (tagboxAll) tagboxAll.hidden = open;
      if (tagboxAction) tagboxAction.textContent = open ? "+" : "−";
    });
  }

  /* The plate lightbox -------------------------------------------------- */

  var dialog = document.getElementById("plate-dialog");
  var dialogTitle = document.getElementById("plate-dialog-title");
  var dialogImage = dialog ? dialog.querySelector(".lightbox__stage img") : null;
  var dialogCaption = dialog ? dialog.querySelector(".lightbox__caption") : null;
  var plateButtons = Array.prototype.slice.call(document.querySelectorAll("[data-plate]"));

  if (dialog && dialogImage) {
    plateButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var figure = button.closest("figure");
        var plateNo = figure && figure.querySelector(".plate__no");
        var caption = figure && figure.querySelector("figcaption");
        var title = button.getAttribute("data-title") || "Plate";
        dialogImage.src = button.getAttribute("data-full") || "";
        dialogImage.alt = button.getAttribute("data-alt") || "";
        if (dialogTitle) dialogTitle.textContent = (plateNo ? plateNo.textContent + " · " : "") + title;
        if (dialogCaption && caption) dialogCaption.textContent = caption.textContent.trim();
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
      });
    });

    var closeDialog = function () {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    };

    var closeButton = dialog.querySelector("[data-close]");
    if (closeButton) closeButton.addEventListener("click", closeDialog);

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) closeDialog();
    });
  }

  /* Copy the install path ----------------------------------------------- */

  var copyButton = document.querySelector("[data-copy]");
  var copyStatus = document.querySelector("[data-copy-status]");

  var legacyCopy = function (text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  };

  if (copyButton) {
    copyButton.addEventListener("click", function () {
      var text = copyButton.getAttribute("data-copy") || "";
      var label = copyButton.querySelector("span");
      var done = function (ok) {
        if (copyStatus) {
          copyStatus.textContent = ok
            ? "Copied " + text + " to the clipboard."
            : "Copy failed. Select the path in the tree and copy it by hand.";
        }
        if (label) label.textContent = ok ? "Copied" : "Copy failed";
        window.setTimeout(function () {
          if (label) label.textContent = "Copy path";
        }, 2400);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          done(true);
        }).catch(function () {
          done(legacyCopy(text));
        });
      } else {
        done(legacyCopy(text));
      }
    });
  }
})();
