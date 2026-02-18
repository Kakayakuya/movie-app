const apiKey = '27b46a4d0441e33d5fb9f1f12cbe6c3c';
const API_URL = `https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=${apiKey}&page=1`;
const IMG_PATH = 'https://image.tmdb.org/t/p/w1280';
const SEARCH_API = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query="`;


const main = document.querySelector("#main");
const form = document.getElementById('form');
const search = document.getElementById('search');

getMovies(API_URL);

// 获取电影的数据
function getMovies(url) {
    fetch(url)
        .then(res => res.json())
        .then(data => {
            showMovies(data.results);
        });
}

function showMovies(movies) {
    main.innerHTML = '';

    movies.forEach((movie) => {
        const { title, poster_path, vote_average, overview } = movie;

        const movieEl = document.createElement('div');
        movieEl.classList.add('movie');
        const color = getClassByRate(vote_average);

        movieEl.innerHTML = `
        <img src="${IMG_PATH + poster_path}" alt="${title}">
        <div class="movie-info">
        <h3>${title}</h3>
        <span class="${color}">${vote_average}</span>
        </div>
        <div class="overview">
        <h3>Overview</h3>${overview}</div>
        `;

        main.appendChild(movieEl);
    });

}

function getClassByRate(vote) {
    if (vote >= 8) {
        return "green";
    } else if (vote < 5) {
        return "red";
    } else {
        return "orange";
    }
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const searchTerm = search.value;

    if (searchTerm && searchTerm !== '') {
        getMovies(SEARCH_API + searchTerm);
        search.value = '';
    } else {
        window.location.reload();
    }
});