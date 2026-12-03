// DEVTOOLS DEMO – this makes the browser log its own messages for Project 3

// 1. 404 NETWORK ERRORS
// Image that doesn't exist
var missingToy = new Image();
missingToy.src = "images/missing-toy.png";

// API endpoint that doesn't exist
fetch("api/pet-stats.json");


// 2. TYPEERROR
// pet_info has no "toy" property, so pet_info.toy is undefined
// Reading .name from undefined throws:
//   Uncaught TypeError: Cannot read properties of undefined (reading 'name')
function showFavoriteToy() {
  console.log("Favorite toy: " + pet_info.toy.name);
}
setTimeout(showFavoriteToy, 500);


// 3. VIOLATION (long-running event handler)
// Clicking the pet picture blocks the main thread for 300 ms
// Chrome logs: [Violation] 'click' handler took ___ms
document.querySelector(".pet-image").addEventListener("click", function () {
  var end = Date.now() + 300;
  while (Date.now() < end) {
    // busy wait – freezes the page on purpose
  }
});
