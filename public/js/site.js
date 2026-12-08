(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nodes = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (!nodes.length || reduce || !("IntersectionObserver" in window)) {
    return;
  }

  nodes.forEach(function (el) {
    el.style.opacity = "0";
  });

  function show(el, index) {
    if (el.dataset.revealed === "true") {
      return;
    }
    el.dataset.revealed = "true";

    var animation = el.animate(
      [
        { opacity: 0, transform: "translateY(20px)" },
        { opacity: 1, transform: "translateY(0)" }
      ],
      {
        duration: 700,
        delay: (index % 3) * 70,
        easing: "cubic-bezier(.16,1,.3,1)",
        fill: "both"
      }
    );

    animation.finished
      .then(function () {
        el.style.opacity = "";
        animation.cancel();
      })
      .catch(function () {
        el.style.opacity = "";
      });
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          show(entry.target, nodes.indexOf(entry.target));
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
  );

  nodes.forEach(function (el) {
    observer.observe(el);
  });

  // If anything prevents the observer from firing, content must never stay hidden.
  window.setTimeout(function () {
    nodes.forEach(function (el) {
      el.style.opacity = "";
    });
  }, 3500);
})();
