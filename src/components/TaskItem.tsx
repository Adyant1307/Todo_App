// TaskItem.tsx
import React from 'react';
import { View, Text, TouchableOpacity, Button } from 'react-native';
import { Task } from '../types';

const TaskItem = ({ task, onToggle, onDelete, onPress }: { task: Task; onToggle: () => void; onDelete: () => void; onPress: () => void; }) => {
  return (
    <TouchableOpacity onPress={onPress} style={{ padding: 12, borderBottomWidth: 1 }}>
      const priorityColors: any = {
  high: '#ff4d4d',
  medium: '#ffb84d',
  low: '#4dff88'
};

<View style={{ 
  flexDirection: 'row',
  backgroundColor: '#1a1a1a',
  padding: 16,
  borderRadius: 14,
  marginVertical: 8,
  shadowColor: '#000',
  shadowOpacity: 0.15,
  shadowRadius: 6,
  shadowOffset: { width: 0, height: 3 },
  elevation: 4,
}}>
  
  {/* Priority accent bar */}
  <View style={{
    width: 6,
    borderRadius: 4,
    backgroundColor: priorityColors[task.priority],
    marginRight: 12,
  }} />

  {<Text style={{
  color: '#fff',
  fontWeight: 'bold',
  opacity: task.completed ? 0.5 : 1,
  textDecorationLine: task.completed ? 'line-through' : 'none',
}}>
  {task.title}
</Text>

{task.completed && (
  <Ionicons name="checkmark-circle" size={24} color="#4dff88" />
)}
}

    </TouchableOpacity>
  );
};

export default TaskItem;
