
import { useState } from "react";
import { createBooking } from "./services/api";

function BookingForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name || !email) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      await createBooking({
        eventId: "1",
        name,
        email,
        guests: 1
      });

      setMessage("Booking Successful!");

      setName("");
      setEmail("");

    } catch (error) {
      setMessage("Booking Failed!");
    }
  }

  return (
    <div>
      <h2>Booking Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">Book Now</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default BookingForm;
