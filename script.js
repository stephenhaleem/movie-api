const tmdbApiKey = "b6c1baff3808c614b46332f9e0837edb";

function getMovie() {
  const movieTitle = document.getElementById("movieInput").value;
  const searchUrl = `https://api.themoviedb.org/3/search/movie?api_key=${tmdbApiKey}&query=${encodeURIComponent(
    movieTitle
  )}`;

  fetch(searchUrl)
    .then((response) => response.json()k)
    .then((searchData) => {
      console.log("Search Results:", searchData);
      if (searchData.results.length === 0) {
        alert("Movie not found.");
        return;
      }

      const movie = searchData.results[0];

      const movieId = movie.id;

      const detailsUrl = `https://api.themoviedb.org/3/movie/${movieId}?api_key=${tmdbApiKey}`;

      fetch(detailsUrl)
        .then((response) => response.json())
        .then((data) => {
          console.log(" Full Movie Details:", data);

          const title = data.title;
          const releaseDate = data.release_date;
          const genre = data.genres.map((g) => g.name).join(", ");
          const overview = data.overview;
          const posterPath = data.poster_path;

          const posterUrl = posterPath
            ? `https://image.tmdb.org/t/p/w500${posterPath}`
            : "https://via.placeholder.com/300x450?text=No+Poster";

          document.getElementById(
            "movieName"
          ).textContent = `${title} (${releaseDate.slice(0, 4)})`;
          document.getElementById("moviePix").src = posterUrl;
          document.getElementById("moviePix").alt = `Poster of ${title}`;
          document.getElementById(
            "moveDescription"
          ).textContent = `Plot: ${overview}`;
          document.getElementById(
            "releaseDate"
          ).textContent = `Released: ${releaseDate}`;
          document.getElementById("genre").textContent = `Genre: ${genre}`;

          document.getElementById("movieBox").style.display = "block";
        });
    })
    .catch((error) => {
      console.error("Error fetching from TMDb:", error);
    });
}
