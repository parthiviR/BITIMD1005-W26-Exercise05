
// 🎬 MOVIE NIGHT PLANNER — SOLUTION




// STEP 1 — Variables & Strings


const movieTitle = "Inception";
const director = "Christopher Nolan";
const releaseYear = 2010;
const rating = 8.8;

display("output-1", movieTitle + " (" + releaseYear + ") — Directed by " + director);



// STEP 2 — Template Literals


const movieDescription = `🎬 ${movieTitle} (${releaseYear})
Directed by ${director}
Rating: ${rating}/10`;

display("output-2", movieDescription);



// STEP 3 — Numbers & Math


const runtime = 148;
const ticketPrice = 14.50;
const numFriends = 3;

const totalCost = ticketPrice * (numFriends + 1);
const hours = Math.floor(runtime / 60);
const minutes = runtime % 60;

display("output-3", `Runtime: ${hours}h ${minutes}m | Total cost for ${numFriends + 1} people: $${totalCost}`);



// STEP 4 — Booleans & Conditionals


const viewerAge = 15;
let message;

if (rating >= 9) {
  message = "🏆 Masterpiece! Must watch!";
} else if (rating >= 7) {
  message = "👍 Great movie, worth seeing";
} else if (rating >= 5) {
  message = "😐 It's okay, nothing special";
} else {
  message = "👎 Skip this one";
}

if (viewerAge < 13) {
  message += " (⚠️ Parental guidance suggested)";
}

display("output-4", message);



// STEP 5 — Arrays


const watchlist = ["Inception", "The Matrix", "Interstellar", "Dune", "Arrival"];

watchlist.push("Tenet");
watchlist.shift();

const hasInception = watchlist.includes("Inception");

display("output-5", `Watchlist: ${watchlist.join(", ")}\nHas Inception? ${hasInception}\nTotal movies: ${watchlist.length}`);



// STEP 6 — Loops


for (const movie of watchlist) {
  addToList("output-6", movie);
}



// STEP 7 — Putting It All Together


const movies = [
  { title: "The Dark Knight", year: 2008, rating: 9.0 },
  { title: "Toy Story", year: 1995, rating: 8.3 },
  { title: "The Room", year: 2003, rating: 3.6 },
  { title: "Parasite", year: 2019, rating: 8.5 },
  { title: "Cats", year: 2019, rating: 2.8 },
  { title: "Interstellar", year: 2014, rating: 8.7 },
  { title: "Dune", year: 2021, rating: 8.0 },
  { title: "Emoji Movie", year: 2017, rating: 3.4 },
];

for (const movie of movies) {
  if (movie.rating >= 7) {
    addToList("output-7", `${movie.title} (${movie.year}) — ⭐ ${movie.rating}/10`);
  }
}



// HELPER FUNCTIONS — DO NOT MODIFY


function display(id, text) {
  document.getElementById(id).textContent = text;
}

function addToList(id, text) {
  const li = document.createElement("li");
  li.textContent = text;
  document.getElementById(id).appendChild(li);
}
