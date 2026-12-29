interface Booking {
  eventId: string;
  name: string;
  email: string;
  guests: number;
}

const API_URL = "http://localhost:3000";

export async function createBooking(booking: Booking): Promise<Booking> {
  const response = await fetch(`${API_URL}/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(booking),
  });

  if (!response.ok) {
    throw new Error(`Booking request failed with status ${response.status}`);
  }

  return response.json() as Promise<Booking>;
}
