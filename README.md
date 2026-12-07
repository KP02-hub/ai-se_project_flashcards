# Flashcard App

A study app built during TripleTen's AI Software Engineering program. It displays a collection of flashcard decks and lets you open a deck, flip individual cards, and practice in a carousel.

## Features

- Browse decks with their names, colors, and card counts.
- Open a deck, move between its cards, and flip a card to see the other side.
- Load decks from the remote Flashcards API so they remain available after a reload.
- Create a deck from JSON and delete a deck on the server.
- Display API and validation errors in a modal.
- Navigate between the deck list, About page, and carousel using URL hashes. Unknown routes show a 404 message.

The home and open-deck views use a responsive grid. On smaller screens the main actions stay within reach, and the practice controls move below the card.

## Project Pitch Video

[Watch the Sprint 6 API requests pitch (2 min 42 sec)](https://drive.google.com/file/d/11HA53D-3KYyr-sIPElzI5OV-Brjf74Ie/view)

[Watch the earlier Flash Cards project pitch](https://drive.google.com/file/d/1ViwVXOO-UcHb1H_sXVqMW6w4IJRMRVG8/view)

## Technologies used

- HTML for the page structure and card template
- CSS and BEM class names for the layout and visual states
- JavaScript modules for API requests, routing, and carousel interactions
- JSDoc comments for the main functions and API contracts

## Run locally

Clone the repository and open the project folder. Start a local web server from that folder because the app loads JavaScript modules:

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000/ in your browser. A current browser and Python 3 are sufficient. No package installation or build step is needed.

## Project structure

- `index.html` is the application entry point.
- `assets/css/style.css` contains the styles.
- `assets/js/index.js` renders decks and handles navigation.
- `assets/js/carousel.js` handles the carousel.
- `assets/js/api.js` handles requests to the remote Flashcards API.
- `assets/js/decks.js` caches decks fetched from the API and looks them up by ID.

## Deployed site

[Open the Flashcard App](https://kp02-hub.github.io/ai-se_project_flashcards/)
