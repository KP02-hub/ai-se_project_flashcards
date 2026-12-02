import { renderDeckView } from "./deck-view.js";
import { fetchedDecks, getDeckByID } from "./decks.js";
import { getDecks, deleteDeck } from "./api.js";
import { hexToString } from "./colors.js";
import { renderCarouselView } from "./carousel.js";
import { disableSubmitBtn, showError } from "./new-deck-view.js";

const deckTemplate = document.querySelector("#deck-template");
const deckList = document.querySelector(".decks__list");
const homeSection = document.querySelector("#home");
const newDeckSection = document.querySelector("#new-deck-view");
const openDeckSection = document.querySelector("#open-deck");
const carouselSection = document.querySelector("#carousel");
const notFoundSection = document.querySelector("#not-found");
const aboutSection = document.querySelector("#about");
const mainContent = document.querySelector(".page__main-content");

/**
 * Creates a deck list element with navigation and deletion handlers.
 * @param {Object} deckData - Deck returned by the API.
 * @returns {HTMLElement} The deck element.
 */
function createDeckEl(deckData) {
  const deckEl = deckTemplate.content.querySelector(".deck").cloneNode(true);
  deckEl.querySelector(".deck__title").textContent = deckData.name;
  deckEl.querySelector(".deck__count").textContent = `${deckData.cards.length} cards`;
  const color = hexToString(deckData.color);
  if (color) {
    deckEl.classList.remove("deck_color_green");
    deckEl.classList.add(`deck_color_${color}`);
  }
  const link = deckEl.querySelector(".deck__link");
  link.href = `#deck/${deckData._id}`;
  link.setAttribute("aria-label", `Open ${deckData.name}`);
  const deleteButton = deckEl.querySelector(".deck__delete-btn");
  deleteButton.setAttribute("aria-label", `Delete ${deckData.name} deck`);
  deleteButton.addEventListener("click", () => {
    deleteButton.disabled = true;
    deleteDeck(deckData._id)
      .then(() => {
        const index = fetchedDecks.findIndex((deck) => deck._id === deckData._id);
        if (index !== -1) fetchedDecks.splice(index, 1);
        deckEl.remove();
      })
      .catch(showError)
      .finally(() => {
        deleteButton.disabled = false;
      });
  });
  return deckEl;
}

/**
 * Adds a deck to the home list.
 * @param {Object} deckData - Deck returned by the API.
 * @returns {void}
 */
function renderDeckEl(deckData) {
  deckList.prepend(createDeckEl(deckData));
}



/**
 * Shows the view selected by the URL hash.
 * @returns {void}
 */
function router() {
  const hash = window.location.hash.slice(1) || "home";
  newDeckSection.hidden = true;
  openDeckSection.hidden = true;
  homeSection.hidden = true;
  carouselSection.hidden = true;
  notFoundSection.hidden = true;
  aboutSection.hidden = true;
  document.body.classList.remove("page_no-mobile-bar");
  mainContent.classList.remove("page__main-content_location_carousel");

  if (hash === "home") {
    deckList.replaceChildren();
    fetchedDecks.forEach(renderDeckEl);
    homeSection.hidden = false;
  } else if (hash === "about") {
    aboutSection.hidden = false;
  } else if (hash === "new-deck" || hash === "new-deck-view") {
    newDeckSection.hidden = false;
    disableSubmitBtn();
  } else if (hash.startsWith("deck/")) {
    const deck = getDeckByID(hash.slice(5));
    if (deck) {
      openDeckSection.hidden = false;
      renderDeckView(deck);
    } else {
      notFoundSection.hidden = false;
    }
  } else if (hash.startsWith("carousel/")) {
    const deckID = hash.split("/")[1];
    const deck = getDeckByID(deckID);
    if (deck) {
      carouselSection.hidden = false;
      document.body.classList.add("page_no-mobile-bar");
      mainContent.classList.add("page__main-content_location_carousel");
      renderCarouselView(deck);
    } else {
      notFoundSection.hidden = false;
    }
  } else {
    notFoundSection.hidden = false;
  }
  if (!notFoundSection.hidden) document.body.classList.add("page_no-mobile-bar");
}

document.querySelector("#home .gallery__new-card-btn").addEventListener("click", () => {
  window.location.hash = "new-deck";
});

window.addEventListener("hashchange", router);

document.addEventListener("DOMContentLoaded", () => {
  getDecks()
    .then((decks) => {
      fetchedDecks.push(...decks);
    })
    .catch(showError)
    .finally(router);
});
