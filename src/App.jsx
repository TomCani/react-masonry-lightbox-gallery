import { NavLink, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import GalleryPage from './pages/GalleryPage.jsx';

export default function App() {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <header className="border-bottom">
        <nav className="navbar navbar-expand-lg container">
          <NavLink to="/" className="navbar-brand fw-semibold">Gallery Demo</NavLink>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div id="nav" className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <NavLink to="/" end className="nav-link">Home</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/gallery" className="nav-link">Gallery</NavLink>
              </li>
            </ul>
          </div>
        </nav>
      </header>

      <main className="flex-grow-1 py-4">
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<GalleryPage />} />
          </Routes>
        </div>
      </main>

      <footer className="border-top py-3">
        <div className="container small text-muted">
          Built with React + Bootstrap • Masonry CSS • Accessible Lightbox
        </div>
      </footer>
    </div>
  );
}
