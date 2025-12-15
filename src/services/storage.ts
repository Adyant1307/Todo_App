import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types';

const TASKS_KEY = '@tasks_v1';

export const saveTasks = async (tasks: Task[]) => {
  await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};

export const loadTasks = async (): Promise<Task[]|null> => {
  const s = await AsyncStorage.getItem(TASKS_KEY);
  return s ? JSON.parse(s) : null;
};
