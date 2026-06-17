import React from 'react';
import ReactDOM from 'react-dom/client';
import StudentCard from './StudentCard'; // Imports your card component dynamically

const DashboardApp = () => {
  // Hardcoded mockup data matching your database collections requirements
  const studentsList = [
    { id: 1, name: "Ravi", age: 22, course: "MERN Stack", status: "Completed" },
    { id: 2, name: "Deepak", age: 23, course: "MERN Stack", status: "Pending" },
    { id: 3, name: "Anjali", age: 21, course: "Python", status: "Completed" },
    { id: 4, name: "Amit", age: 20, course: "Java", status: "Pending" }
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Student Information Dashboard</h1>
      <div style={styles.grid}>
        {studentsList.map((student) => (
          <StudentCard 
            key={student.id} 
            name={student.name}
            age={student.age}
            course={student.course}
            status={student.status}
          />
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { fontFamily: 'Segoe UI, sans-serif', backgroundColor: '#f7fafc', minHeight: '100vh', padding: '40px 20px', textAlign: 'center' },
  heading: { color: '#2d3748', marginBottom: '30px' },
  grid: { display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', maxWidth: '1200px', margin: '0 auto' }
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <DashboardApp />
  </React.StrictMode>
);