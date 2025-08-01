import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';
import type { Task } from '../types/index';

const TaskDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { tasks, loading, error, deleteTask } = useTasks();

  if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}>Loading task details...</div>;
  if (error) return <div style={{ padding: '20px', color: 'red', textAlign: 'center' }}>Error: {error}</div>;

  const task = tasks.find((t: Task) => t.id === id);

  if (!task) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <p>Task not found.</p>
        <button onClick={() => navigate('/dashboard')} style={{ padding: '10px 15px', marginTop: '20px' }}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
      // In a real app, you'd also call your backend API here
      alert('Task deleted (frontend only)'); // For mock
      navigate('/dashboard'); // Redirect after deletion
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto', border: '1px solid #ccc', borderRadius: '8px', boxShadow: '2px 2px 8px rgba(0,0,0,0.1)' }}>
      <h1>Task Details</h1>
      <p><strong>Title:</strong> {task.title}</p>
      <p><strong>Description:</strong> {task.description || 'N/A'}</p>
      <p><strong>Status:</strong> {task.status.replace('-', ' ')}</p>

      <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
        <Link to={`/tasks/edit/${task.id}`}>
          <button style={{ padding: '10px 15px', backgroundColor: '#ffc107', color: 'black', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Edit Task
          </button>
        </Link>
        <button onClick={handleDelete} style={{ padding: '10px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Delete Task
        </button>
        <button onClick={() => navigate('/dashboard')} style={{ padding: '10px 15px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default TaskDetails;