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
    var dpr = 1;
    var rowHeight = 12;
    var rowLean = 3;
    var bandWidth = 220;
    var frame = 0;
    var running = false;
    var started = 0;
    var visible = false;
    var lastDraw = 0;
    var font = '10px "Departure Mono", "Courier New", monospace';
    var baseInk = "rgba(0,0,0,0.12)";
    var sweepInk = "rgba(0,0,0,0.55)";
    var baseLayer = document.createElement("canvas");
    var sweepLayer = document.createElement("canvas");
    var baseCtx = baseLayer.getContext("2d");
    var sweepCtx = sweepLayer.getContext("2d");

    var paintLayer = function (layer, layerCtx, ink) {
      if (!layerCtx) return;
      layer.width = Math.round(width * dpr);
      layer.height = Math.round(height * dpr);
      layerCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layerCtx.font = font;
      layerCtx.textBaseline = "alphabetic";
      layerCtx.fillStyle = ink;
      layerCtx.clearRect(0, 0, width, height);

      for (var i = 0; i < rows.length; i += 1) {
        layerCtx.fillText(rows[i].text, rows[i].x, i * rowHeight + 11);
      }
    };

    var build = function () {
      if (!ctx || !field) return;
      var rect = field.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = font;
      ctx.textBaseline = "alphabetic";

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

      paintLayer(baseLayer, baseCtx, baseInk);
      paintLayer(sweepLayer, sweepCtx, sweepInk);
    };

    var draw = function (now) {
      if (!ctx || !width || !height) return;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(baseLayer, 0, 0, width, height);

      var lean = rows.length * rowLean;
      var sweep = reduceMotion
        ? width * 0.58
        : (((now - started) * 0.05) % (width + bandWidth)) - bandWidth;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(sweep, 0);
      ctx.lineTo(sweep + bandWidth, 0);
      ctx.lineTo(sweep + bandWidth + lean, height);
      ctx.lineTo(sweep + lean, height);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(sweepLayer, 0, 0, width, height);
      ctx.restore();
    };

    var loop = function (now) {
      if (!running) return;
      if (now - lastDraw > 32) {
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

    /* Start part-way into the sweep so the band is already on the page. */
    started = performance.now() - 9000;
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
          started = performance.now() - 9000;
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

  /* The Storefront path ------------------------------------------------ */

  var storefrontGuide = document.querySelector("[data-storefront-guide]");

  if (storefrontGuide) {
    var sfFrames = [
      {
        src: "assets/storefront/01-tools.png",
        no: "01",
        caption: "Open Tools → Storefront. On this Kindle, between Read timer and Calibre.",
        alt: "KOReader's Tools tab with Storefront listed between Read timer and Calibre."
      },
      {
        src: "assets/storefront/02-plugins.png",
        no: "02",
        caption: "Open the magnifier on the Plugins tab. The catalogue opens on Plugins by default.",
        alt: "Storefront's Plugins tab with the magnifier in the top bar and a list of plugins below."
      },
      {
        src: "assets/storefront/03-search.png",
        no: "03",
        caption: "Type KO3 under Search text, then tap Apply. Leave Owner and Minimum stars empty.",
        alt: "Storefront's Search dialog with KO3 typed under Search text; Owner and Minimum stars are empty."
      },
      {
        src: "assets/storefront/04-result.png",
        no: "04",
        caption: "Tap the KO3 result. One match: KO3, by hemil2005.",
        alt: "Storefront search results with KO3 as the only match, by hemil2005."
      },
      {
        src: "assets/storefront/05-install.png",
        no: "05",
        caption: "Tap Install. Storefront reads the latest release and unpacks it into koreader/plugins/.",
        alt: "KO3's Storefront page with a black Install button, a description, and README, Release Notes and Versions tabs."
      },
      {
        src: "assets/storefront/06-download.png",
        no: "06",
        caption: "Let the download finish. Storefront shows the size and percentage; a tap cancels it.",
        alt: "A Storefront download panel reading Downloading KO3, 2.2 MB of 2.7 MB, 81 percent, with a note that a tap cancels."
      },
      {
        src: "assets/storefront/07-restart.png",
        no: "07",
        caption: "Tap Restart now. Storefront says \"Installed plugin 'ao3'\" — that is the plugin folder's name. KOReader needs the restart.",
        alt: "A Storefront confirmation reading Installed plugin 'ao3', with Restart later and Restart now buttons."
      },
      {
        src: "assets/storefront/08-tools-ko3.png",
        no: "08",
        caption: "Open Tools → KO3. After the restart, KO3 sits above Reading statistics.",
        alt: "KOReader's Tools tab after the restart, with KO3 listed between Export highlights and notes and Reading statistics."
      },
      {
        src: "assets/storefront/09-home.png",
        no: "09",
        caption: "KO3 opens on its landing page: Search works, the browse tiles, and the account shelf.",
        alt: "KO3's landing page: the Archive of Our Own masthead, a Search works bar, and Browse tiles for Latest works, Fandoms, Author and Tag."
      }
    ];

    var sfSteps = Array.prototype.slice.call(storefrontGuide.querySelectorAll("[data-guide-step]"));
    var sfPanel = document.getElementById("sf-panel");
    var sfImage = sfPanel ? sfPanel.querySelector(".device__img") : null;
    var sfCaption = storefrontGuide.querySelector("[data-guide-caption]");
    var sfFrame = storefrontGuide.querySelector("[data-guide-frame]");
    var sfPrev = storefrontGuide.querySelector("[data-guide-prev]");
    var sfNext = storefrontGuide.querySelector("[data-guide-next]");
    var sfPlay = storefrontGuide.querySelector("[data-guide-play]");
    var sfPlayLabel = storefrontGuide.querySelector("[data-guide-play-label]");
    var sfPlayIcon = sfPlay ? sfPlay.querySelector("use") : null;
    var sfControls = storefrontGuide.querySelector("[data-guide-controls]");
    var sfDevice = storefrontGuide.querySelector(".guide__device");
    var sfCurrent = -1;
    var sfRefresh = 0;
    var sfPaintTimer = 0;
    var sfClearTimer = 0;
    var sfTimer = 0;
    var sfPlaying = false;

    if (sfControls) sfControls.hidden = false;

    sfFrames.forEach(function (frame) {
      var preload = new Image();
      preload.src = frame.src;
    });

    var sfPaint = function (index) {
      var frame = sfFrames[index];
      if (!frame) return;
      if (sfImage) {
        sfImage.src = frame.src;
        sfImage.alt = frame.alt;
      }
      if (sfCaption) sfCaption.textContent = frame.caption;
      if (sfFrame) sfFrame.textContent = frame.no;
      if (sfPanel) sfPanel.setAttribute("aria-labelledby", "sf-step-" + index);
    };

    var sfSelect = function (index, animate) {
      index = (index + sfFrames.length) % sfFrames.length;
      if (index === sfCurrent) return;
      sfCurrent = index;

      sfSteps.forEach(function (step, i) {
        var on = i === index;
        step.setAttribute("aria-selected", on ? "true" : "false");
        step.tabIndex = on ? 0 : -1;
      });

      if (!animate || reduceMotion || !sfPanel) {
        sfPaint(index);
        return;
      }

      var thisRefresh = ++sfRefresh;
      window.clearTimeout(sfPaintTimer);
      window.clearTimeout(sfClearTimer);
      sfPanel.classList.remove("is-refreshing");
      // Force the animation to restart when a reader changes frames quickly.
      void sfPanel.offsetWidth;
      sfPanel.classList.add("is-refreshing");

      sfPaintTimer = window.setTimeout(function () {
        if (thisRefresh !== sfRefresh) return;
        sfPaint(index);
      }, 190);

      sfClearTimer = window.setTimeout(function () {
        if (thisRefresh !== sfRefresh) return;
        sfPanel.classList.remove("is-refreshing");
      }, 520);
    };

    var sfStop = function () {
      sfPlaying = false;
      window.clearTimeout(sfTimer);
      if (sfPlay) sfPlay.setAttribute("aria-pressed", "false");
      if (sfPlayLabel) sfPlayLabel.textContent = "Play the path";
      if (sfPlayIcon) sfPlayIcon.setAttribute("href", "#i-play");
    };

    var sfSchedule = function () {
      window.clearTimeout(sfTimer);
      sfTimer = window.setTimeout(function () {
        if (!sfPlaying) return;
        if (sfCurrent >= sfFrames.length - 1) {
          sfStop();
          return;
        }
        sfSelect(sfCurrent + 1, true);
        sfSchedule();
      }, 2600);
    };

    var sfStart = function () {
      sfPlaying = true;
      if (sfPlay) sfPlay.setAttribute("aria-pressed", "true");
      if (sfPlayLabel) sfPlayLabel.textContent = "Stop";
      if (sfPlayIcon) sfPlayIcon.setAttribute("href", "#i-stop");
      if (sfCurrent === sfFrames.length - 1) sfSelect(0, true);
      sfSchedule();
    };

    sfSteps.forEach(function (step, index) {
      step.addEventListener("click", function () {
        sfStop();
        sfSelect(index, true);
        if (sfDevice && window.matchMedia("(max-width: 980px)").matches) {
          var rect = sfDevice.getBoundingClientRect();
          if (rect.top < 0 || rect.bottom > window.innerHeight) {
            sfDevice.scrollIntoView({ block: "start", inline: "nearest" });
          }
        }
      });
    });

    storefrontGuide.addEventListener("keydown", function (event) {
      var index = sfSteps.indexOf(document.activeElement);
      if (index === -1) return;
      var next = index;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % sfSteps.length;
      else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + sfSteps.length) % sfSteps.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = sfSteps.length - 1;
      else return;
      event.preventDefault();
      sfStop();
      sfSteps[next].focus();
      sfSelect(next, true);
    });

    if (sfPrev) {
      sfPrev.addEventListener("click", function () {
        sfStop();
        sfSelect(sfCurrent - 1, true);
      });
    }

    if (sfNext) {
      sfNext.addEventListener("click", function () {
        sfStop();
        sfSelect(sfCurrent + 1, true);
      });
    }

    if (sfPlay) {
      sfPlay.addEventListener("click", function () {
        if (sfPlaying) sfStop();
        else sfStart();
      });
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) sfStop();
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) sfStop();
      }, { threshold: 0.05 }).observe(storefrontGuide);
    }

    sfSelect(0, false);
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
