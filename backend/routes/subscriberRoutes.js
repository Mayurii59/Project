const express = require("express");
const Subscriber = require("../models/Subscriber");

const router = express.Router();

router.post("/", async (req, res) => {
  await new Subscriber(req.body).save();
  res.json({ message: "Subscribed" });
});

router.get("/", async (_, res) => {
  res.json(await Subscriber.find());
});

module.exports = router;
