const baseUrl = "https://se-flashcards-api.en.tripleten-services.com/v1";
const headers = {
  "Content-Type": "application/json",
  Authorization: "01a233d1-6bd8-75fd-8e21-3537ef64435c",
};

/**
 * Parses a successful API response or rejects with its HTTP status.
 * @param {Response} res - The response from fetch.
 * @returns {Promise<any>} The parsed JSON body.
 */
function processResponse(res) {
  if (res.ok) return res.json();
  return Promise.reject(new Error(`Error: ${res.status}`));
}

/**
 * Loads all decks for the current API token.
 * @returns {Promise<Object[]>} The decks stored on the server.
 */
function getDecks() {
  return fetch(`${baseUrl}/decks`, { headers }).then(processResponse);
}

/**
 * Deletes a deck on the server by ID.
 * @param {string} deckId - Server deck ID.
 * @returns {Promise<any>} The API response.
 */
function deleteDeck(deckId) {
  return fetch(`${baseUrl}/decks/${deckId}`, {
    method: "DELETE",
    headers,
  }).then(processResponse);
}

/**
 * Creates a deck and returns the saved server record.
 * @param {Object} deck - New deck details.
 * @param {string} deck.name - Deck name.
 * @param {string} deck.color - Hex color.
 * @param {Object[]} deck.cards - Question and answer cards.
 * @returns {Promise<Object>} The saved deck with its server ID.
 */
function addDeck({ name, color, cards }) {
  return fetch(`${baseUrl}/decks`, {
    method: "POST",
    headers,
    body: JSON.stringify({ name, color, cards }),
  }).then(processResponse);
}

export { getDecks, deleteDeck, addDeck };
