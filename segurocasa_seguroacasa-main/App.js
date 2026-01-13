import React from 'react';
import MainNavigator from './src/navigation/MainNavigator';
import { AuthProvider } from './src/lib/userContext';

export default function App() {
  return (
    <AuthProvider>
      <MainNavigator />
    </AuthProvider>
  );
}
