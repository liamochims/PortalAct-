import React, { useState } from 'react'

const AttendanceChecker = () => {
  const [employeeName, setEmployeeName] = useState('')
  const [timeIn, setTimeIn] = useState('')
  const [attendance, setAttendance] = useState(null)
  const [error, setError] = useState('')

  const checkAttendance = (time) => {
    if (time < 0 || time > 24) {
      return null
    }

    if (time <= 8.0) {
      return { status: 'On Time', color: '#059669', detail: 'Perfect attendance!' }
    } else if (time <= 8.15) {
      return { status: 'Late (Grace Period)', color: '#d97706', detail: '15-minute grace period' }
    } else if (time <= 9.0) {
      return { status: 'Late', color: '#f97316', detail: 'Arrived after grace period' }
    } else {
      return { status: 'Very Late', color: '#dc2626', detail: 'Significant lateness' }
    }
  }

  const formatTime = (time) => {
    const hours = Math.floor(time)
    const minutes = Math.round((time - hours) * 60)
    const period = hours >= 12 ? 'PM' : 'AM'
    const displayHours = hours > 12 ? hours - 12 : hours
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`
  }

  const handleCheck = (e) => {
    e.preventDefault()
    setError('')
    setAttendance(null)

    if (employeeName.trim() === '') {
      setError('Please enter employee name')
      return
    }

    const time = parseFloat(timeIn)
    if (isNaN(time) || time < 0 || time > 24) {
      setError('Please enter a valid time between 0 and 24 (e.g., 8.5 for 8:30 AM)')
      return
    }

    const result = checkAttendance(time)
    if (!result) {
      setError('Invalid time format')
      return
    }

    setAttendance({ 
      name: employeeName, 
      time: time,
      formattedTime: formatTime(time),
      ...result 
    })
  }

  const handleReset = () => {
    setEmployeeName('')
    setTimeIn('')
    setAttendance(null)
    setError('')
  }

  return (
    <div className="activity-page">
      <h1>Employee Attendance Checker</h1>
      <p className="subtitle">Activity 5</p>

      <div className="card">
        <form onSubmit={handleCheck}>
          <label>Employee Name</label>
          <input
            type="text"
            value={employeeName}
            onChange={(e) => setEmployeeName(e.target.value)}
            placeholder="Enter employee name"
          />

          <label>Time In</label>
          <input
            type="number"
            value={timeIn}
            onChange={(e) => setTimeIn(e.target.value)}
            placeholder="e.g. 8.5 = 8:30 AM"
            min="0"
            max="24"
            step="0.01"
          />
          <span className="hint">Enter time as decimal (e.g., 8.5 = 8:30 AM, 9.0 = 9:00 AM)</span>

          {error && <div className="error-message">{error}</div>}

          <div className="button-group">
            <button type="submit" className="btn-primary">Check Attendance</button>
            <button type="button" className="btn-secondary" onClick={handleReset}>Reset</button>
          </div>
        </form>

        {attendance && (
          <div className="result-card" style={{ borderColor: attendance.color }}>
            <h3>Attendance Status</h3>
            <p><strong>Employee:</strong> {attendance.name}</p>
            <p><strong>Time In:</strong> {attendance.formattedTime} ({attendance.time})</p>
            <div className="result-message" style={{ color: attendance.color }}>
              {attendance.emoji} {attendance.status}
            </div>
            <p style={{ color: '#666', marginTop: '4px' }}>{attendance.detail}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default AttendanceChecker