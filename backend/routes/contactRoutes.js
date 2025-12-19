const express = require("express");
const Contact = require("../models/Contact");

const router = express.Router();

router.post("/", async (req, res) => {
  await new Contact(req.body).save();
  res.json({ message: "Contact saved" });
});

router.get("/", async (_, res) => {
  res.json(await Contact.find());
});

module.exports = router;
