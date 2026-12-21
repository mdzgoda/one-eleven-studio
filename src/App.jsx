import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { Rooms } from './pages/Rooms';
import { Classical } from './pages/Classical';
import { Gear } from './pages/Gear';
import { Musicians } from './pages/Musicians';
import { Work } from './pages/Work';
import { Photos } from './pages/Photos';
import { Crew } from './pages/Crew';
import { Booking } from './pages/Booking';
import { PlayerProvider } from './context/PlayerContext';
import { PlayerBar } from './components/player/PlayerBar';

function ScrollHandler() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <PlayerProvider>
        <ScrollHandler />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/classical" element={<Classical />} />
          <Route path="/gear" element={<Gear />} />
          <Route path="/musicians" element={<Musicians />} />
          <Route path="/work" element={<Work />} />
          <Route path="/gallery" element={<Photos />} />
          <Route path="/crew" element={<Crew />} />
          <Route path="/book" element={<Booking />} />
        </Routes>
        <PlayerBar />
      </PlayerProvider>
    </BrowserRouter>
  );
}

export default App;
