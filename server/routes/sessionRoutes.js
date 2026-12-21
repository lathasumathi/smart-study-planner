const express = require("express");
const router = express.Router();
const { addSession, getSessions, editSession, deleteSession, toggleSessionStatus } = require("../controllers/studySessionController");
const authMiddleware = require("../middleware/authMiddleware");

// Add a study session
router.post("/", authMiddleware, addSession);


// View logged-in user's sessions
router.get("/", authMiddleware, getSessions);

// Edit a study session
router.put("/:id", authMiddleware, editSession);

// Delete a study session
router.delete("/:id", authMiddleware, deleteSession);

// Mark a session as Completed or Pending
router.post("/:id/toggle-status", authMiddleware, toggleSessionStatus);

module.exports = router;
