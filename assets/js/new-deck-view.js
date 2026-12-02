import { fetchedDecks } from "./decks.js";
import { addDeck } from "./api.js";

const form = document.querySelector("#new-deck-form");
const submitBtn = form.querySelector('button[type="submit"]');
const textarea = form.querySelector('textarea[name="json"]');
const errorModal = document.querySelector("#error-modal");
const errorCloseBtn = errorModal.querySelector(".modal__close");
const errorMessageEl = errorModal.querySelector(".modal__error");
const HEX_DIGITS = /^[0-9a-fA-F]{6}$/;

/**
 * Normalizes a selected color to a supported hex value.
 * @param {string} color - Requested color.
 * @returns {string} A six-digit hex color.
 */
function normalizeColor(color) {
  if (!color) return "#64d583";
  const hex = color.startsWith("#") ? color.slice(1) : color;
  return HEX_DIGITS.test(hex) ? "#" + hex.toLowerCase() : "#64d583";
}

/**
 * Validates a new deck name.
 * @param {unknown} name - Candidate name.
 * @returns {string|null} The name if valid, otherwise null.
 */
function validateName(name) {
  return typeof name === "string" && name.length >= 2 && name.length <= 80
    ? name
    : null;
}

/**
 * Parses JSON entered in the new deck form.
 * @param {string} jsonString - Text from the form.
 * @returns {any|null} Parsed data or null for invalid JSON.
 */
function parseJSON(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    return null;
  }
}

/**
 * Displays an error message in the modal.
 * @param {unknown} message - Error to display.
 * @returns {void}
 */
export function showError(message) {
  errorMessageEl.textContent = message;
  errorModal.classList.add("modal_visible");
  errorCloseBtn.focus();
}

errorCloseBtn.addEventListener("click", () => {
  errorModal.classList.remove("modal_visible");
  submitBtn.focus();
});

/**
 * Enables the new deck submit button when its view opens.
 * @returns {void}
 */
export function disableSubmitBtn() {
  submitBtn.disabled = false;
}

form.addEventListener("submit", (evt) => {
  evt.preventDefault();
  const formValues = Object.fromEntries(new FormData(form).entries());
  const jsonData = parseJSON(textarea.value);

  if (jsonData === null || typeof jsonData !== "object" || Array.isArray(jsonData)) {
    showError("Enter valid deck JSON.");
    return;
  }
  if (validateName(jsonData.name) === null) {
    showError("Deck name must be a string between 2 and 80 characters.");
    return;
  }
  if (!Array.isArray(jsonData.cards)) {
    showError("Deck cards must be an array.");
    return;
  }

  const colorValue = normalizeColor(formValues.color);
  if (typeof jsonData.color === "string" && jsonData.color.toLowerCase() !== colorValue) {
    showError("The JSON color must match the selected deck color.");
    return;
  }

  submitBtn.disabled = true;
  addDeck({ color: colorValue, name: jsonData.name, cards: jsonData.cards })
    .then((newDeck) => {
      fetchedDecks.push(newDeck);
      window.location.hash = "deck/" + newDeck._id;
    })
    .catch(showError)
    .finally(() => {
      submitBtn.disabled = false;
    });
});
