// API configuration
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Login user
export const loginUser = async (email, password) => {
  const response = await fetch(`${API_URL}/api/users/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
};

// Register user
export const registerUser = async (name, email, password) => {
  const response = await fetch(`${API_URL}/api/users/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }

  return data;
};

// Get all sessions
export const getSessions = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/api/sessions`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch sessions");
  }

  return data;
};

// Add session
export const addSession = async (sessionData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/api/sessions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(sessionData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add session");
  }

  return data;
};

// Edit session
export const editSession = async (id, sessionData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/api/sessions/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(sessionData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to edit session");
  }

  return data;
};

// Delete session
export const deleteSession = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/api/sessions/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete session");
  }

  return data;
};

// Toggle session status
export const toggleSessionStatus = async (id, status) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/api/sessions/${id}/toggle-status`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update session status");
  }

  return data;
};
