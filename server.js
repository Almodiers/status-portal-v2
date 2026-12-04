// Status Portal v2, CampusPulse
// Express API on Node.js, SQLite, uploads folder, third-party email service
const express = require("express");
const session = require("express-session");
const fs = require("fs");
const path = require("path");
const config = require("./config");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: config.sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: "lax" }
}));

app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, config.uploadDir)));

// Every file in routes/ is loaded automatically.
// To add a feature, add a new file in routes/. You do not need to edit server.js.
const routesDir = path.join(__dirname, "routes");
for (const file of fs.readdirSync(routesDir).sort()) {
  if (file.endsWith(".js")) {
    app.use(require(path.join(routesDir, file)));
  }
}

app.listen(config.port, () => {
  console.log(`Status Portal v2 running on http://localhost:${config.port}`);
});
