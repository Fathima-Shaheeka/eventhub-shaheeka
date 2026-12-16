// import { useEffect } from "react";
// import { createBooking } from "./services/api";

// function App() {
//   useEffect(() => {
//     const bookingData = {
//       eventId: "1",
//       name: "Shaheeka",
//       email: "shaheeka@gmail.com",
//       guests: 1
//     };

//     createBooking(bookingData)
//       .then((data) => {
//         console.log("Booking Successful:", data);
//       })
//       .catch((error) => {
//         console.log("Booking Error:", error);
//       });

//   }, []);

//   return <h1>EventHub</h1>;
// }

// export default App;

// import EventsPage from "./pages/EventsPage";

// function App() {
//   return <EventsPage />;
// }

// export default App;


import BookingForm from "./BookingForm";

function App() {
  return (
    <div>
      <BookingForm />
    </div>
  );
}

export default App;
