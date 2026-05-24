const API_KEY = "550d0f30e738ba7993b3fa5e1cf33e9a";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const searchinput = document.getElementById("search-input");
const searchbutton = document.getElementById("search-button");
const moviescontainer = document.getElementById("movies-container");    

searchbutton.addEventListener("click", searchMovies);


async function searchMovies(){

    if (searchinput.value.trim() === "") {
  moviescontainer.innerHTML =
    '<p class="loading">Please enter a movie name!</p>';
  return;
}

const query = searchinput.value;

moviescontainer.innerHTML = '<p class="loading">Searching movies...</p>';

const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);

const data = await response.json();
console.log(data);

displayMovies(data.results);
if (data.results.length === 0) {
  moviescontainer.innerHTML =
    '<p class="loading">No movies found! Try another search.</p>';
}
}

function displayMovies(movies){
    moviescontainer.innerHTML = "";
     

    movies.forEach(movie => {
        const card = document.createElement("div");
        card.className = "movie-card";

        const poster = movie.poster_path
          ? `${IMAGE_BASE_URL}${movie.poster_path}`
          : "https://via.placeholder.com/200x300?text=No+Image";

        card.innerHTML = ` 
        <img src="${poster}" alt="${movie.title}">
        <h3>${movie.title}</h3>
        <p>⭐${movie.vote_average}</p>
        `;

moviescontainer.appendChild(card);
});
}



searchinput.addEventListener("keypress", function(event){   
    if(event.key === "Enter"){
       searchMovies();
    }
    });

