// Theory: What are static files?
// Static files are files such as images, CSS, JavaScript, and other assets that do not change dynamically and are served directly to the client.
// In Express, static files are typically placed in a directory (e.g., 'public') and served using express.static middleware.
// This allows clients to access resources like stylesheets, scripts, and images directly via URL.
// Example: http://localhost:3005/logo.png if 'logo.png' is in the 'public' folder.

const express = require('express');
const app = express();
app.use(express.static('public'));
// Place static files like images, CSS, JS in the 'public' folder
app.listen(3005);
