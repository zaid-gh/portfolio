const express = require("express");
const router = express.Router();
const { getAllProjects, getProjectBySlug } = require("../data/projects");

router.get("/", (req, res) => {
  res.render("projects", {
    title: "Projects",
    projects: getAllProjects(),
  });
});

router.get("/:slug", (req, res) => {
  const project = getProjectBySlug(req.params.slug);
  if (!project) return next();
  res.render("project", {
    title: project.name,
    project,
  });
});

module.exports = router;
