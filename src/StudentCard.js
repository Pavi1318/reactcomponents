import React from 'react';

const StudentCard = ({ name, age, course, status }) => {
  return (
    <div style={styles.card}>
      <h3 style={styles.name}>{name}</h3>
      <p style={styles.text}><strong>Age:</strong> {age}</p>
      <p style={styles.text}><strong>Course:</strong> {course}</p>
      <p style={styles.text}>
        <strong>Status:</strong>{' '}
        <span style={status === 'Completed' ? styles.completed : styles.pending}>
          {status}
        </span>
      </p>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    padding: '20px',
    width: '260px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    textAlign: 'left'
  },
  name: { margin: '0 0 10px 0', color: '#1a202c', fontSize: '1.25rem' },
  text: { margin: '5px 0', color: '#4a5568', fontSize: '0.95rem' },
  completed: { color: '#2f855a', backgroundColor: '#f0fff4', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold' },
  pending: { color: '#c53030', backgroundColor: '#fff5f5', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold' }
};

export default StudentCard;