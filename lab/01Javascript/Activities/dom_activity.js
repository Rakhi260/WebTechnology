// DOM Activity
// 1. jQuery selector and function
// $(selector) is used to select elements and apply functions
// Example (requires jQuery):
// $('p').hide(); // Hides all <p> elements

// 2. Remove images on click and show on refresh
// HTML: <img id="myImg" src="img.jpg" />
// JS:
document.getElementById("myImg").onclick = function() {
    this.style.display = "none";
};
// On refresh, image will show again (default state)
