const express = require("express");
const multer = require("multer");
const Client = require("../models/Client");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("image"), async (req, res) => {
  const client = new Client({
    name: req.body.name,
    designation: req.body.designation,
    description: req.body.description,
    image: req.file.path,
  });
  await client.save();
  res.json(client);
});

router.get("/", async (_, res) => {
  const clients = await Client.find();
  res.json(clients);
});

module.exports = router;
