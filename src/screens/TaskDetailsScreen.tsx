// TaskDetailScreen.tsx
import React from 'react';
import { View, Text, Button } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

const TaskDetailScreen = ({ route, navigation }: any) => {
  const { taskId } = route.params;
  const task = useSelector((s: RootState) => s.tasks.items.find(t => t.id === taskId));
  if (!task) return <Text>Task not found</Text>;

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>{task.title}</Text>
      <Text>{task.description}</Text>
      <Text>Priority: {task.priority}</Text>
      <Text>Completed: {String(task.completed)}</Text>
      {!!task.deadline && <Text>Deadline: {new Date(task.deadline).toLocaleString()}</Text>}
      {!!task.scheduledAt && <Text>Scheduled: {new Date(task.scheduledAt).toLocaleString()}</Text>}
      <Button title="Edit" onPress={() => navigation.navigate('TaskForm', { taskId: task.id })} />
    </View>
  );
};

export default TaskDetailScreen;
