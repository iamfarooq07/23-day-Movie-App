const MOVIES = [
  { img: "./image/1.jpeg", title: "The Shawshank Redemption", year: "1994" },
  { img: "./image/2.jpeg", title: "The Godfather", year: "1972" },
  { img: "./image/3.jpeg", title: "The Dark Knight", year: "2008" },
  { img: "./image/4.jpeg", title: "Inception", year: "2010" },
  { img: "./image/5.jpeg", title: "Interstellar", year: "2014" },
  { img: "./image/6.jpeg", title: "Titanic", year: "1997" },
  { img: "./image/7.jpeg", title: "Fight Club", year: "1999" },
  { img: "./image/8.jpeg", title: "Forrest Gump", year: "1994" },
];

const moviesGrid = document.getElementById("moviesGrid");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

function renderMovies(list) {
  moviesGrid.innerHTML = "";
  if (list.length === 0) {
    moviesGrid.innerHTML =
      '<p class="col-span-full text-center text-gray-400">No movies found</p>';
    return;
  }
  list.forEach((movie) => {
    const card = document.createElement("div");
    card.className = "bg-gray-600 p-4 rounded";
    card.innerHTML = `
      <img src="${movie.img}" alt="${movie.title}" class="w-full h-48 object-cover rounded mb-2">
      <h2 class="font-bold">${movie.title}</h2>
      <p class="text-sm text-gray-400">Year: ${movie.year}</p>
    `;
    moviesGrid.appendChild(card);
  });
}

searchBtn.addEventListener("click", () => {
  const q = searchInput.value.toLowerCase();
  const filtered = MOVIES.filter((m) => m.title.toLowerCase().includes(q));
  renderMovies(filtered);
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchBtn.click();
});

renderMovies(MOVIES);
