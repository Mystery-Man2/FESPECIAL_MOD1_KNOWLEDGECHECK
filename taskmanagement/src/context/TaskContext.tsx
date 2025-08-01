import React, { createContext, useState, useContext, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Task } from '../types/index';
import { useAuth0 } from '@auth0/auth0-react'; // Needed to check auth status for task loading

interface TaskContextType {
  tasks: Task[];
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  loading: boolean;
  error: string | null;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

interface TaskProviderProps {
  children: ReactNode;
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { isAuthenticated } = useAuth0(); // Use isAuthenticated to control data loading

  // Simulate fetching tasks (in a real app, this would be an API call)
  useEffect(() => {
    const fetchTasks = async () => {
      // Only attempt to load tasks if authenticated.
      // In a real app, this would trigger an API call to a protected endpoint.
      if (!isAuthenticated) {
        setTasks([]); // Clear tasks if logged out
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // --- Mock Data Simulation ---
        // In a real application, you'd make an API call here:
        // const accessToken = await getAccessTokenSilently(); // If your API needs an access token
        // const response = await fetch('/api/tasks', {
        //   headers: {
        //     Authorization: `Bearer ${accessToken}`,
        //     'Content-Type': 'application/json',
        //   },
        // });
        // if (!response.ok) throw new Error('Failed to fetch tasks');
        // const data: Task[] = await response.json();
        // setTasks(data);
        // --- End Mock Data Simulation ---

        // Simulating network delay and initial data load
        await new Promise(resolve => setTimeout(resolve, 500));
        const mockTasks: Task[] = [
          {
            id: 'task-1',
            title: 'Plan Team Meeting',
            description: 'Agenda for weekly sync-up',
            status: 'in-progress',
          },
          {
            id: 'task-2',
            title: 'Review Project Proposal',
            description: 'Check technical and budget sections',
            status: 'pending',
          },
          {
            id: 'task-3',
            title: 'Submit Expense Report',
            description: 'Consolidate all travel expenses for July',
            status: 'completed',
          },
        ];
        setTasks(mockTasks);

      } catch (err) {
        console.error("Error fetching tasks:", err);
        setError(err instanceof Error ? err.message : 'Failed to load tasks.');
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [isAuthenticated]); // Rerun effect if authentication status changes

  const addTask = (task: Task) => {
    // In a real app, you'd send this to your backend and then update local state
    setTasks(prevTasks => [...prevTasks, task]);
  };

  const updateTask = (updatedTask: Task) => {
    // In a real app, you'd send this to your backend and then update local state
    setTasks(prevTasks => prevTasks.map(task => (task.id === updatedTask.id ? updatedTask : task)));
  };

  const deleteTask = (id: string) => {
    // In a real app, you'd send this to your backend and then update local state
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  const value: TaskContextType = {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    loading,
    error,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};