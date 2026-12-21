const Session = require("../models/sessionModel");

// Add a study session
const addSession = async (req, res,next) => {
  try {
    const { subject, topic, studyDate, duration, reminderTime, status } =
      req.body;
    const session = new Session({
      subject,
      topic,
      studyDate,
      duration,
      reminderTime,
      status,
      user: req.user._id,
    });

    await session.save();
    res.status(201).json(session);
  } catch (error) {
    next(error);
  }
};

// View logged-in user's sessions
const getSessions = async (req, res,next) => {
  try {
    const sessions = await Session.find({ user: req.user._id });
    res.status(200).json(sessions);
  } catch (error) {
    next(error);
  }
};

// Edit a study session
const editSession = async (req, res,next) => {
  try {
    const { id } = req.params;
    const { subject, topic, studyDate, duration, reminderTime, status } =
      req.body;

    const session = await Session.findOneAndUpdate(
      { _id: id, user: req.user._id },
      { subject, topic, studyDate, duration, reminderTime, status },
      { new: true, runValidators: true },
    );

    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    res.status(200).json(session);
  } catch (error) {
    next(error);
  }
};

// Delete a study session
const deleteSession = async (req, res,next) => {
  try {
    const { id } = req.params;

    const session = await Session.findOneAndDelete({
      _id: id,
      user: req.user._id,
    });

    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    res.status(200).json({ message: "Session deleted successfully" });
  } catch (error) {
    next(error);
  }
};

// Mark a session as Completed or Pending
const toggleSessionStatus = async (req, res,next) => {
  try {
    const { id } = req.params;

    const session = await Session.findOneAndUpdate(
      { _id: id, user: req.user._id },
      { status: req.body.status },
      { new: true, runValidators: true },
    );

    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    res.status(200).json(session);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addSession,
  getSessions,
  editSession,
  deleteSession,
  toggleSessionStatus,
};
