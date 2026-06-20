import { useState } from 'react';
import { authService } from '../services/auth.service';

export function useAuthForm() {
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
  const onSubmit = async (isSignUp: boolean) => {
    if (isLoading) return; // Prevent double submission immediately
    setIsLoading(true);
    setErrorMessage(null);

    const action = isSignUp 
      ? authService.handleSignUp({ usernameOrEmail, password }) 
      : authService.handleSignIn({ usernameOrEmail, password });

    const result = await action;

    setIsLoading(false);
    if (!result.success) {
      setErrorMessage(result.error || "An unexpected error occurred.");
      return false; // Useful if the caller wants to know if it failed
    } else {
      // Proceed seamlessly to the application
      return true;
    }
  };

  return { usernameOrEmail, setUsernameOrEmail, password, setPassword, isLoading, errorMessage, onSubmit };
}
