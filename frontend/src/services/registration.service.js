const BASE_URL = `${import.meta.env.VITE_API_URL}/registrations`;

export const getRegistrations = async () => {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch registrations");
  return res.json();
};

export const registerStudent = async (regData) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(regData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Registration failed");
  return data;
};
