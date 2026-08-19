import React from 'react'

const Home = ({ setActivePage }) => {
  const activities = [
    { 
      id: 'login', 
      title: 'Login Authentication', 
      desc: 'Validate username and password with login/logout state' 
    },
    { 
      id: 'grade', 
      title: 'Student Grade Evaluation', 
      desc: 'Evaluate scores from Excellent to Failed with range validation' 
    },
    { 
      id: 'password', 
      title: 'Password Strength Checker', 
      desc: 'Classify password strength as Weak, Medium, or Strong' 
    },
    { 
      id: 'electricity', 
      title: 'Electricity Bill Calculator', 
      desc: 'Compute bill from kWh consumption across tiered rates' 
    },
    { 
      id: 'attendance', 
      title: 'Employee Attendance Checker', 
      desc: 'Check employee time-in and determine attendance status' 
    }
  ]

  return (
    <div className="home-page">
      <h1>React Activity Portal</h1>
      <p>Five interactive React activities demonstrating state, events, conditional logic, validation, and calculations.</p>
      
      <div className="activities-grid">
        {activities.map((activity) => (
          <div key={activity.id} className="activity-card">
            <h3>{activity.title}</h3>
            <p>{activity.desc}</p>
            <button 
              className="open-btn" 
              onClick={() => setActivePage(activity.id)}
            >
              Open Activity
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home