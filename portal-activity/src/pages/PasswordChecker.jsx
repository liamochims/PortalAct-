import React, { useState } from 'react'

const PasswordChecker = () => {
  const [password, setPassword] = useState('')
  const [strength, setStrength] = useState(null)

  const checkStrength = (pwd) => {
    const length = pwd.length
    
    if (length === 0) return { level: 'None', className: '' }
    else if (length < 4) return { level: 'Weak', className: 'weak' }
    else if (length < 8) return { level: 'Medium', className: 'medium' }
    else return { level: 'Strong', className: 'strong' }
  }

  const handlePasswordChange = (e) => {
    const value = e.target.value
    setPassword(value)
    
    if (value.length > 0) {
      setStrength(checkStrength(value))
    } else {
      setStrength(null)
    }
  }

  const handleCheck = (e) => {
    e.preventDefault()
    if (password.length === 0) {
      setStrength({ level: 'None', className: '' })
    } else {
      setStrength(checkStrength(password))
    }
  }

  const handleClear = () => {
    setPassword('')
    setStrength(null)
  }

  return (
    <div className="activity-page">
      <h1>Password Strength Checker</h1>
      <p className="subtitle">Activity 3</p>

      <div className="card">
        <form onSubmit={handleCheck}>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={handlePasswordChange}
            placeholder="Enter password"
          />
          <div className="char-count">Character count: {password.length}</div>

          <div className="button-group">
            <button type="submit" className="btn-primary">Check Password</button>
            <button type="button" className="btn-secondary" onClick={handleClear}>Clear</button>
          </div>
        </form>

        {strength && strength.className && (
          <div className={`strength-bar ${strength.className}`}>
            {strength.level}
          </div>
        )}
      </div>
    </div>
  )
}

export default PasswordChecker