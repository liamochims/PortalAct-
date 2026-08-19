import React, { useState } from 'react'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [error, setError] = useState('')

  const sampleCredentials = {
    username: 'admin',
    password: '12345'
  }

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')

    if (username.trim() === '' || password.trim() === '') {
      setError('Please fill in all fields')
      return
    }

    if (username === sampleCredentials.username && password === sampleCredentials.password) {
      setIsLoggedIn(true)
      setUsername('')
      setPassword('')
    } else {
      setError('Invalid username or password')
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setError('')
  }

  return (
    <div className="activity-page">
      <h1>Login Authentication</h1>
      <p className="subtitle">Activity 1</p>

      {!isLoggedIn ? (
        <div className="card">
          <form onSubmit={handleLogin}>
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />

            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />

            {error && <div className="error-message">{error}</div>}

            <div className="button-group">
              <button type="submit" className="btn-primary">Login</button>
            </div>

            <div className="sample-creds">
              <strong>Sample credentials:</strong> Username: admin, Password: 12345
            </div>
          </form>
        </div>
      ) : (
        <div className="card logged-in">
          <h2>Welcome back! </h2>
          <p>You are now logged in.</p>
          <button onClick={handleLogout} className="btn-secondary">Logout</button>
        </div>
      )}
    </div>
  )
}

export default Login