(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var portrait = document.querySelector(".portrait");
  var frame = document.querySelector(".portrait-frame");

  if (portrait && frame) {
    [
      ["Java", "tech-float-java"],
      ["Spring Boot", "tech-float-spring"],
      ["AWS · Cloud", "tech-float-cloud"]
    ].forEach(function (item) {
      var badge = document.createElement("span");
      badge.className = "tech-float " + item[1];
      badge.textContent = item[0];
      badge.setAttribute("aria-hidden", "true");
      portrait.appendChild(badge);
    });
  }

  if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    return;
  }

  if (portrait && frame) {
    portrait.addEventListener("pointermove", function (event) {
      var bounds = portrait.getBoundingClientRect();
      var x = (event.clientX - bounds.left) / bounds.width - 0.5;
      var y = (event.clientY - bounds.top) / bounds.height - 0.5;
      frame.style.setProperty("--portrait-y", (x * 13).toFixed(2) + "deg");
      frame.style.setProperty("--portrait-x", (y * -11).toFixed(2) + "deg");
    });
    portrait.addEventListener("pointerleave", function () {
      frame.style.setProperty("--portrait-y", "0deg");
      frame.style.setProperty("--portrait-x", "0deg");
    });
  }

  document.querySelectorAll(".skill-grid article, .job, .project-list a, .contact-list a").forEach(function (card) {
    card.addEventListener("pointermove", function (event) {
      var bounds = card.getBoundingClientRect();
      var x = (event.clientX - bounds.left) / bounds.width - 0.5;
      var y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty("--tilt-x", (y * -5).toFixed(2) + "deg");
      card.style.setProperty("--tilt-y", (x * 5).toFixed(2) + "deg");
    });
    card.addEventListener("pointerleave", function () {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
})();
