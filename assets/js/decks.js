/** Decks fetched from the remote API. */
const fetchedDecks = [];

/**
 * Finds a fetched deck by its server ID.
 * @param {string} deckId - Server deck ID.
 * @returns {Object|undefined} Matching deck, if any.
 */
function getDeckByID(deckId) {
  return fetchedDecks.find((deck) => deck._id === deckId);
}

export { fetchedDecks, getDeckByID };
