// TaskFormScreen.tsx
import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, Picker, Platform, Text } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useDispatch } from 'react-redux';
import { addTask, updateTask } from '../store/tasksSlice';
import { Priority } from '../types';
import { RootState } from '../store';
import { useSelector } from 'react-redux';

const priorities: Priority[] = ['low', 'medium', 'high'];

const TaskFormScreen = ({ navigation, route }: any) => {
  const editingId = route.params?.taskId;
  const tasks = useSelector((s: RootState) => s.tasks.items);
  const editing = tasks.find(t => t.id === editingId);
  const [title, setTitle] = useState(editing?.title ?? '');
  const [description, setDescription] = useState(editing?.description ?? '');
  const [scheduledAt, setScheduledAt] = useState<number | undefined>(editing?.scheduledAt);
  const [deadline, setDeadline] = useState<number | undefined>(editing?.deadline);
  const [priority, setPriority] = useState<Priority>(editing?.priority ?? 'medium');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isDeadline, setIsDeadline] = useState(false);
  const dispatch = useDispatch();

  const onSave = () => {
    if (!title.trim()) return alert('Title required');
    const base = {
      title,
      description,
      scheduledAt,
      deadline,
      priority,
      completed: editing?.completed ?? false,
      ownerId: 'local',
    };
    if (editing) {
      dispatch(updateTask({ id: editing.id, changes: base }));
    } else {
      dispatch(addTask(base));
    }
    navigation.goBack();
  };

  return (
    <View style={{ padding: 16 }}>
      <TextInput placeholder="Title" value={title} onChangeText={setTitle} />
      <TextInput placeholder="Description" value={description} onChangeText={setDescription} />
      <Text>Priority</Text>
      <Picker selectedValue={priority} onValueChange={(v) => setPriority(v as Priority)}>
        {priorities.map(p => <Picker.Item key={p} label={p} value={p} />)}
      </Picker>

      <Button title="Set Scheduled Date" onPress={() => { setIsDeadline(false); setShowDatePicker(true); }} />
      <Button title="Set Deadline" onPress={() => { setIsDeadline(true); setShowDatePicker(true); }} />

      {showDatePicker && (
        <DateTimePicker
          value={new Date()}
          mode="datetime"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(_, date) => {
            setShowDatePicker(false);
            if (!date) return;
            if (isDeadline) setDeadline(date.getTime());
            else setScheduledAt(date.getTime());
          }}
        />
      )}

      <Button title="Save" onPress={onSave} />
    </View>
  );
};

export default TaskFormScreen;
