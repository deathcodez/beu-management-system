import { useState } from 'react'
import './LoginPage.css'

function LoginPage() {
  const [loginType, setLoginType] = useState('') // 'student' or 'admin'

  return (
    <>
      <section className="hero hero--simple">
        <div className="hero-text">
          <h1>Login</h1>
          <p>Choose your login type to continue</p>
        </div>
      </section>

      <section className="login-options">
        <div className="login-grid">
          <button
            type="button"
            className={`login-card ${loginType === 'student' ? 'login-card--active' : ''}`}
            onClick={() => setLoginType('student')}
          >
            <div className="login-icon">👤</div>
            <h2>Login as Student</h2>
            <p>Access your academic resources, notes, and notices</p>
          </button>

          <button
            type="button"
            className={`login-card ${loginType === 'admin' ? 'login-card--active' : ''}`}
            onClick={() => setLoginType('admin')}
          >
            <div className="login-icon">🔐</div>
            <h2>Login as Admin</h2>
            <p>Manage content, upload resources, and administer the system</p>
          </button>
        </div>

        {loginType && (
          <div className="login-form-container">
            <div className="login-form">
              <h3>Login as {loginType === 'student' ? 'Student' : 'Admin'}</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  // Handle login logic here
                  alert(`Login as ${loginType} - Form submission will be implemented`)
                }}
              >
                <div className="form-group">
                  <label htmlFor="username">Username / Email</label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    placeholder={`Enter your ${loginType === 'student' ? 'student' : 'admin'} username`}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    required
                  />
                </div>
                <button type="submit" className="submit-button">
                  Login
                </button>
              </form>
              <button
                type="button"
                className="link-button back-button"
                onClick={() => setLoginType('')}
              >
                ← Back to options
              </button>
            </div>
          </div>
        )}
      </section>
    </>
  )
}

export default LoginPage

