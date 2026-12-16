import { Routes, Route } from "react-router-dom";
import EventsPage from "./pages/EventsPage";

function App() {
  return (
    <Routes>
      <Route path="/events" element={<EventsPage />} />
    </Routes>
  );
}

export default App;
