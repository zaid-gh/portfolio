const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.render("home", { title: "Zaid - Full-Stack Dev" });
});

router.get("/contact", (req, res) => {
  res.render("contact", { title: "Contact" });
});

router.post("/contact", (req, res) => {
  const { name, email, message } = req.body;
  res.send(`Gracias, ${name || "!"}`);
});

module.exports = router;
