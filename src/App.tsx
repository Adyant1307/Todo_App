// App.tsx
import React, { useEffect } from 'react';
import { Provider, useDispatch } from 'react-redux';
import { store } from './store';
import AppNavigator from './navigation/AppNavigator';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './services/firebase';
import { setUser, clearUser } from './store/userSlice';

const Root = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, user => {
      if (user) {
        dispatch(setUser({ uid: user.uid, email: user.email ?? undefined }));
      } else {
        dispatch(clearUser());
      }
    });
    return unsub;
  }, [dispatch]);

  return <AppNavigator />;
};

export default function App() {
  return (
    <Provider store={store}>
      <Root />
    </Provider>
  );
}
