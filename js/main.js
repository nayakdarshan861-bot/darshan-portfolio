/* =========================================================
   Darshan Kannal - Student Portfolio Scripts
   Uses jQuery + Vanilla JavaScript.
   Strictly preserves normal mouse-wheel, touchpad, keyboard,
   and touch scrolling across all pages.
   ========================================================= */

(function ($) {
  "use strict";

  var VISITOR_STORAGE_KEY = "darshan_portfolio_visitor_entries_v1";

  $(document).ready(function () {
    // 1. Dynamic Footer Year
    $("#currentYear").text(new Date().getFullYear());

    // 2. Responsive Mobile Navigation Menu Toggle
    var $navToggle = $("#navToggle");
    var $primaryNav = $("#primaryNav");

    $navToggle.on("click", function () {
      var isOpen = $primaryNav.hasClass("is-open");
      $primaryNav.toggleClass("is-open");
      $navToggle.attr("aria-expanded", String(!isOpen));
    });

    // Close mobile menu when a link is clicked
    $primaryNav.find("a").on("click", function () {
      if ($primaryNav.hasClass("is-open")) {
        $primaryNav.removeClass("is-open");
        $navToggle.attr("aria-expanded", "false");
      }
    });

    // 3. Back to Top Button (standard user-initiated click only)
    $("#backToTop").on("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // 4. Animate Skill Progress Bars on skills.html
    $(".progress-fill").each(function () {
      var target = $(this).data("level") || 0;
      $(this).css("width", target + "%");
    });

    // 5. Non-blocking Reveal Animation (IntersectionObserver with fallback)
    var revealEls = document.querySelectorAll(".reveal-item");
    if (revealEls.length > 0) {
      if ("IntersectionObserver" in window) {
        var observer = new IntersectionObserver(
          function (entries, obs) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.08 }
        );
        revealEls.forEach(function (el) {
          observer.observe(el);
        });
      } else {
        revealEls.forEach(function (el) {
          el.classList.add("is-visible");
        });
      }
    }

    // 6. Category Filtering (Projects & Skills pages)
    $(".filter-btn").on("click", function () {
      var $btn = $(this);
      var filter = $btn.data("filter");
      var targetSelector = $btn.data("target");

      $btn.siblings(".filter-btn").removeClass("active");
      $btn.addClass("active");

      var $items = $(targetSelector);
      if (filter === "all") {
        $items.stop(true, true).fadeIn(220);
      } else {
        $items.each(function () {
          var category = $(this).data("category") || "";
          if (category.split(" ").indexOf(filter) !== -1) {
            $(this).stop(true, true).fadeIn(220);
          } else {
            $(this).stop(true, true).fadeOut(180);
          }
        });
      }
    });

    // 7. Print / Save as PDF Button (Resume Page)
    $("#printResumeBtn").on("click", function () {
      window.print();
    });

    // 8. Visitor Details Page (localStorage Guestbook)
    if ($("#visitorForm").length) {
      renderVisitorEntries();

      $("#visitorForm").on("submit", function (e) {
        e.preventDefault();
        var name = $.trim($("#visitorName").val());
        var email = $.trim($("#visitorEmail").val());
        var message = $.trim($("#visitorMessage").val());
        var $status = $("#visitorStatus");

        if (!name || !email || !message) {
          $status
            .removeClass("success")
            .addClass("error")
            .text("Please fill in your Name, Email, and Message before submitting.")
            .show();
          return;
        }

        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
          $status
            .removeClass("success")
            .addClass("error")
            .text("Please enter a valid email address.")
            .show();
          return;
        }

        var entries = loadVisitorEntries();
        entries.unshift({
          name: name,
          email: email,
          message: message,
          submittedAt: new Date().toLocaleString()
        });
        saveVisitorEntries(entries);

        $("#visitorForm")[0].reset();
        $status
          .removeClass("error")
          .addClass("success")
          .text("Thank you! Your details have been saved in this browser using localStorage.")
          .show();

        renderVisitorEntries();
      });

      $("#clearEntriesBtn").on("click", function () {
        var entries = loadVisitorEntries();
        if (entries.length === 0) {
          return;
        }
        try {
          localStorage.removeItem(VISITOR_STORAGE_KEY);
        } catch (err) {
          // Ignore storage errors in restricted environments
        }
        $("#visitorStatus")
          .removeClass("error")
          .addClass("success")
          .text("All saved visitor entries have been cleared.")
          .show();
        renderVisitorEntries();
      });
    }

    // 9. Contact Page Client-side Form Feedback
    if ($("#contactForm").length) {
      $("#contactForm").on("submit", function (e) {
        e.preventDefault();
        var name = $.trim($("#contactName").val());
        var email = $.trim($("#contactEmail").val());
        var message = $.trim($("#contactMessage").val());
        var $status = $("#contactStatus");

        if (!name || !email || !message) {
          $status
            .removeClass("success")
            .addClass("error")
            .text("Please complete all required fields.")
            .show();
          return;
        }

        $("#contactForm")[0].reset();
        $status
          .removeClass("error")
          .addClass("success")
          .text("Demo form validated! This static site has no backend—please replace placeholder contact details to receive real emails.")
          .show();
      });
    }
  });

  function loadVisitorEntries() {
    try {
      var raw = localStorage.getItem(VISITOR_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      return [];
    }
  }

  function saveVisitorEntries(entries) {
    try {
      localStorage.setItem(VISITOR_STORAGE_KEY, JSON.stringify(entries));
    } catch (err) {
      // Fail gracefully if storage is unavailable
    }
  }

  function escapeHtml(text) {
    return $("<div>").text(text).html();
  }

  function renderVisitorEntries() {
    var entries = loadVisitorEntries();
    var $list = $("#visitorEntriesList");
    var $count = $("#entryCount");
    $count.text(entries.length + (entries.length === 1 ? " Entry" : " Entries"));

    if (entries.length === 0) {
      $list.html(
        '<div class="empty-state">' +
          '<p>No visitor entries yet. Submit the form above to add your message.</p>' +
        '</div>'
      );
      return;
    }

    var html = entries
      .map(function (entry) {
        return (
          '<article class="entry-card">' +
            '<div class="entry-meta">' +
              '<span class="entry-name">' + escapeHtml(entry.name) + '</span>' +
              '<span>' + escapeHtml(entry.submittedAt || "") + '</span>' +
            '</div>' +
            '<div style="font-size:0.86rem;color:#526158;margin-bottom:0.45rem;">' +
              escapeHtml(entry.email) +
            '</div>' +
            '<p style="margin:0;color:#1c2821;">' + escapeHtml(entry.message) + '</p>' +
          '</article>'
        );
      })
      .join("");

    $list.html(html);
  }
})(jQuery);
