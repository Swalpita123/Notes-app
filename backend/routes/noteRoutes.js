const express = require("express");
const router = express.Router();
const controller = require("../controllers/noteController");

router.post("/notes", controller.createNote);
router.get("/notes",controller.getNotes);
router.get("/notes/:id",controller.getNoteById);
router.put("/notes/:id",controller.updateNote);
router.delete("/notes/:id",controller.deleteNote);

module.exports = router;
