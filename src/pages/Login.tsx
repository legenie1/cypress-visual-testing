import React, { useState, ChangeEvent, FormEvent } from 'react'
import { Link } from 'react-router-dom'

interface LoginFormData {
  email: string
  password: string
  remember: boolean
}

function Login(): JSX.Element {
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
    remember: false
  })
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [showSuccess, setShowSuccess] = useState<boolean>(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault()
    setIsLoading(true)
    
    setTimeout(() => {
      setIsLoading(false)
      setShowSuccess(true)
    }, 2000)
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  if (showSuccess) {
    return (
      <div className="auth-container">
        <div className="auth-card" data-cy="login-card">
          <div className="success-message" data-cy="success-message">
            <h3>Welcome back!</h3>
            <p>You have successfully logged in.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="auth-container">
      <div className="auth-card" data-cy="login-card">
        <h2 data-cy="login-title">Login to Your Account</h2>
        <form className="auth-form" data-cy="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email"
              name="email"
              data-cy="email-input"
              className="form-input"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <span className="error-message" data-cy="email-error"></span>
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password"
              name="password"
              data-cy="password-input"
              className="form-input"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <span className="error-message" data-cy="password-error"></span>
          </div>
          
          <div className="form-group form-checkbox">
            <input 
              type="checkbox" 
              id="remember"
              name="remember"
              data-cy="remember-checkbox"
              checked={formData.remember}
              onChange={handleChange}
            />
            <label htmlFor="remember">Remember me</label>
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary btn-full" 
            data-cy="login-button"
            disabled={isLoading}
          >
            <span className="btn-text" style={{ display: isLoading ? 'none' : 'inline' }}>
              Sign In
            </span>
            <span className="btn-loading" style={{ display: isLoading ? 'inline' : 'none' }}>
              Signing in...
            </span>
          </button>
          
          <div className="auth-links">
            <a href="#forgot" data-cy="forgot-password-link">Forgot password?</a>
            <Link to="/signup" data-cy="signup-link">Don't have an account? Sign up</Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login