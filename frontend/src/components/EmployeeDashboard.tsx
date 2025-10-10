import { useState, useEffect } from 'react';
import LeaveApplicationForm from './LeaveApplicationForm';
import styles from '../styles/Dashboard.module.css';

const EmployeeDashboard = ({ user }) => {
  const [loading, setLoading] = useState(false);

  const handleLeaveSubmit = async (leaveData) => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3001/leave/apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'User-Id': user.id.toString()
        },
        body: JSON.stringify(leaveData)
      });

      if (response.ok) {
        alert('Leave application submitted successfully!');
      } else {
        const error = await response.json();
        alert(`Error: ${error.error}`);
      }
    } catch (error) {
      alert('Error submitting leave application');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h2>Employee Dashboard</h2>
      </div>

        <LeaveApplicationForm 
          onSubmit={handleLeaveSubmit}
          loading={loading}
        />
     
    </div>
  );
};

export default EmployeeDashboard;