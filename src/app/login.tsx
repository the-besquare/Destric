import React from 'react';
import { AuthLayout } from '../features/identity/AuthLayout';
import { LoginForm } from '../features/identity/LoginForm';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

export default function LoginScreen() {
  return (
    <>
      <StatusBar style="light" />
      <SafeAreaView style={{ flex: 1, backgroundColor: '#09090b' }}>
        <AuthLayout>
          <LoginForm />
        </AuthLayout>
      </SafeAreaView>
    </>
  );
}
