export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description?: string;
  createdAt: number;        
  scheduledAt?: number;     
  deadline?: number;        
  priority: Priority;
  completed: boolean;
  category?: string;
  tags?: string[];
  ownerId: string;          
}
