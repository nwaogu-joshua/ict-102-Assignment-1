// ==================================================
// Day 9: DOM Selection and Event Listeners
// ==================================================
 
// Step 1: Find the elements we need.
// document.getElementById looks for an element by its id attribute.
const hamburger = document.getElementById('hamburger');
const nav       = document.getElementById('nav');
 
// Step 2: Listen for a click on the hamburger button.
// When clicked, toggle the 'open' class on the nav.
hamburger.addEventListener('click', function() {
    nav.classList.toggle('open');
});
