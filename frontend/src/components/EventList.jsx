import { deleteEvent } from "../services/event.service";

export default function EventList({ events, onEventDeleted }) {
  const handleDelete = async (id) => {
    await deleteEvent(id);
    onEventDeleted();
  };

  return (
    <div>
      <h3>Available Events ({events.length})</h3>
      {events.length === 0 ? (
        <p>No events found.</p>
      ) : (
        <table
          border="1"
          cellPadding="8"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Venue</th>
              <th>Date</th>
              <th>Max Seats</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {events.map((ev) => (
              <tr key={ev._id}>
                <td>{ev.title}</td>
                <td>{ev.category}</td>
                <td>{ev.venue}</td>
                <td>{new Date(ev.eventDate).toLocaleDateString()}</td>
                <td>{ev.maxParticipants}</td>
                <td>
                  <button
                    onClick={() => handleDelete(ev._id)}
                    style={{ color: "red" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
