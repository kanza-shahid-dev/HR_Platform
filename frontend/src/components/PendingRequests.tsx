import styles from '../styles/Manager.module.css';

const PendingRequests = ({ requests, loading, onAction }) => {
  if (loading) {
    return <div className={styles.loading}>Loading pending requests...</div>;
  }

  if (requests.length === 0) {
    return <div className={styles.noRequests}>No pending leave requests</div>;
  }

  return (
    <div className={styles.requestsContainer}>
      <h3>Pending Leave Requests</h3>
      
      <div className={styles.requestsList}>
        {requests.map(request => (
          <div key={request.id} className={styles.requestCard}>
            <div className={styles.requestInfo}>
              <h4>{request.employeeName}</h4>
              <p><strong>Dates:</strong> {request.startDate} to {request.endDate}</p>
              <p><strong>Type:</strong> {request.type}</p>
              <p><strong>Days:</strong> {request.days}</p>
              <p><strong>Reason:</strong> {request.reason}</p>
              <p><strong>Submitted:</strong> {new Date(request.submittedAt).toLocaleDateString()}</p>
            </div>
            
            <div className={styles.actionButtons}>
              <button
                onClick={() => onAction(request.id, 'approve')}
                className={styles.approveButton}
              >
                Approve
              </button>
              <button
                onClick={() => onAction(request.id, 'reject')}
                className={styles.rejectButton}
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PendingRequests;