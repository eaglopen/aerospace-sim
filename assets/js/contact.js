/* ============================================================
   CONTACT PAGE INTERACTIONS
   - Inline form validation with friendly messages
   - Live character counter for the message field
   - Simulated submit with success feedback (no backend yet)
   - Collaboration cards pre-select the matching form topic
   - FAQ accordion: only one item open at a time
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("eaglopen-contact-form");

  // ===== FORM VALIDATION =====
  if (form) {
    const successBox = form.querySelector(".contact-form-success");
    const submitBtn = form.querySelector(".contact-submit-btn");
    const submitLabel = form.querySelector(".contact-submit-label");

    const setFieldError = (input, message) => {
      const field = input.closest(".contact-field");
      if (!field) return;
      const errorEl = field.querySelector(".contact-field-error");
      field.classList.toggle("has-error", Boolean(message));
      input.setAttribute("aria-invalid", message ? "true" : "false");
      if (errorEl) errorEl.textContent = message || "";
    };

    const validateInput = (input) => {
      const value = input.value.trim();

      if (input.hasAttribute("required") && !value) {
        setFieldError(
          input,
          input.tagName === "SELECT"
            ? "Please choose a topic so we can route your message."
            : "This field helps us respond — please fill it in."
        );
        return false;
      }

      if (input.type === "email" && value) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value)) {
          setFieldError(input, "That email doesn't look right — please double-check it.");
          return false;
        }
      }

      setFieldError(input, "");
      return true;
    };

    const validatedInputs = form.querySelectorAll("input[required], select[required], textarea[required], input[type='email']");

    validatedInputs.forEach((input) => {
      input.addEventListener("blur", () => validateInput(input));
      input.addEventListener("input", () => {
        const field = input.closest(".contact-field");
        if (field?.classList.contains("has-error")) validateInput(input);
      });
      if (input.tagName === "SELECT") {
        input.addEventListener("change", () => validateInput(input));
      }
    });

    // ===== CHARACTER COUNTER =====
    const messageField = form.querySelector("#cf-message");
    const charCount = form.querySelector(".contact-char-count");

    if (messageField && charCount) {
      const maxLength = messageField.getAttribute("maxlength") || 2000;
      const updateCount = () => {
        charCount.textContent = `${messageField.value.length} / ${maxLength}`;
      };
      messageField.addEventListener("input", updateCount);
      updateCount();
    }

    // ===== SUBMIT HANDLING (simulated until a backend exists) =====
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      let firstInvalid = null;
      validatedInputs.forEach((input) => {
        const valid = validateInput(input);
        if (!valid && !firstInvalid) firstInvalid = input;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      // Simulate a brief sending state for refined feedback.
      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = "Sending…";

      window.setTimeout(() => {
        form.reset();
        if (charCount) charCount.textContent = "0 / 2000";
        if (submitBtn) submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = "Send Message";
        if (successBox) {
          successBox.hidden = false;
          successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }, 900);
    });

    // Hide the success message once the visitor starts a new message.
    form.addEventListener("input", () => {
      if (successBox && !successBox.hidden) successBox.hidden = true;
    });
  }

  // ===== COLLABORATION CARDS PRE-SELECT FORM TOPIC =====
  const topicSelect = document.getElementById("cf-topic");
  document.querySelectorAll(".contact-collab-card[data-topic]").forEach((card) => {
    card.addEventListener("click", () => {
      if (!topicSelect) return;
      const topic = card.dataset.topic;
      const hasOption = Array.from(topicSelect.options).some((opt) => opt.value === topic);
      if (hasOption) {
        topicSelect.value = topic;
        topicSelect.dispatchEvent(new Event("change"));
      }
    });
  });

  // ===== FAQ: ONE ITEM OPEN AT A TIME =====
  const faqItems = document.querySelectorAll(".contact-faq-item");
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item && other.open) other.open = false;
      });
    });
  });
});

// FABLE 5: I FINISHED THIS FILE
