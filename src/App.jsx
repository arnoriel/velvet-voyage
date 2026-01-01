import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import FlightSearch from './pages/FlightSearch';
import Experiences from './pages/Experiences'; // Halaman Baru
import Concierge from './pages/Concierge';     // Halaman Baru

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/flights" element={<FlightSearch />} />
      <Route path="/experiences" element={<Experiences />} />
      <Route path="/concierge" element={<Concierge />} />
    </Routes>
  );
}

export default App;