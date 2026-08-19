import React, { useState } from 'react';
import './App.css';
import Navbar from './Navbar.jsx';
import Home from './Home.jsx';
import Login from './Login.jsx';
import GradeEvaluation from './GradeEvaluation.jsx';
import PasswordChecker from './PasswordChecker.jsx';
import ElectricityBill from './ElectricityBill.jsx';
import AttendanceChecker from './AttendanceChecker.jsx';

function App() {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home setActivePage={setActivePage} />;
      case 'login':
        return <Login />;
      case 'grade':
        return <GradeEvaluation />;
      case 'password':
        return <PasswordChecker />;
      case 'electricity':
        return <ElectricityBill />;
      case 'attendance':
        return <AttendanceChecker />;
      default:
        return <Home setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="App">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main className="content">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;