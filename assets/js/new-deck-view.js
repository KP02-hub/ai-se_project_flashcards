import { decks } from "./decks.js";

const form = document.querySelector("#new-deck-form");
const submitBtn = form.querySelector('button[type="submit"]');
const textarea = form.querySelector('textarea[name="json"]');
const errorModal = document.querySelector("#error-modal");
const errorCloseBtn = errorModal.querySelector(".modal__close");
const errorMessageEl = errorModal.querySelector(".modal__error");
const HEX_DIGITS = /^[0-9a-fA-F]{6}$/;

function slugify(str) {
  return str.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function normalizeColor(color) {
  if (!color) return "#64d583";
  const hex = color.startsWith("#") ? color.slice(1) : color;
  return HEX_DIGITS.test(hex) ? "#" + hex.toLowerCase() : "#64d583";
}

function validateName(name) {
  return typeof name === "string" && name.length >= 2 && name.length <= 80
    ? name
    : null;
}

function parseJSON(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    return null;
  }
}

function showError(message) {
  errorMessageEl.textContent = message;
  errorModal.classList.add("modal_visible");
  errorCloseBtn.focus();
}

errorCloseBtn.addEventListener("click", () => {
  errorModal.classList.remove("modal_visible");
  submitBtn.focus();
});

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

  const id = slugify(jsonData.name) + "-" + Date.now();
  decks.push({ id, color: colorValue, name: jsonData.name, cards: jsonData.cards });
  window.location.hash = "deck/" + id;
});
