
// 🎬 MOVIE NIGHT PLANNER

//
// Complete each step below by writing JavaScript code
// where the comments tell you to.
//
// HELPER FUNCTION — use this to display text on the page:
//   display("output-1", "your text here")
//
// For list outputs (Steps 6 & 7), use:
//   addToList("output-6", "movie name")
//
// DO NOT modify the helper functions at the bottom.
// ============================================



// STEP 1 — Variables & Strings

// Create the following variables:
//   movieTitle    → your favorite movie name (string)
//   director      → the director's name (string)
//   releaseYear   → the year it came out (number)
//   rating        → IMDb-style rating out of 10 (number, e.g. 8.5)
//
// Then display them using:
//   display("output-1", movieTitle + " (" + releaseYear + ") — Directed by " + director)




// STEP 2 — Template Literals

// Using the variables from Step 1, create a template literal string:
//   "🎬 [movieTitle] ([releaseYear])
//    Directed by [director]
//    Rating: [rating]/10"
//
// Display it using: display("output-2", yourString)




// STEP 3 — Numbers & Math

// Create these variables:
//   runtime       → movie length in minutes (number, e.g. 148)
//   ticketPrice   → cost of one ticket (number, e.g. 14.50)
//   numFriends    → how many friends are coming (number)
//
// Calculate:
//   totalCost     → ticketPrice * (numFriends + 1)  (include yourself!)
//   hours         → runtime divided by 60, rounded down (use Math.floor)
//   minutes       → the leftover minutes (use % modulo)
//
// Display: "Runtime: [hours]h [minutes]m | Total cost for [numFriends + 1] people: $[totalCost]"



// STEP 4 — Booleans & Conditionals

// Create a variable:
//   viewerAge → a number (e.g. 15)
//
// Write an if/else if/else chain:
//   If rating >= 9   → message = "🏆 Masterpiece! Must watch!"
//   Else if >= 7     → message = "👍 Great movie, worth seeing"
//   Else if >= 5     → message = "😐 It's okay, nothing special"
//   Else             → message = "👎 Skip this one"
//
// Also check: if viewerAge < 13, add " (⚠️ Parental guidance suggested)" to the message
//
// Display the final message in output-4




// STEP 5 — Arrays

// Create an array called watchlist with 5 movie titles (strings)
//
// Then:
//   1. Add a movie to the END using push()
//   2. Remove the FIRST movie using shift()
//   3. Check if "Inception" is in the list using includes()
//
// Display the updated watchlist and the includes result:
//   "Watchlist: [movie1, movie2, ...]"
//   "Has Inception? [true/false]"
//   "Total movies: [length]"




// STEP 6 — Loops

// Using your watchlist array from Step 5,
// loop through it with a for...of loop.
//
// For each movie, call:
//   addToList("output-6", movieName)




// STEP 7 — Putting It All Together

// Here's an array of movie objects:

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

// Loop through the movies array.
// For each movie with a rating >= 7:
//   addToList("output-7", "[title] ([year]) — ⭐ [rating]/10")
//
// Skip movies rated below 7.




// HELPER FUNCTIONS — DO NOT MODIFY


function display(id, text) {
  document.getElementById(id).textContent = text;
}

function addToList(id, text) {
  const li = document.createElement("li");
  li.textContent = text;
  document.getElementById(id).appendChild(li);
}
