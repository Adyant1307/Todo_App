// LoginScreen.tsx
import React, { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import { login } from '../services/auth';
import { useDispatch } from 'react-redux';
import { setUser } from '../store/userSlice';

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const dispatch = useDispatch();

  const onLogin = async () => {
    try {
      const res = await login(email, password);
      dispatch(setUser({ uid: res.user.uid, email: res.user.email ?? undefined }));
    } catch (e: any) {
      setErr(e.message);
    }
  };

  return (
    <View style={{ padding: 16 }}>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      {!!err && <Text style={{ color: 'red' }}>{err}</Text>}
      <Button title="Login" onPress={onLogin} />
      <Button title="Register" onPress={() => navigation.navigate('Register')} />
    </View>
  );
};

export default LoginScreen;
