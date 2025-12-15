// TaskListScreen.tsx
import React, { useMemo, useState } from 'react';
import { View, FlatList, Text, Button, TouchableOpacity } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import TaskItem from '../components/TaskItem';
import { deleteTask, toggleComplete } from '../store/tasksSlice';
import { logout } from '../services/auth';
import { clearUser } from '../store/userSlice';
import { sortTasksByMix } from '../utils/sort';

const TaskListScreen = ({ navigation }: any) => {
  const tasks = useSelector((s: RootState) => s.tasks.items);
  const [filter, setFilter] = useState<'all'|'pending'|'completed'>('all');
  const sorted = useMemo(() => sortTasksByMix(tasks), [tasks]);

  const filtered = sorted.filter(t => {
    if (filter === 'all') return true;
    if (filter === 'pending') return !t.completed;
    return t.completed;
  });

  const dispatch = useDispatch();

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Button title="New Task" onPress={() => navigation.navigate('TaskForm')} />
        <Button title="Logout" onPress={async () => { await logout(); dispatch(clearUser()); }} />
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginVertical: 8 }}>
        <Button title="All" onPress={() => setFilter('all')} />
        <Button title="Pending" onPress={() => setFilter('pending')} />
        <Button title="Completed" onPress={() => setFilter('completed')} />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={() => dispatch(toggleComplete(item.id))}
            onDelete={() => dispatch(deleteTask(item.id))}
            onPress={() => navigation.navigate('TaskDetail', { taskId: item.id })}
          />
        )}
        ListEmptyComponent={<Text>No tasks yet</Text>}
      />
    </View>
  );
};

export default TaskListScreen;
