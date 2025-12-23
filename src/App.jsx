import { NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage.jsx'
import PolytechnicPage from './pages/PolytechnicPage.jsx'
import BtechPage from './pages/BtechPage.jsx'
import InternshipsPage from './pages/InternshipsPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import Notices from './pages/Notices.jsx'

function PlaceholderPage({ title }) {
  return (
    <section className="hero hero--simple">
      <div className="hero-text">
        <h1>{title}</h1>
        <p>This section will be implemented soon.</p>
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="app-shell">
      <header className="header">
        <div className="logo">BEU Management System</div>
        <nav className="nav">
          <NavLink to="/" className="nav-link">
            Academic Hub
          </NavLink>
          
          <NavLink to="/internships" className="nav-link">
            Internships
          </NavLink>
          <NavLink to="/Notices" className="nav-link">
            Notices
          </NavLink>
          <NavLink to="/admin" className="nav-link nav-link--primary">
           Login
          </NavLink>
        </nav>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/polytechnic" element={<PolytechnicPage />} />
          <Route path="/btech" element={<BtechPage />} />
          <Route path="/internships" element={<InternshipsPage />} />
          <Route path="/Notices" element={<Notices />} />
          <Route path="/admin" element={<LoginPage />} />
        </Routes>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} BEU Academic Hub</span>
      </footer>
    </div>
  )
}

export default App


