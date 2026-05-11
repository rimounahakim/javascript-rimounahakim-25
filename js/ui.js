// Visar filmer och personer
export function displayMovies(items) {

  const container =
    document.getElementById("movies");

  container.innerHTML = "";

  // Om inget hittas
  if (items.length === 0) {

    container.innerHTML =
      "<p>Inga resultat hittades.</p>";

    return;
  }

  items.forEach(item => {

    const div =
      document.createElement("div");

    // Visar personer
    if (item.media_type === "person") {

      div.innerHTML = `
        <h2>${item.name}</h2>

        <img
          src="https://image.tmdb.org/t/p/w200${item.profile_path}"
        >

        <p>Känd för:
        ${item.known_for_department}</p>

        <p>Popularitet:
        ${item.popularity}</p>

        <h4>Känd från:</h4>

        <ul>
          ${item.known_for.map(work => `
            <li>
              ${work.title || work.name}
            </li>
          `).join("")}
        </ul>
      `;

    } else {

    // Visar filmer
div.innerHTML = `
  <h2>${item.title || item.name}</h2>

  <img
    src="https://image.tmdb.org/t/p/w200${item.poster_path}"
  >

  <p>${item.overview || "Ingen beskrivning."}</p>

  <p>${item.vote_average || item.popularity}</p>
`;
    }

    container.appendChild(div);

  });
}