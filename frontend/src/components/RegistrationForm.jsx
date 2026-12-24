import { useState, useEffect } from "react";
import { getEvents } from "../services/event.service";
import { registerStudent } from "../services/registration.service";

export default function RegistrationForm({ onRegistered }) {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({
    studentName: "",
    rollNumber: "",
    email: "",
    department: "",
    eventId: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    getEvents().then(setEvents).catch(console.error);
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await registerStudent(form);
      setMessage("Student registered successfully!");
      setForm({
        studentName: "",
        rollNumber: "",
        email: "",
        department: "",
        eventId: "",
      });
      if (onRegistered) onRegistered();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "grid", gap: "10px", maxWidth: "450px" }}
    >
      <h2>Student Event Registration</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}
      <input
        name="studentName"
        placeholder="Student Name"
        value={form.studentName}
        onChange={handleChange}
        required
      />
      <input
        name="rollNumber"
        placeholder="Roll Number"
        value={form.rollNumber}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <input
        name="department"
        placeholder="Department"
        value={form.department}
        onChange={handleChange}
        required
      />
      <select
        name="eventId"
        value={form.eventId}
        onChange={handleChange}
        required
      >
        <option value="">-- Select an Event --</option>
        {events.map((ev) => (
          <option key={ev._id} value={ev._id}>
            {ev.title} ({ev.category})
          </option>
        ))}
      </select>
      <button type="submit">Register Student</button>
    </form>
  );
}
