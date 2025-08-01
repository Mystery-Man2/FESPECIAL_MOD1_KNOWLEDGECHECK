import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import type { Task, TaskFormData } from '../types/index';
import { useTasks } from '../context/TaskContext';

// Schema for form validation
const taskSchema = yup.object().shape({
  title: yup.string().required('Title is required').min(3, 'Title must be at least 3 characters'),
  description: yup.string().optional().max(500, 'Description cannot exceed 500 characters'),
  status: yup.string().oneOf(['pending', 'in-progress', 'completed']).required('Status is required'),
});

const TaskCreateEdit: React.FC = () => {
  const { id } = useParams<{ id: string }>(); // 'id' will be present for editing
  const navigate = useNavigate();
  const { tasks, addTask, updateTask } = useTasks();

  const isEditMode = !!id;
  const currentTask = isEditMode ? tasks.find(task => task.id === id) : undefined;

  const { register, handleSubmit, formState: { errors }, reset } = useForm<TaskFormData>({
    resolver: yupResolver(taskSchema),
    defaultValues: {
      title: '',
      description: '',
      status: 'pending',
    }
  });

  useEffect(() => {
    if (isEditMode && currentTask) {
      reset({
        title: currentTask.title,
        description: currentTask.description,
        status: currentTask.status,
      });
    } else if (!isEditMode) {
      // Clear form for new task if navigating from edit to new
      reset({
        title: '',
        description: '',
        status: 'pending',
      });
    }
  }, [isEditMode, currentTask, reset]);

  const onSubmit: SubmitHandler<TaskFormData> = (data) => {
    if (isEditMode && currentTask) {
      const updatedTask: Task = {
        ...currentTask,
        ...data,
      };
      updateTask(updatedTask);
      alert('Task updated (frontend only)'); // For mock
    } else {
      const newTask: Task = {
        id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`, // More unique ID
        ...data
      };
      addTask(newTask);
      alert('Task created (frontend only)'); // For mock
    }
    navigate('/dashboard'); // Redirect to dashboard after submission
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto', border: '1px solid #ccc', borderRadius: '8px', boxShadow: '2px 2px 8px rgba(0,0,0,0.1)' }}>
      <h1>{isEditMode ? 'Edit Task' : 'Create New Task'}</h1>
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label htmlFor="title" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Title:</label>
          <input id="title" type="text" {...register('title')} style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }} />
          {errors.title && <p style={{ color: 'red', fontSize: '0.9em', marginTop: '5px' }}>{errors.title.message}</p>}
        </div>
        <div>
          <label htmlFor="description" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Description:</label>
          <textarea id="description" {...register('description')} rows={4} style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}></textarea>
          {errors.description && <p style={{ color: 'red', fontSize: '0.9em', marginTop: '5px' }}>{errors.description.message}</p>}
        </div>
        <div>
          <label htmlFor="status" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Status:</label>
          <select id="status" {...register('status')} style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          {errors.status && <p style={{ color: 'red', fontSize: '0.9em', marginTop: '5px' }}>{errors.status.message}</p>}
        </div>
        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          <button type="submit" style={{ padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            {isEditMode ? 'Update Task' : 'Create Task'}
          </button>
          <button type="button" onClick={() => navigate('/dashboard')} style={{ padding: '10px 15px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskCreateEdit;