import React from 'react';
import { AuthLayout } from '../features/identity/AuthLayout';
import { SignupForm } from '../features/identity/SignupForm';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

export default function SignupScreen() {
  return (
    <>
      <StatusBar style="light" />
      <SafeAreaView style={{ flex: 1, backgroundColor: '#09090b' }}>
        <AuthLayout>
          <SignupForm />
        </AuthLayout>
      </SafeAreaView>
    </>
  );
}
