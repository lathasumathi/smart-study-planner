import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSessions, addSession, editSession } from "../api";
import "bootstrap/dist/css/bootstrap.min.css";

const AddSession = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [studyDate, setStudyDate] = useState("");
  const [duration, setDuration] = useState(1);
  const [reminderTime, setReminderTime] = useState("");
  const [status, setStatus] = useState("Pending");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const loadSession = async () => {
      if (id) {
        try {
          const sessions = await getSessions();
          const session = sessions.find((item) => item._id === id);

          if (session) {
            setEditing(true);
            setSubject(session.subject);
            setTopic(session.topic);
            setStudyDate(
              new Date(session.studyDate).toISOString().split("T")[0],
            );
            setDuration(session.duration);
            setReminderTime(session.reminderTime);
            setStatus(session.status);
          } else {
            setError("Session not found");
          }
        } catch (err) {
          setError(err.message || "Unable to load session");
        }
      }
    };

    loadSession();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!subject || !topic || !studyDate || !duration || !reminderTime) {
      setError("All required fields must be entered");
      return;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(studyDate + "T00:00:00");

    if (selectedDate < today) {
      setError(
        "Past dates are not allowed. Please select today or a future date.",
      );
      return;
    }

    if (duration <= 0) {
      setError("Duration must be greater than zero");
      return;
    }

    try {
      const sessionData = {
        subject,
        topic,
        studyDate,
        duration: Number(duration),
        reminderTime,
        status,
      };

      if (editing && id) {
        await editSession(id, sessionData);
      } else {
        await addSession(sessionData);
      }

      setSuccess(true);

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (err) {
      setError(err.message || "Failed to save session");
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow p-4">
        <h3 className="text-success mb-3">
          {editing ? "Edit Study Session" : "Add Study Session"}
        </h3>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && (
          <div className="alert alert-success">Session saved successfully!</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Subject</label>
            <input
              type="text"
              className="form-control"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Topic</label>
            <input
              type="text"
              className="form-control"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Study Date</label>
            <input
              type="date"
              className="form-control"
              value={studyDate}
              min={new Date().toLocaleDateString("en-CA")}
              onChange={(e) => setStudyDate(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Duration (minutes)</label>
            <input
              type="number"
              className="form-control"
              min="1"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Reminder Time</label>
            <input
              type="time"
              className="form-control"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Status</label>
            <select
              className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <button type="submit" className="btn btn-success me-2">
            {editing ? "Update Session" : "Add Session"}
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/dashboard")}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddSession;
