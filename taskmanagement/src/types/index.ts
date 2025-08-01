export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';

}

export interface UserProfile {
  id: string;
  email: string;
  name?: string;
  picture?: string;
  sub?: string;
}

export interface TaskFormData {
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
}