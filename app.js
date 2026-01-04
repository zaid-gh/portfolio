const path = require("path");
const express = require("express");

const pagesRouter = require("./src/routes/pages");
const projectsRouter = require("./src/routes/projects");
const notFound = require("./src/middleware/notFound");
const errorHandler = require("./src/middleware/errorHandler");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false }));

app.use("/", pagesRouter);
app.use("/projects", projectsRouter);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Portafolio en http://localhost:${PORT}`));
