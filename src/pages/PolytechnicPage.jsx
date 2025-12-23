import { useState } from 'react'
import './PolytechnicPage.css'

const SEMESTERS = ['1', '2', '3', '4', '5', '6', '7', '8']
const BRANCHES = ['CSE', 'Civil', 'Mechanical', 'EEE', 'ECE']

function PolytechnicPage() {
  const [semester, setSemester] = useState('')
  const [branch, setBranch] = useState('')

  const reset = () => {
    setSemester('')
    setBranch('')
  }

  const showResourceOptions = semester && branch

  return (
    <>
      <section className="hero hero--simple">
        <div className="hero-text">
          <h1>Polytechnic Academic Hub</h1>
          <p>
            Access syllabus, free notes, PYQs, and notices for all BEU Polytechnic semesters and
            branches.
          </p>
        </div>
      </section>

      <section className="selection-panel">
        <div className="selection-header">
          <h2>Choose your semester and branch</h2>
          <button type="button" className="link-button" onClick={reset}>
            Reset
          </button>
        </div>

        <div className="selection-grid selection-grid--two">
          <div className="selection-card">
            <h3>1. Select Semester</h3>
            <div className="pill-group">
              {SEMESTERS.map(s => (
                <button
                  key={s}
                  type="button"
                  className={`pill ${semester === s ? 'pill--active' : ''}`}
                  onClick={() => setSemester(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="selection-card">
            <h3>2. Select Branch</h3>
            <div className="pill-group">
              {BRANCHES.map(b => (
                <button
                  key={b}
                  type="button"
                  className={`pill ${branch === b ? 'pill--active' : ''}`}
                  disabled={!semester}
                  onClick={() => setBranch(b)}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {showResourceOptions && (
        <section className="resources">
          <h2>
            Resources • Polytechnic • Semester {semester} • {branch}
          </h2>
          <div className="resource-grid">
            <button type="button" className="resource-card">
              <span className="resource-title">Syllabus</span>
              <span className="resource-subtitle">View &amp; download official syllabus</span>
            </button>
            <button type="button" className="resource-card">
              <span className="resource-title">Free Notes </span>
              <span className="resource-subtitle">Access curated notes by subject</span>
            </button>
            <button type="button" className="resource-card">
              <span className="resource-title">Free PYQ </span>
              <span className="resource-subtitle">Previous year questions by subject</span>
            </button>
           
          </div>
        </section>
      )}
    </>
  )
}

export default PolytechnicPage


