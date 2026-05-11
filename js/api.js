// API key
const API_KEY =
  "1dbaeef8e2af3ba9f76e66d90c858fe0";

// Bas URL
const BASE_URL =
  "https://api.themoviedb.org/3";


// Hämtar populära filmer
export async function getPopularMovies() {

  try {

    const res = await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}`
    );

    if (!res.ok) {
      throw new Error("Fel vid hämtning");
    }

    const data = await res.json();

    return data.results;

  } catch (error) {

    alert("Något gick fel med API.");

    return [];
  }
}


// Hämtar top rated filmer
export async function getTopRatedMovies() {

  try {

    const res = await fetch(
      `${BASE_URL}/movie/top_rated?api_key=${API_KEY}`
    );

    if (!res.ok) {
      throw new Error("Fel vid hämtning");
    }

    const data = await res.json();

    return data.results;

  } catch (error) {

    alert("Något gick fel med API.");

    return [];
  }
}


// Söker efter filmer och personer
export async function searchMovies(query) {

  try {

    const res = await fetch(
      `${BASE_URL}/search/multi?api_key=${API_KEY}&query=${query}`
    );

    if (!res.ok) {
      throw new Error("Fel vid sökning");
    }

    const data = await res.json();

    return data.results;

  } catch (error) {

    alert("Något gick fel med API.");

    return [];
  }
}