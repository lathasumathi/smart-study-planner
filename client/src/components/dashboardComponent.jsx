import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getSessions, deleteSession, toggleSessionStatus } from "../api";
import "bootstrap/dist/css/bootstrap.min.css";

const DashboardComponent = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadSessions = async () => {
      try {
        const data = await getSessions();
        setSessions(data);
      } catch (err) {
        setError(err.message || "Failed to load sessions");
      } finally {
        setLoading(false);
      }
    };

    loadSessions();
  }, []);

  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const todayDate = getTodayDate();

  const getSessionStatus = (session) => {
    if (session.status === "Completed") {
      return "Completed";
    }

    const now = new Date();
    const sessionDate = new Date(session.studyDate);
    const today = new Date();

    sessionDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    if (sessionDate < today) {
      return "Overdue";
    }

    if (sessionDate.getTime() === today.getTime()) {
      const [hours, minutes] = (session.reminderTime || "00:00")
        .split(":")
        .map(Number);

      const reminder = new Date();
      reminder.setHours(hours, minutes, 0, 0);

      if (now >= reminder) {
        return "Due Now";
      }
    }

    return "Pending";
  };

  const getSessionBadgeClass = (session) => {
    const status = getSessionStatus(session);

    if (status === "Due Now") return "danger";
    if (status === "Overdue") return "warning";
    if (status === "Completed") return "success";

    return "primary";
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this session?")) {
      return;
    }

    try {
      await deleteSession(id);
      setSessions(sessions.filter((session) => session._id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete session");
    }
  };

  const handleToggleStatus = async (session) => {
    const newStatus = session.status === "Completed" ? "Pending" : "Completed";

    try {
      await toggleSessionStatus(session._id, newStatus);

      setSessions(
        sessions.map((item) =>
          item._id === session._id ? { ...item, status: newStatus } : item,
        ),
      );
    } catch (err) {
      setError(err.message || "Failed to update session status");
    }
  };

  const todaySessions = sessions.filter(
    (session) =>
      new Date(session.studyDate).toLocaleDateString("en-CA") === todayDate,
  );

  const completedSessionsToday = todaySessions.filter(
    (session) => session.status === "Completed",
  ).length;

  const pendingSessionsToday = todaySessions.filter(
    (session) => session.status !== "Completed",
  ).length;

  const totalCompletedMinutes = sessions
    .filter((session) => session.status === "Completed")
    .reduce((sum, session) => sum + Number(session.duration || 0), 0);

  const dueNowSessions = sessions.filter(
    (session) => getSessionStatus(session) === "Due Now",
  );

  const overdueSessions = sessions.filter(
    (session) => getSessionStatus(session) === "Overdue",
  );

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <h3>Loading Dashboard...</h3>
      </div>
    );
  }

  if (error && sessions.length === 0) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">{error}</div>
        <button className="btn btn-success" onClick={() => navigate("/login")}>
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h2 className="text-success mb-4">Smart Study Planner Dashboard</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h6>Today's Sessions</h6>
            <h3>{todaySessions.length}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h6>Completed Today</h6>
            <h3 className="text-success">{completedSessionsToday}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h6>Pending Today</h6>
            <h3 className="text-primary">{pendingSessionsToday}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h6>Completed Minutes</h6>
            <h3 className="text-success">{totalCompletedMinutes}</h3>
          </div>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <div className="card border-danger p-3">
            <h5 className="text-danger">Due Now</h5>
            <h3>{dueNowSessions.length}</h3>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card border-warning p-3">
            <h5 className="text-warning">Overdue</h5>
            <h3>{overdueSessions.length}</h3>
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Today's Study Sessions</h4>

        <button
          className="btn btn-success"
          onClick={() => navigate("/add-session")}
        >
          + Add Session
        </button>
      </div>

      {todaySessions.length === 0 ? (
        <div className="alert alert-info">
          No study sessions scheduled for today.
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-success">
              <tr>
                <th>Subject</th>
                <th>Topic</th>
                <th>Date</th>
                <th>Duration</th>
                <th>Reminder</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {todaySessions.map((session) => (
                <tr key={session._id}>
                  <td>{session.subject}</td>
                  <td>{session.topic}</td>
                  <td>{new Date(session.studyDate).toLocaleDateString()}</td>
                  <td>{session.duration} min</td>
                  <td>{session.reminderTime}</td>
                  <td>
                    <span
                      className={`badge bg-${getSessionBadgeClass(session)}`}
                    >
                      {getSessionStatus(session)}
                    </span>
                  </td>

                  <td>
                    {session.status !== "Completed" && (
                      <>
                        <button
                          className="btn btn-primary btn-sm me-2"
                          type="button"
                          onClick={() =>
                            navigate(`/edit-session/${session._id}`)
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm me-2"
                          type="button"
                          onClick={() => handleDelete(session._id)}
                        >
                          Delete
                        </button>

                        <button
                          className="btn btn-success btn-sm"
                          type="button"
                          onClick={() => handleToggleStatus(session)}
                        >
                          Mark Completed
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h4 className="mt-4 mb-3">All Study Sessions</h4>

      {sessions.length === 0 ? (
        <div className="alert alert-info">
          You haven't added any study sessions yet.
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-success">
              <tr>
                <th>Subject</th>
                <th>Topic</th>
                <th>Study Date</th>
                <th>Duration</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {sessions.map((session) => (
                <tr key={session._id}>
                  <td>{session.subject}</td>
                  <td>{session.topic}</td>
                  <td>{new Date(session.studyDate).toLocaleDateString()}</td>
                  <td>{session.duration} min</td>
                  <td>{session.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DashboardComponent;
