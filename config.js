// 注意前面的 export，这代表允许别的“文件”使用这些变量
export const API_KEY = '27b46a4d0441e33d5fb9f1f12cbe6c3c';
export const API_URL = `https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=${API_KEY}&page=1`;
export const IMG_PATH = 'https://image.tmdb.org/t/p/w1280';
export const SEARCH_API = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query="`;