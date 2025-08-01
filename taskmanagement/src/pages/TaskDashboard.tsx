import React from 'react';
import { Link } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';
import type { Task } from '../types/index';

const TaskDashboard: React.FC = () => {
  const { tasks, loading, error, deleteTask } = useTasks();

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(id);
      // In a real app, you'd also call your backend API here
      alert('Task deleted (frontend only)'); // For mock
    }
  };

  if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}>Loading tasks...</div>;
  if (error) return <div style={{ padding: '20px', color: 'red', textAlign: 'center' }}>Error: {error}</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Task Dashboard</h1>
      <Link to="/tasks/new" style={{ textDecoration: 'none' }}>
        <button style={{ padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginBottom: '20px' }}>
          Create New Task
        </button>
      </Link>

      {tasks.length === 0 ? (
        <p>No tasks found. Start by creating one!</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {tasks.map((task: Task) => (
            <div key={task.id} style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '15px', boxShadow: '2px 2px 8px rgba(0,0,0,0.1)' }}>
              <h3 style={{ marginBlockStart: '0', marginBlockEnd: '10px', color: '#333' }}>{task.title}</h3>
              <p style={{ fontSize: '0.9em', color: '#666' }}>Status: <strong>{task.status.replace('-', ' ')}</strong></p>
              <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to={`/tasks/${task.id}`} style={{ textDecoration: 'none' }}>
                  <button style={{ padding: '8px 12px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    View
                  </button>
                </Link>
                <Link to={`/tasks/edit/${task.id}`} style={{ textDecoration: 'none' }}>
                  <button style={{ padding: '8px 12px', backgroundColor: '#ffc107', color: 'black', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Edit
                  </button>
                </Link>
                <button onClick={() => handleDelete(task.id)} style={{ padding: '8px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskDashboard;