// TaskItem.tsx
import React from 'react';
import { View, Text, TouchableOpacity, Button } from 'react-native';
import { Task } from '../types';

const TaskItem = ({ task, onToggle, onDelete, onPress }: { task: Task; onToggle: () => void; onDelete: () => void; onPress: () => void; }) => {
  return (
    <TouchableOpacity onPress={onPress} style={{ padding: 12, borderBottomWidth: 1 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ fontWeight: 'bold', textDecorationLine: task.completed ? 'line-through' : 'none' }}>{task.title}</Text>
        <Text>{task.priority}</Text>
      </View>
      <Text>{task.description}</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
        <Button title={task.completed ? 'Unmark' : 'Complete'} onPress={onToggle} />
        <Button title="Delete" onPress={onDelete} />
      </View>
    </TouchableOpacity>
  );
};

export default TaskItem;
