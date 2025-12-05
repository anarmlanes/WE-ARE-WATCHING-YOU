// Go to step
function goToStep(n) {
  document.querySelectorAll(".overlay").forEach(o =>
    o.classList.remove("active")
  );
  document.getElementById("step" + n).classList.add("active");
  triggerRandomGlitch();
}

// Toggle selection
function toggleSelectable(el) {
  el.classList.toggle("selected");
}

// Single selection
function selectSingleOption(el, containerSelector) {
  const container = document.querySelector(containerSelector);
  container.querySelectorAll(".option-card").forEach(opt =>
    opt.classList.remove("selected")
  );
  el.classList.add("selected");
}

// REQUIRE SELECTION BEFORE NEXT
function requireSelection(selector, nextStep) {
  const selected = document.querySelectorAll(selector);

  if (selected.length === 0) {

    // Shake button
    const activeStep = document.querySelector(".overlay.active");
    const nextBtn = activeStep.querySelector(".btn.primary");
    if (nextBtn) {
      nextBtn.classList.add("shake");
      setTimeout(() => nextBtn.classList.remove("shake"), 260);
    }

    // Alert for missing selection
    showAlertSelect();

    // Glitch effect
    const glitchTargets = activeStep.querySelectorAll(".glitchy");
    if (glitchTargets.length) {
      const random = glitchTargets[Math.floor(Math.random() * glitchTargets.length)];
      glitchNow(random);
    }

    return;
  }

  goToStep(nextStep);
}

// BACK BLOCKED
document.querySelectorAll(".block-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.add("shake");
    setTimeout(() => btn.classList.remove("shake"), 260);
    showAlertBack();
  });
});

// GLITCH NOW
function glitchNow(el) {
  el.classList.add("glitch");
  setTimeout(() => el.classList.remove("glitch"), 180);
}

// RANDOM GLITCH LOOP
function triggerRandomGlitch() {
  const items = document.querySelectorAll(".glitchy");
  if (!items.length) return;

  const el = items[Math.floor(Math.random() * items.length)];

  setTimeout(() => {
    glitchNow(el);
    triggerRandomGlitch();
  }, 4000 + Math.random() * 3000);
}

/* -----------------------------
   TWO SEPARATE ALERTS
----------------------------- */

function showAlertBack() {
  const alertBox = document.getElementById("alertBack");
  alertBox.classList.add("show");
  alertBox.classList.add("glitch");
  setTimeout(() => alertBox.classList.remove("glitch"), 250);
  setTimeout(() => alertBox.classList.remove("show"), 2600);
}

function showAlertSelect() {
  const alertBox = document.getElementById("alertSelect");
  alertBox.classList.add("show");
  alertBox.classList.add("glitch");
  setTimeout(() => alertBox.classList.remove("glitch"), 250);
  setTimeout(() => alertBox.classList.remove("show"), 2600);
}

// END FLOW
function endFlow() {
  goToStep(1);
}

// Start glitch cycle
triggerRandomGlitch();

function endFlow() {
  document.querySelectorAll('.overlay').forEach(o => o.style.display = 'none');
}
