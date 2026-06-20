import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useRouter, Link } from 'expo-router';
import { authService } from '../../services/auth.service';
import { useAuthStore } from '../../stores/useAuthStore';
import { DestricInput } from '../../components/ui-kit/DestricInput';
import { DestricButton } from '../../components/ui-kit/DestricButton';

export function SignupForm() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuthStore();
  const [globalError, setGlobalError] = useState<string | null>(null);
  
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  // Routing Guard
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace('/explore');
    }
  }, [isAuthenticated, isLoading, router]);

  const onSubmit = async (data: any) => {
    setGlobalError(null);
    try {
      const response = await authService.handleSignUp({ usernameOrEmail: data.email, password: data.password });
      if (!response.success) {
        setGlobalError(response.error || 'Signup failed');
      }
    } catch (error: any) {
      setGlobalError(error.message);
    }
  };

  const handleGoogleSignup = async () => {
    setGlobalError(null);
    try {
      const response = await authService.handleGoogleSignIn();
      if (!response.success) {
        setGlobalError(response.error || 'Google sign-up failed');
      }
    } catch (error: any) {
      setGlobalError(error.message);
    }
  };

  if (isLoading || isAuthenticated) return null; // Prevent flicker while redirecting

  return (
    <View className="flex flex-col gap-6">
      <View className="items-center mb-2">
        <Text className="text-2xl font-black text-zinc-50 tracking-tight">
          Join Destric
        </Text>
        <Text className="text-xs text-zinc-400 mt-1">
          Create your local identity.
        </Text>
      </View>

      <View className="flex flex-col gap-4">
        <Controller
          control={control}
          rules={{ required: 'Email is required' }}
          render={({ field: { onChange, onBlur, value } }) => (
            <DestricInput
              label="Email Address"
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="you@example.com"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.email?.message as string}
            />
          )}
          name="email"
        />
        
        <Controller
          control={control}
          rules={{ 
            required: 'Password is required',
            minLength: { value: 6, message: 'Must be at least 6 characters' }
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <DestricInput
              label="Password"
              secureTextEntry
              placeholder="••••••••"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.password?.message as string}
            />
          )}
          name="password"
        />

        {globalError ? (
          <View className="bg-red-500/10 border border-red-500/20 p-3 rounded-xl">
            <Text className="text-xs font-medium text-red-400 text-center">
              {globalError}
            </Text>
          </View>
        ) : null}

        <View className="pt-2">
          <DestricButton onPress={handleSubmit(onSubmit)} isLoading={isSubmitting}>
            Create Account
          </DestricButton>
        </View>
      </View>

      <View className="flex flex-row items-center gap-4 my-2">
        <View className="h-[1px] bg-zinc-800 flex-1" />
        <Text className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">or</Text>
        <View className="h-[1px] bg-zinc-800 flex-1" />
      </View>

      <DestricButton variant="outline" onPress={handleGoogleSignup}>
        Continue with Google
      </DestricButton>

      <Link href="/login" asChild>
        <Text className="text-xs font-medium text-zinc-400 text-center mt-2 p-2">
          Already have an account? Sign in
        </Text>
      </Link>
    </View>
  );
}
