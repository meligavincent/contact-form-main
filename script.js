const form = document.querySelector("#contact-form");
const successToast = document.querySelector("#success-toast");

const fields = {
  firstName: {
    input: document.querySelector("#first-name"),
    error: document.querySelector("#first-name-error"),
    validate(input) {
      return input.value.trim() === "" ? "This field is required" : "";
    },
  },

  lastName: {
    input: document.querySelector("#last-name"),
    error: document.querySelector("#last-name-error"),
    validate(input) {
      return input.value.trim() === "" ? "This field is required" : "";
    },
  },

  email: {
    input: document.querySelector("#email-address"),
    error: document.querySelector("#email-address-error"),
    validate(input) {
      input.value = input.value.trim();

      if (input.value === "") {
        return "This field is required";
      }

      if (!input.validity.valid) {
        return "Please enter a valid email address";
      }

      return "";
    },
  },

  message: {
    input: document.querySelector("#message"),
    error: document.querySelector("#message-error"),
    validate(input) {
      return input.value.trim() === "" ? "This field is required" : "";
    },
  },

  consent: {
    input: document.querySelector("#consent"),
    error: document.querySelector("#consent-error"),
    validate(input) {
      return input.checked
        ? ""
        : "To submit this form, please consent to being contacted";
    },
  },
};

const queryTypeRadios = Array.from(
  document.querySelectorAll('input[name="queryType"]')
);

const queryTypeError = document.querySelector("#query-type-error");
const queryTypeFieldset = queryTypeError.closest(".form-field");

function setFieldState(input, errorElement, message) {
  const field = input.closest(".form-field");
  const isInvalid = message !== "";

  if (isInvalid) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }

  errorElement.hidden = !isInvalid;
  errorElement.textContent = message;

  if (field) {
    field.classList.toggle("is-invalid", isInvalid);
  }

  return !isInvalid;
}

function validateField(field) {
  const message = field.validate(field.input);
  return setFieldState(field.input, field.error, message);
}

function validateQueryType() {
  const hasSelectedQueryType = queryTypeRadios.some((radio) => radio.checked);
  const message = hasSelectedQueryType ? "" : "Please select a query type";
  const isInvalid = message !== "";

  queryTypeRadios.forEach((radio) => {
    if (isInvalid) {
      radio.setAttribute("aria-invalid", "true");
    } else {
      radio.removeAttribute("aria-invalid");
    }
  });

  queryTypeError.hidden = !isInvalid;
  queryTypeError.textContent = message;
  queryTypeFieldset.classList.toggle("is-invalid", isInvalid);

  return !isInvalid;
}

function validateForm() {
  const fieldResults = Object.values(fields).map(validateField);
  const queryTypeResult = validateQueryType();

  return [...fieldResults, queryTypeResult].every(Boolean);
}

function clearValidationState() {
  Object.values(fields).forEach(({ input, error }) => {
    input.removeAttribute("aria-invalid");
    error.hidden = true;
    input.closest(".form-field")?.classList.remove("is-invalid");
  });

  queryTypeRadios.forEach((radio) => {
    radio.removeAttribute("aria-invalid");
  });

  queryTypeError.hidden = true;
  queryTypeFieldset.classList.remove("is-invalid");
}

function focusFirstInvalidField() {
  const firstInvalidInput = form.querySelector('[aria-invalid="true"]');

  if (firstInvalidInput) {
    firstInvalidInput.focus();
  }
}

function showSuccessMessage() {
  successToast.hidden = false;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  successToast.scrollIntoView({
    block: "start",
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });

  successToast.focus({ preventScroll: true });
}

function hideSuccessMessage() {
  successToast.hidden = true;
}

Object.values(fields).forEach((field) => {
  field.input.addEventListener("blur", () => {
    validateField(field);
  });

  field.input.addEventListener("input", () => {
    const parentField = field.input.closest(".form-field");

    if (parentField?.classList.contains("is-invalid")) {
      validateField(field);
    }

    hideSuccessMessage();
  });

  field.input.addEventListener("change", () => {
    validateField(field);
    hideSuccessMessage();
  });
});

queryTypeRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    validateQueryType();
    hideSuccessMessage();
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const isValid = validateForm();

  if (!isValid) {
    hideSuccessMessage();
    focusFirstInvalidField();
    return;
  }

  form.reset();
  clearValidationState();
  showSuccessMessage();
});
