const BASE_URL = `${import.meta.env.VITE_API_URL}/events`;

export const getEvents = async (searchTitle = "") => {
  const url = searchTitle
    ? `${BASE_URL}?title=${encodeURIComponent(searchTitle)}`
    : BASE_URL;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch events");
  return res.json();
};

export const createEvent = async (eventData) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(eventData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to create event");
  return data;
};

export const deleteEvent = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete event");
  return res.json();
};
