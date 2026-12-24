import { useEffect, useState } from "react";
import { getEvents } from "../services/event.service";
import EventForm from "../components/EventForm";
import EventList from "../components/EventList";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");

  const loadEvents = (query = "") => {
    getEvents(query).then(setEvents).catch(console.error);
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearch(val);
    loadEvents(val);
  };

  return (
    <div>
      <h2>Manage Campus Events</h2>
      <EventForm onEventAdded={() => loadEvents(search)} />
      <input
        placeholder="Search events by title..."
        value={search}
        onChange={handleSearch}
        style={{ marginBottom: "12px", padding: "6px", width: "300px" }}
      />
      <EventList events={events} onEventDeleted={() => loadEvents(search)} />
    </div>
  );
}
