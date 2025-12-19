const express = require("express");
const multer = require("multer");
const Project = require("../models/Project");

const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (_, file, cb) =>
    cb(null, Date.now() + file.originalname),
});

const upload = multer({ storage });

router.post("/", upload.single("image"), async (req, res) => {
  const project = new Project({
    name: req.body.name,
    description: req.body.description,
    image: req.file.path,
  });
  await project.save();
  res.json(project);
});

router.get("/", async (_, res) => {
  const projects = await Project.find();
  res.json(projects);
});

module.exports = router;
