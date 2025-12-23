import { useNavigate } from 'react-router-dom'
import './HomePage.css'

function HomePage() {
  const navigate = useNavigate()

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>BEU Academic Hub</h1>
          <p>
            One place for Polytechnic and B.Tech students to access syllabus, notes, PYQs, and
            notices.
          </p>
        </div>
        <div className="hero-actions">
          <button
            type="button"
            className="hero-button hero-button--active"
            onClick={() => navigate('/polytechnic')}
          >
            POLYTECHNIC STUDENTS
          </button>
          <button
            type="button"
            className="hero-button"
            onClick={() => navigate('/btech')}
          >
            B.TECH STUDENTS
          </button>
        </div>
      </section>
    </>
  )
}

export default HomePage


