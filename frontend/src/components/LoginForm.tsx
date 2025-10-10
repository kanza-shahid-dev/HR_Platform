import { useState } from 'react';
import styles from '../styles/Login.module.css';

const mockUsers = [
  { id: 2, name: "Kanza Manager", email: "kanza@company.com", password: "password123", role: "manager" },
  { id: 1, name: "Employee 1", email: "employee1@company.com", password: "password123", role: "employee" },
  { id: 3, name: "Employee 2", email: "employee2@company.com", password: "password123", role: "employee" },
];

const LoginForm = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const user = mockUsers.find(u => u.email === email && u.password === password);
    
    if (user) {
      onLogin(user);
    } else {
      setError('Invalid email or password');
    }
  };

  const handleQuickLogin = (user) => {
    onLogin(user);
  };

  return (
    <div className={styles.loginContainer}>
      <form onSubmit={handleSubmit} className={styles.loginForm}>
        <h2>Login to Leave System</h2>
        
        <div className={styles.formGroup}>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        
        <div className={styles.formGroup}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        
        {error && <div className={styles.error}>{error}</div>}
        
        <button type="submit" className={styles.loginButton}>
          Login
        </button>
      </form>

      <div className={styles.quickLogin}>
        <h3>Quick Login (for testing):</h3>
        {mockUsers.map(user => (
          <button
            key={user.id}
            onClick={() => handleQuickLogin(user)}
            className={styles.quickButton}
          >
            Login as {user.name} ({user.role})
          </button>
        ))}
      </div>
    </div>
  );
};

export default LoginForm;