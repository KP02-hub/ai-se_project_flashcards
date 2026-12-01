import { decks } from "./decks.js";

const form = document.querySelector("#new-deck-form");
const submitBtn = form.querySelector('button[type="submit"]');
const textarea = form.querySelector('textarea[name="json"]');
const HEX_DIGITS = /^[0-9a-fA-F]{6}$/;

function slugify(str) {
  return str.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function normalizeColor(color) {
  if (!color) return "#64d583";
  const hex = color.startsWith("#") ? color.slice(1) : color;
  return HEX_DIGITS.test(hex) ? "#" + hex.toLowerCase() : "#64d583";
}

export function disableSubmitBtn() {
  submitBtn.disabled = false;
}

form.addEventListener("submit", (evt) => {
  evt.preventDefault();
  const formValues = Object.fromEntries(new FormData(form).entries());
  const jsonData = JSON.parse(textarea.value);
  const color = normalizeColor(formValues.color);
  const id = slugify(jsonData.name) + "-" + Date.now();

  decks.push({ id, color, name: jsonData.name, cards: jsonData.cards });
  window.location.hash = "deck/" + id;
});
