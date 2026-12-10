(() => {
  const demo = document.querySelector("[data-solwr-demo]");
  const fallback = document.querySelector("[data-demo-fallback]");
  const steps = demo.querySelectorAll("[data-demo-step]");
  const panels = demo.querySelectorAll("[data-demo-panel]");
  const openButton = demo.querySelector("[data-demo-open]");
  const backButton = demo.querySelector("[data-demo-back]");
  const restartButton = demo.querySelector("[data-demo-restart]");
  const form = demo.querySelector("[data-demo-form]");
  const titleField = demo.querySelector("#demo-tittel");
  const descriptionField = demo.querySelector("#demo-beskrivelse");
  const urgencyField = demo.querySelector("#demo-hastegrad");
  const receiptTitle = demo.querySelector("#demo-lagret-tittel");
  const receiptDescription = demo.querySelector("#demo-lagret-beskrivelse");
  const receiptUrgency = demo.querySelector("#demo-lagret-hastegrad");
  const confirmation = demo.querySelector("[data-demo-confirmation]");
  const requiredTextFields = [
    { field: titleField, message: "Skriv en tittel på saken." },
    { field: descriptionField, message: "Skriv en kort beskrivelse av problemet." },
  ];

  function showStep(name, focusTarget) {
    for (const panel of panels) {
      panel.hidden = panel.dataset.demoPanel !== name;
    }

    for (const step of steps) {
      if (step.dataset.demoStep === name) {
        step.setAttribute("aria-current", "step");
      } else {
        step.removeAttribute("aria-current");
      }
    }

    focusTarget.focus();
  }

  openButton.addEventListener("click", () => showStep("edit", titleField));
  backButton.addEventListener("click", () => showStep("chat", openButton));

  for (const { field } of requiredTextFields) {
    field.addEventListener("input", () => field.setCustomValidity(""));
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    for (const { field, message } of requiredTextFields) {
      field.setCustomValidity(field.value.trim() ? "" : message);
    }

    if (!form.reportValidity()) {
      return;
    }

    receiptTitle.textContent = titleField.value.trim();
    receiptDescription.textContent = descriptionField.value.trim();
    receiptUrgency.textContent = urgencyField.selectedOptions[0].label;
    showStep("receipt", confirmation);
  });

  restartButton.addEventListener("click", () => {
    form.reset();
    showStep("chat", openButton);
  });

  demo.hidden = false;
  fallback.hidden = true;
})();
