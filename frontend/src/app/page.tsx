'use client'
import { useState, useEffect } from 'react';
import LoginForm from '../components/LoginForm';
import EmployeeDashboard from '../components/EmployeeDashboard';
import ManagerDashboard from '../components/ManagerDashboard';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  if (!user) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Leave Management System</h1>
        <div className={styles.userInfo}>
          <span>Welcome, {user.name} ({user.role})</span>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </header>
      
      <main className={styles.main}>
        {user.role === 'employee' ? (
          <EmployeeDashboard user={user} />
        ) : (
          <ManagerDashboard user={user} />
        )}
      </main>
    </div>
  );
}