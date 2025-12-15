// tasksSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Task } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface TasksState {
  items: Task[];
}

const initialState: TasksState = { items: [] };

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask(state, action: PayloadAction<Omit<Task, 'id' | 'createdAt'>>) {
      const payload = action.payload;
      const newTask: Task = {
        ...payload,
        id: uuidv4(),
        createdAt: Date.now(),
      };
      state.items.push(newTask);
    },
    updateTask(state, action: PayloadAction<{ id: string; changes: Partial<Task> }>) {
      const { id, changes } = action.payload;
      const idx = state.items.findIndex(t => t.id === id);
      if (idx >= 0) state.items[idx] = { ...state.items[idx], ...changes };
    },
    deleteTask(state, action: PayloadAction<string>) {
      state.items = state.items.filter(t => t.id !== action.payload);
    },
    toggleComplete(state, action: PayloadAction<string>) {
      const t = state.items.find(x => x.id === action.payload);
      if (t) t.completed = !t.completed;
    },
    setTasks(state, action: PayloadAction<Task[]>) {
      state.items = action.payload;
    },
    clearTasks(state) {
      state.items = [];
    },
  },
});

export const { addTask, updateTask, deleteTask, toggleComplete, setTasks, clearTasks } = tasksSlice.actions;
export default tasksSlice.reducer;
