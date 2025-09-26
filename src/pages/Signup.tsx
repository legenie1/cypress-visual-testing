import React, { useState, ChangeEvent, FormEvent } from 'react'
import { Link } from 'react-router-dom'

interface SignupFormData {
  firstName: string
  lastName: string
  email: string
  password: string
  confirmPassword: string
  department: string
  newsletter: boolean
  terms: boolean
}

interface PasswordStrength {
  strength: number
  label: string
  color: string
}

function Signup(): JSX.Element {
  const [currentStep, setCurrentStep] = useState<number>(1)
  const [formData, setFormData] = useState<SignupFormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    department: '',
    newsletter: false,
    terms: false
  })

  const totalSteps = 3

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const nextStep = (): void => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = (): void => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const getPasswordStrength = (password: string): PasswordStrength => {
    let strength = 0
    let label = 'Weak'
    let color = '#ff4757'
    
    if (password.length >= 8) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[0-9]/.test(password)) strength++
    if (/[^A-Za-z0-9]/.test(password)) strength++
    
    if (strength >= 3) {
      label = 'Strong'
      color = '#2ed573'
    } else if (strength >= 2) {
      label = 'Medium'
      color = '#ffa502'
    }
    
    return { strength, label, color }
  }

  const passwordStrength = getPasswordStrength(formData.password)

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  return (
    <div className="auth-container">
      <div className="auth-card" data-cy="signup-card">
        <h2 data-cy="signup-title">Create Your Account</h2>
        <div className="signup-steps" data-cy="signup-steps">
          {[1, 2, 3].map(step => (
            <div 
              key={step}
              className={`step ${step <= currentStep ? 'active' : ''}`} 
              data-step={step}
            >
              {step}
            </div>
          ))}
        </div>
        
        <form className="auth-form" data-cy="signup-form" onSubmit={handleSubmit}>
          <div className={`step-content ${currentStep === 1 ? 'active' : ''}`} data-step="1">
            <h3>Personal Information</h3>
            <div className="form-group">
              <label htmlFor="firstName">First Name</label>
              <input 
                type="text" 
                id="firstName"
                name="firstName"
                data-cy="first-name-input" 
                className="form-input"
                value={formData.firstName}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="lastName">Last Name</label>
              <input 
                type="text" 
                id="lastName"
                name="lastName"
                data-cy="last-name-input" 
                className="form-input"
                value={formData.lastName}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="signupEmail">Email Address</label>
              <input 
                type="email" 
                id="signupEmail"
                name="email"
                data-cy="signup-email-input" 
                className="form-input"
                value={formData.email}
                onChange={handleChange}
                required 
              />
            </div>
          </div>
          
          <div className={`step-content ${currentStep === 2 ? 'active' : ''}`} data-step="2">
            <h3>Security</h3>
            <div className="form-group">
              <label htmlFor="signupPassword">Password</label>
              <input 
                type="password" 
                id="signupPassword"
                name="password"
                data-cy="signup-password-input" 
                className="form-input"
                value={formData.password}
                onChange={handleChange}
                required 
              />
              <div className="password-strength" data-cy="password-strength">
                <div 
                  className="strength-bar"
                  style={{
                    width: `${(passwordStrength.strength / 4) * 100}%`,
                    backgroundColor: passwordStrength.color
                  }}
                ></div>
                <span className="strength-text">{passwordStrength.label}</span>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input 
                type="password" 
                id="confirmPassword"
                name="confirmPassword"
                data-cy="confirm-password-input" 
                className="form-input"
                value={formData.confirmPassword}
                onChange={handleChange}
                required 
              />
            </div>
          </div>
          
          <div className={`step-content ${currentStep === 3 ? 'active' : ''}`} data-step="3">
            <h3>Preferences</h3>
            <div className="form-group">
              <label htmlFor="department">Department</label>
              <select 
                id="department"
                name="department"
                data-cy="department-select" 
                className="form-input"
                value={formData.department}
                onChange={handleChange}
              >
                <option value="">Select Department</option>
                <option value="engineering">Engineering</option>
                <option value="marketing">Marketing</option>
                <option value="sales">Sales</option>
                <option value="hr">Human Resources</option>
              </select>
            </div>
            <div className="form-group form-checkbox">
              <input 
                type="checkbox" 
                id="newsletter"
                name="newsletter"
                data-cy="newsletter-checkbox"
                checked={formData.newsletter}
                onChange={handleChange}
              />
              <label htmlFor="newsletter">Subscribe to newsletter</label>
            </div>
            <div className="form-group form-checkbox">
              <input 
                type="checkbox" 
                id="terms"
                name="terms"
                data-cy="terms-checkbox"
                checked={formData.terms}
                onChange={handleChange}
                required
              />
              <label htmlFor="terms">I agree to the terms and conditions</label>
            </div>
          </div>
          
          <div className="form-buttons">
            <button 
              type="button" 
              className="btn btn-secondary" 
              data-cy="prev-button"
              onClick={prevStep}
              style={{ display: currentStep > 1 ? 'inline-block' : 'none' }}
            >
              Previous
            </button>
            <button 
              type="button" 
              className="btn btn-primary" 
              data-cy="next-button"
              onClick={nextStep}
              style={{ display: currentStep < totalSteps ? 'inline-block' : 'none' }}
            >
              Next
            </button>
            <button 
              type="submit" 
              className="btn btn-primary" 
              data-cy="submit-button"
              style={{ display: currentStep === totalSteps ? 'inline-block' : 'none' }}
            >
              Create Account
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Signup