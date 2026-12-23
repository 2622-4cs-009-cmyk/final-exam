// server.js: starts the app. This is the file Render runs. (Nothing to change.)
require("dotenv").config();
const app = require("./app");

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("API running on port " + PORT));
