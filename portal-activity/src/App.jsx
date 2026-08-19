import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar.jsx';    
import Home from './pages/Home.jsx';              
import Login from './pages/Login.jsx';            
import GradeEvaluation from './pages/GradeEvaluation.jsx';   
import PasswordChecker from './pages/PasswordChecker.jsx';   
import ElectricityBill from './pages/ElectricityBill.jsx';  
import AttendanceChecker from './pages/AttendanceChecker.jsx';

function App() {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    console.log('current page:', activePage);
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