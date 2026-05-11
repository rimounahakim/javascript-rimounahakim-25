import {
  getPopularMovies,
  getTopRatedMovies,
  searchMovies
} from "./api.js";

import {
  displayMovies
} from "./ui.js";

// Sparar filmer
let currentMovies = [];

// Popular
async function showPopular() {

  currentMovies =
    await getPopularMovies();

  displayMovies(currentMovies);

}

// Top rated
async function showTopRated() {

  currentMovies =
    await getTopRatedMovies();

  displayMovies(currentMovies);

}

// Search
async function handleSearch(event) {

  // Stoppar sidan från att laddas om
  event.preventDefault();

  const input =
    document
      .getElementById("searchInput")
      .value;

  // Kontrollerar input
  if (input === "") {

    alert("Skriv något!");

    return;

  }

  currentMovies =
    await searchMovies(input);

  displayMovies(currentMovies);

}

// Sortering A-Z
function sortAZ() {

  let sorted = [...currentMovies];

  sorted.sort((a, b) =>
    a.title.localeCompare(b.title)
  );

  displayMovies(sorted);

}

// Sortering rating
function sortRating() {

  let sorted = [...currentMovies];

  sorted.sort((a, b) =>
    b.vote_average - a.vote_average
  );

  displayMovies(sorted);

}

// Knappar
document
  .getElementById("popularBtn")
  .addEventListener("click", showPopular);

document
  .getElementById("topRatedBtn")
  .addEventListener("click", showTopRated);

document
  .getElementById("sortAZBtn")
  .addEventListener("click", sortAZ);

document
  .getElementById("sortRatingBtn")
  .addEventListener("click", sortRating);

// Form submit
document
  .getElementById("searchForm")
  .addEventListener("submit", handleSearch);

// Startar sidan
showPopular();