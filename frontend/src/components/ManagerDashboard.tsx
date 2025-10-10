import { useState, useEffect } from 'react';
import PendingRequests from './PendingRequests';
import styles from '../styles/Dashboard.module.css';

const ManagerDashboard = ({ user }) => {
  const [pendingRequests, setPendingRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPendingRequests = async () => {
    setLoading(true);
    try {
      
      const response = await fetch('http://localhost:3001/leave/pending', {
        headers: {
          'User-Id': user.id.toString(), 
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const requests = await response.json();
        setPendingRequests(requests);
      } else {
        console.log('Error fetching pending requests');
      }
    } catch (error) {
      console.log('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveReject = async (requestId, action) => {
    try {
      const response = await fetch(`http://localhost:3001/leave/approve/${requestId}`, {
        method: 'POST',
        headers: {
          'User-Id': user.id.toString(),
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ action })
      });

      if (response.ok) {
        fetchPendingRequests(); // Refresh the list
        alert(`Request ${action}d successfully!`);
      } else {
        const error = await response.json();
        alert(`Error: ${error.error}`);
      }
    } catch (error) {
      alert('Error processing request');
    }
  };

  useEffect(() => {
    fetchPendingRequests();
  }, []);

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h2>Manager Dashboard</h2>
        <p className={styles.pendingRequests}>Pending Leave Requests: {pendingRequests.length}</p>
        <button 
          onClick={fetchPendingRequests}
          className={styles.secondaryButton}
        >
          Refresh
        </button>
      </div>

      <PendingRequests
        requests={pendingRequests}
        loading={loading}
        onAction={handleApproveReject}
      />
    </div>
  );
};

export default ManagerDashboard;