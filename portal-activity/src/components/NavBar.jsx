import React from 'react'

const Navbar = ({ activePage, setActivePage }) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'login', label: 'Activity 1' },
    { id: 'grade', label: 'Activity 2' },
    { id: 'password', label: 'Activity 3' },
    { id: 'electricity', label: 'Activity 4' },
    { id: 'attendance', label: 'Activity 5' }
  ]

  return (
    <nav className="navbar">
      <div className="nav-brand">React Activity Portal</div>
      <div className="nav-links">
        {navItems.map(item => (
          <button
            key={item.id}
            className={activePage === item.id ? 'active' : ''}
            onClick={() => setActivePage(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  )
}

export default Navbar