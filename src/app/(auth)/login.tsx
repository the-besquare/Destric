import React from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { useAuthForm } from '../../hooks/useAuthForm';
import { Link, useRouter } from 'expo-router';

export default function LoginScreen() {
  const { usernameOrEmail, setUsernameOrEmail, password, setPassword, isLoading, errorMessage, onSubmit } = useAuthForm();
  const router = useRouter();

  const handleLogin = async () => {
    const success = await onSubmit(false); // false = not sign up
    if (success) {
      router.replace('/'); // Example redirect on success
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-900">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1 justify-center px-6"
      >
        <View className="mb-10">
          <Text className="text-4xl font-bold text-white mb-2">Welcome Back</Text>
          <Text className="text-slate-400 text-base">Sign in to continue to Destric.</Text>
        </View>

        <View className="space-y-4 mb-6">
          <View>
            <TextInput
              className="w-full bg-slate-800 text-white px-4 py-4 rounded-xl border border-slate-700 focus:border-purple-500"
              placeholder="Username or Email"
              placeholderTextColor="#94a3b8"
              value={usernameOrEmail}
              onChangeText={setUsernameOrEmail}
              autoCapitalize="none"
              autoCorrect={false}
              editable={!isLoading}
            />
          </View>

          <View>
            <TextInput
              className="w-full bg-slate-800 text-white px-4 py-4 rounded-xl border border-slate-700 focus:border-purple-500"
              placeholder="Password"
              placeholderTextColor="#94a3b8"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              editable={!isLoading}
            />
          </View>

          {errorMessage && (
            <Text className="text-red-400 text-sm mt-1">{errorMessage}</Text>
          )}
        </View>

        <TouchableOpacity
          onPress={handleLogin}
          disabled={isLoading}
          className={`w-full py-4 rounded-xl items-center justify-center ${
            isLoading ? 'bg-purple-800 animate-pulse' : 'bg-purple-600 active:bg-purple-700'
          }`}
        >
          <Text className="text-white font-semibold text-lg">
            {isLoading ? "Signing In..." : "Sign In"}
          </Text>
        </TouchableOpacity>

        <View className="mt-8 flex-row justify-center">
          <Text className="text-slate-400">Don't have an account? </Text>
          <Link href="/(auth)/signup" asChild>
            <TouchableOpacity disabled={isLoading}>
              <Text className="text-purple-400 font-semibold">Sign Up</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
