const API_URL = "http://localhost:3000";

// 1. Get all events
export async function getEvents() {
  try {
    const response = await fetch(`${API_URL}/events`);

    if (!response.ok) {
      throw new Error("Failed to fetch events");
    }

    return await response.json();

  } catch (error) {
    console.error("Error fetching events:", error);
    throw error;
  }
}


// 2. Get a single event by ID
export async function getEvent(id: string) {
  try {
    const response = await fetch(`${API_URL}/events/${id}`);

    if (!response.ok) {
      throw new Error("Event not found");
    }

    return await response.json();

  } catch (error) {
    console.error("Error fetching event:", error);
    throw error;
  }
}


// 3. Create a new booking
export async function createBooking(data: {
  eventId: string;
  name: string;
  email: string;
  guests: number;
}) {
  try {
    const response = await fetch(`${API_URL}/bookings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      throw new Error("Booking failed");
    }

    return await response.json();

  } catch (error) {
    console.error("Error creating booking:", error);
    throw error;
  }
}