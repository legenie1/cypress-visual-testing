import React from 'react'
import { Link } from 'react-router-dom'

function Home(): JSX.Element {
  return (
    <>
      <div className="hero-section">
        <h1 data-cy="main-title">Visual Testing Demo</h1>
        <p data-cy="main-description">
          This application demonstrates Cypress visual regression testing with various UI components and interactions.
        </p>
        <div className="cta-buttons">
          <Link to="/login" className="btn btn-primary" data-cy="get-started-btn">
            Get Started
          </Link>
          <Link to="/employees" className="btn btn-secondary" data-cy="view-demo-btn">
            View Demo
          </Link>
        </div>
      </div>

      <div className="features-grid">
        <div className="feature-card" data-cy="login-feature">
          <h3>Login System</h3>
          <p>Test authentication forms and validation states</p>
          <Link to="/login" className="feature-link">Try Login →</Link>
        </div>
        <div className="feature-card" data-cy="signup-feature">
          <h3>Registration</h3>
          <p>Multi-step forms with visual feedback</p>
          <Link to="/signup" className="feature-link">Try Signup →</Link>
        </div>
        <div className="feature-card" data-cy="crud-feature">
          <h3>Employee Management</h3>
          <p>CRUD operations with dynamic UI updates</p>
          <Link to="/employees" className="feature-link">Manage Employees →</Link>
        </div>
      </div>
    </>
  )
}

export default Home