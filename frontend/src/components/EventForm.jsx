import { useState } from "react";
import { createEvent } from "../services/event.service";

export default function EventForm({ onEventAdded }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Workshop",
    venue: "",
    eventDate: "",
    maxParticipants: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await createEvent({
        ...form,
        maxParticipants: Number(form.maxParticipants),
      });
      setForm({
        title: "",
        description: "",
        category: "Workshop",
        venue: "",
        eventDate: "",
        maxParticipants: "",
      });
      onEventAdded();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "grid",
        gap: "10px",
        maxWidth: "450px",
        marginBottom: "20px",
      }}
    >
      <h3>Add New Event</h3>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input
        name="title"
        placeholder="Event Title"
        value={form.title}
        onChange={handleChange}
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        required
      />
      <select name="category" value={form.category} onChange={handleChange}>
        <option value="Workshop">Workshop</option>
        <option value="Seminar">Seminar</option>
        <option value="Hackathon">Hackathon</option>
        <option value="Competition">Competition</option>
      </select>
      <input
        name="venue"
        placeholder="Venue"
        value={form.venue}
        onChange={handleChange}
        required
      />
      <input
        type="date"
        name="eventDate"
        value={form.eventDate}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="maxParticipants"
        placeholder="Max Participants"
        value={form.maxParticipants}
        onChange={handleChange}
        required
      />
      <button type="submit">Add Event</button>
    </form>
  );
}
