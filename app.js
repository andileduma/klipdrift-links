/* Klipdrift Links & Country Club · Motion, Hotspot, Floor Plan & Tour Flow Engine */

(function () {
  "use strict";

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lenisInstance = null;

  /* 1. Lenis Smooth Scroll & GSAP ScrollTrigger Engine */
  function initMotionEngine() {
    var hasGsap = typeof window.gsap !== "undefined";
    var hasScrollTrigger = typeof window.ScrollTrigger !== "undefined";

    if (hasGsap && hasScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }

    if (!reducedMotion && typeof window.Lenis !== "undefined") {
      lenisInstance = new window.Lenis({
        lerp: 0.085,
        duration: 1.15,
        smoothWheel: true,
        easing: function (t) {
          return Math.min(1, 1.001 - Math.pow(2, -10 * t));
        }
      });

      if (hasGsap && hasScrollTrigger) {
        lenisInstance.on("scroll", window.ScrollTrigger.update);
        window.gsap.ticker.add(function (time) {
          lenisInstance.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        var raf = function (time) {
          lenisInstance.raf(time);
          window.requestAnimationFrame(raf);
        };
        window.requestAnimationFrame(raf);
      }
    }

    if (!hasGsap || reducedMotion) {
      return;
    }

    /* 01 Connect: Vertical Curtain Lift Hero */
    var heroCurtain = document.querySelector("[data-gsap='hero-curtain']");
    if (heroCurtain) {
      window.gsap.from(heroCurtain, {
        clipPath: "inset(100% 0% 0% 0%)",
        duration: 1.1,
        ease: "expo.out",
        clearProps: "clipPath"
      });
    }

    /* Global Reveal Text (Zero CSS opacity: 0 trap) */
    window.gsap.utils.toArray("[data-gsap='reveal-text']").forEach(function (elem) {
      var inHero = elem.closest(".hero");
      if (inHero) {
        window.gsap.from(elem, {
          y: 36,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          delay: 0.25,
          clearProps: "transform,opacity"
        });
      } else if (hasScrollTrigger) {
        window.gsap.from(elem, {
          scrollTrigger: {
            trigger: elem,
            start: "top 86%",
            once: true
          },
          y: 36,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform,opacity"
        });
      }
    });

    /* Global Reveal Image (Zero CSS opacity: 0 trap) */
    window.gsap.utils.toArray("[data-gsap='reveal-image']").forEach(function (elem) {
      if (hasScrollTrigger) {
        window.gsap.from(elem, {
          scrollTrigger: {
            trigger: elem,
            start: "top 86%",
            once: true
          },
          scale: 1.05,
          opacity: 0,
          duration: 1.2,
          ease: "expo.out",
          clearProps: "transform,opacity"
        });
      }
    });
  }

  /* 2. Editorial Floating Header (Hide on Scroll Down, Reveal on Scroll Up) & Mobile Drawer */
  function initHeaderAndDrawer() {
    var header = document.querySelector(".site-header");
    var lastScrollY = window.scrollY || 0;

    function onScroll() {
      if (!header) return;
      var currentY = window.scrollY || 0;
      if (currentY > 48) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }

      if (currentY > 180 && currentY > lastScrollY + 6) {
        header.classList.add("is-hidden");
      } else if (currentY < lastScrollY - 4 || currentY <= 60) {
        header.classList.remove("is-hidden");
      }
      lastScrollY = currentY;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var openBtn = document.querySelector("[data-drawer-open]");
    var closeBtn = document.querySelector("[data-drawer-close]");
    var drawer = document.getElementById("mobile-drawer");

    function setDrawer(open) {
      if (!drawer || !openBtn) return;
      drawer.hidden = !open;
      openBtn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
      if (open && closeBtn) {
        closeBtn.focus();
      } else if (!open) {
        openBtn.focus();
      }
    }

    if (openBtn && drawer) {
      openBtn.addEventListener("click", function () {
        setDrawer(true);
      });
    }
    if (closeBtn && drawer) {
      closeBtn.addEventListener("click", function () {
        setDrawer(false);
      });
    }
    if (drawer) {
      drawer.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          setDrawer(false);
        });
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !drawer.hidden) {
          setDrawer(false);
        }
      });
    }

    /* Smooth Same-Page Anchor Scrolling */
    document.querySelectorAll("a[href*='#']").forEach(function (anchor) {
      anchor.addEventListener("click", function (event) {
        var href = anchor.getAttribute("href");
        if (!href) return;
        var hashIndex = href.indexOf("#");
        if (hashIndex === -1) return;
        var pathPart = href.slice(0, hashIndex);
        var targetId = href.slice(hashIndex + 1).split("?")[0];
        if (!targetId) return;

        var currentFile = window.location.pathname.split("/").pop() || "index.html";
        var normalizedPath = pathPart.replace("./", "");
        var isSamePage = pathPart === "" || normalizedPath === currentFile || (normalizedPath === "index.html" && currentFile === "");
        if (!isSamePage) return;

        var targetEl = document.getElementById(targetId);
        if (!targetEl) return;

        event.preventDefault();
        if (lenisInstance) {
          lenisInstance.scrollTo(targetEl, { offset: -24 });
        } else {
          targetEl.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  /* 3. 3-Lane Expanding Vertical Flex-Accordion (Desktop Focus/Click Support) */
  function initFlexAccordion() {
    var lanes = document.querySelectorAll(".flex-lane");
    if (!lanes.length) return;
    lanes.forEach(function (lane) {
      lane.addEventListener("mouseenter", function () {
        lanes.forEach(function (item) {
          item.classList.remove("is-expanded");
        });
        lane.classList.add("is-expanded");
      });
      lane.addEventListener("focus", function () {
        lanes.forEach(function (item) {
          item.classList.remove("is-expanded");
        });
        lane.classList.add("is-expanded");
      });
    });
  }

  /* 4. Interactive Hotspot Showcases (Coastal Corridor & Signature Holes) */
  function initHotspots() {
    document.querySelectorAll("[data-hotspot-group]").forEach(function (group) {
      var triggers = group.querySelectorAll("[data-hotspot-id]");
      var card = group.querySelector("[data-hotspot-card]");
      var imgEl = group.querySelector("[data-hotspot-thumb]");
      var metaEl = group.querySelector("[data-hotspot-meta]");
      var titleEl = group.querySelector("[data-hotspot-title]");
      var noteEl = group.querySelector("[data-hotspot-note]");

      function activateHotspot(id) {
        var matchedTrigger = null;
        triggers.forEach(function (btn) {
          var isMatch = btn.getAttribute("data-hotspot-id") === id;
          btn.classList.toggle("is-active", isMatch);
          btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
          if (isMatch && !matchedTrigger) {
            matchedTrigger = btn;
          }
        });

        if (!matchedTrigger) return;
        if (imgEl) {
          imgEl.src = matchedTrigger.getAttribute("data-image") || imgEl.src;
          imgEl.alt = matchedTrigger.getAttribute("data-alt") || "";
        }
        if (metaEl) metaEl.textContent = matchedTrigger.getAttribute("data-meta") || "";
        if (titleEl) titleEl.textContent = matchedTrigger.getAttribute("data-title") || "";
        if (noteEl) noteEl.textContent = matchedTrigger.getAttribute("data-note") || "";

        if (card && typeof window.gsap !== "undefined" && !reducedMotion) {
          window.gsap.fromTo(
            card,
            { y: 10, opacity: 0.72 },
            { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", clearProps: "transform,opacity" }
          );
        }
      }

      triggers.forEach(function (btn) {
        btn.addEventListener("click", function () {
          activateHotspot(btn.getAttribute("data-hotspot-id"));
        });
      });
    });
  }

  /* 5. Centered Minimal Numbered FAQ Accordions */
  function initAccordions() {
    document.querySelectorAll("[data-accordion]").forEach(function (accordion) {
      var items = accordion.querySelectorAll(".faq-item");
      items.forEach(function (item) {
        var trigger = item.querySelector(".faq-trigger");
        if (!trigger) return;
        trigger.addEventListener("click", function () {
          var willOpen = !item.classList.contains("is-open");
          items.forEach(function (other) {
            other.classList.remove("is-open");
            var otherBtn = other.querySelector(".faq-trigger");
            if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
          });
          if (willOpen) {
            item.classList.add("is-open");
            trigger.setAttribute("aria-expanded", "true");
          }
        });
      });
    });
  }

  /* 6. Residences R-32 Interactive 3-Collection CAD Floor Plan Switcher */
  function initFloorPlanSwitcher() {
    var stage = document.getElementById("floor-plans");
    if (!stage) return;

    var tabs = stage.querySelectorAll("[data-plan-tab]");
    var panels = stage.querySelectorAll("[data-plan-panel]");
    var selectorCards = document.querySelectorAll("[data-select-collection]");

    function activatePlan(planId, shouldScroll) {
      var found = false;
      tabs.forEach(function (tab) {
        var active = tab.getAttribute("data-plan-tab") === planId;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
        if (active) found = true;
      });
      if (!found) return;

      panels.forEach(function (panel) {
        var active = panel.getAttribute("data-plan-panel") === planId;
        panel.hidden = !active;
        if (active && typeof window.gsap !== "undefined" && !reducedMotion) {
          var plate = panel.querySelector(".cad-plate");
          if (plate) {
            window.gsap.fromTo(
              plate,
              { scale: 0.985, opacity: 0.78 },
              { scale: 1, opacity: 1, duration: 0.55, ease: "power3.out", clearProps: "transform,opacity" }
            );
          }
        }
      });

      selectorCards.forEach(function (card) {
        var active = card.getAttribute("data-select-collection") === planId;
        card.classList.toggle("arch-card--selected", active);
      });

      if (shouldScroll) {
        if (lenisInstance) {
          lenisInstance.scrollTo(stage, { offset: -24 });
        } else {
          stage.scrollIntoView({ behavior: "smooth" });
        }
      }
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        activatePlan(tab.getAttribute("data-plan-tab"), false);
      });
    });

    selectorCards.forEach(function (card) {
      card.addEventListener("click", function () {
        activatePlan(card.getAttribute("data-select-collection"), true);
      });
    });

    /* Deep link hash support (#fairway-ridge, #links-hollow, #clubhouse-mews) */
    var rawHash = (window.location.hash || "").replace("#", "").split("?")[0];
    if (rawHash === "fairway-ridge" || rawHash === "links-hollow" || rawHash === "clubhouse-mews") {
      activatePlan(rawHash, false);
    }
  }

  /* 7. 4-Step One-Question-at-a-Time Private Course & Estate Tour Flow */
  function initTourFlow() {
    var form = document.getElementById("tour-flow-form");
    if (!form) return;

    var steps = Array.prototype.slice.call(form.querySelectorAll("[data-tour-step]"));
    var progressLabel = document.getElementById("tour-progress-label");
    var progressFill = document.getElementById("tour-progress-fill");
    var backBtn = document.getElementById("tour-back-btn");
    var nextBtn = document.getElementById("tour-next-btn");
    var submitBtn = document.getElementById("tour-submit-btn");
    var errorEl = document.getElementById("tour-error");
    var formShell = document.getElementById("tour-flow-shell");
    var confirmationEl = document.getElementById("tour-confirmation");
    var confirmHeading = document.getElementById("tour-confirm-heading");
    var confirmMessage = document.getElementById("tour-confirm-message");
    var confirmExtra = document.getElementById("tour-confirm-extra");

    var state = {
      stepIndex: 0,
      journey: "",
      visitStyle: "",
      timing: ""
    };

    var confirmations = {
      "golf-living": {
        heading: "Your Private Gate Pass Is Being Prepared",
        message: "Your visit request has been assigned to the Klipdrift Accredited On Site Sales Desk alongside our Director of Golf. You will receive a personal written confirmation shortly with your tee window, cart route, and private gatehouse code."
      },
      "family-nature": {
        heading: "Your Private Gate Pass Is Being Prepared",
        message: "Your visit request has been assigned to the Klipdrift Accredited On Site Sales Desk for a tailored family and estuary walkthrough. You will receive a personal written confirmation shortly with your clubhouse coffee table, trail route, and gatehouse code."
      },
      "fairway-home": {
        heading: "Your Private Gate Pass Is Being Prepared",
        message: "Your visit request has been assigned to the Klipdrift Accredited On Site Sales Desk to prepare your private villa viewing. You will receive a personal written confirmation shortly with your cart tour time, residence portfolio, and gatehouse code."
      },
      "vacant-stand": {
        heading: "Your Private Gate Pass Is Being Prepared",
        message: "Your visit request has been assigned to the Klipdrift Accredited On Site Sales Desk alongside our Architectural & Stand Advisor. You will receive a personal written confirmation shortly with your stand walk, printed house plans, and gatehouse code."
      }
    };

    var golfAccompaniedNote = "Because you selected a course tour or accompanied nine holes, our Director of Golf will join the Klipdrift Accredited On Site Sales Desk to welcome you personally.";

    function getJourneyParam() {
      var searchParams = new URLSearchParams(window.location.search || "");
      var fromSearch = searchParams.get("journey");
      if (fromSearch) return fromSearch;

      var hash = window.location.hash || "";
      var qIndex = hash.indexOf("?");
      if (qIndex !== -1) {
        var hashParams = new URLSearchParams(hash.slice(qIndex + 1));
        var fromHash = hashParams.get("journey");
        if (fromHash) return fromHash;
      }
      return "";
    }

    function currentKeyForStep(index) {
      if (index === 0) return "journey";
      if (index === 1) return "visitStyle";
      if (index === 2) return "timing";
      return "contact";
    }

    function renderStep(animate) {
      var total = steps.length;
      steps.forEach(function (stepEl, idx) {
        stepEl.hidden = idx !== state.stepIndex;
      });

      var activeEl = steps[state.stepIndex];
      if (animate && activeEl && typeof window.gsap !== "undefined" && !reducedMotion) {
        window.gsap.fromTo(
          activeEl,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35, ease: "power3.out", clearProps: "transform,opacity" }
        );
      }

      if (progressLabel) {
        progressLabel.textContent = "Question " + (state.stepIndex + 1) + " of " + total;
      }
      if (progressFill) {
        progressFill.style.width = ((state.stepIndex + 1) / total) * 100 + "%";
      }
      if (backBtn) {
        backBtn.hidden = state.stepIndex === 0;
      }

      var isFinal = state.stepIndex === total - 1;
      if (nextBtn) {
        nextBtn.hidden = isFinal;
        var key = currentKeyForStep(state.stepIndex);
        nextBtn.disabled = !state[key];
      }
      if (submitBtn) {
        submitBtn.hidden = !isFinal;
      }
      if (errorEl) {
        errorEl.hidden = true;
        errorEl.textContent = "";
      }
    }

    /* Wire Option Buttons */
    form.querySelectorAll("[data-option-field]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var field = btn.getAttribute("data-option-field");
        var val = btn.getAttribute("data-option-value");
        state[field] = val;

        form.querySelectorAll("[data-option-field='" + field + "']").forEach(function (sibling) {
          var selected = sibling === btn;
          sibling.classList.toggle("is-selected", selected);
          sibling.setAttribute("aria-pressed", selected ? "true" : "false");
        });

        if (nextBtn) {
          nextBtn.disabled = false;
        }
        if (errorEl) {
          errorEl.hidden = true;
        }
      });
    });

    if (backBtn) {
      backBtn.addEventListener("click", function () {
        if (state.stepIndex > 0) {
          state.stepIndex -= 1;
          renderStep(true);
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        var key = currentKeyForStep(state.stepIndex);
        if (!state[key]) {
          if (errorEl) {
            errorEl.textContent = "Please choose one option to continue.";
            errorEl.hidden = false;
          }
          return;
        }
        if (state.stepIndex < steps.length - 1) {
          state.stepIndex += 1;
          renderStep(true);
        }
      });
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var nameInput = document.getElementById("tour-full-name");
      var contactInput = document.getElementById("tour-contact-channel");
      var fullName = nameInput ? nameInput.value.trim() : "";
      var contactChannel = contactInput ? contactInput.value.trim() : "";

      if (!fullName || !contactChannel) {
        if (errorEl) {
          errorEl.textContent = "Please enter your full name and preferred mobile, WhatsApp, or email contact.";
          errorEl.hidden = false;
        }
        return;
      }

      var chosenJourney = state.journey && confirmations[state.journey] ? state.journey : "golf-living";
      var payload = confirmations[chosenJourney];

      if (confirmHeading) confirmHeading.textContent = payload.heading;
      if (confirmMessage) confirmMessage.textContent = payload.message;

      var needsGolfNote = (state.visitStyle === "cart-tour" || state.visitStyle === "accompanied-nine") && chosenJourney !== "golf-living";
      if (confirmExtra) {
        confirmExtra.textContent = needsGolfNote ? golfAccompaniedNote : "";
        confirmExtra.hidden = !needsGolfNote;
      }

      if (formShell) formShell.hidden = true;
      if (confirmationEl) {
        confirmationEl.hidden = false;
        if (typeof window.gsap !== "undefined" && !reducedMotion) {
          window.gsap.fromTo(
            confirmationEl,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.35, ease: "power3.out", clearProps: "transform,opacity" }
          );
        }
      }
    });

    /* Dual ?journey= Prefill (Search + Hash) */
    var prefillJourney = getJourneyParam();
    if (prefillJourney && confirmations[prefillJourney]) {
      var matchedBtn = form.querySelector("[data-option-field='journey'][data-option-value='" + prefillJourney + "']");
      if (matchedBtn) {
        state.journey = prefillJourney;
        matchedBtn.classList.add("is-selected");
        matchedBtn.setAttribute("aria-pressed", "true");
      }
    }

    renderStep(false);
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMotionEngine();
    initHeaderAndDrawer();
    initFlexAccordion();
    initHotspots();
    initAccordions();
    initFloorPlanSwitcher();
    initTourFlow();
  });
})();
