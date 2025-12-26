import { useState } from 'react';
import { simulateGoogleAuth } from '../utils/dummyData';

export const useGoogleAuth = () => {
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const authenticate = async (): Promise<{ email: string; accessToken: string } | null> => {
    setIsAuthenticating(true);
    setError(null);

    try {
      // In production, this would use Google OAuth library
      // For now, we simulate the authentication
      const result = await simulateGoogleAuth();
      return result;
    } catch (err) {
      setError('Failed to authenticate with Google');
      console.error('Google authentication error:', err);
      return null;
    } finally {
      setIsAuthenticating(false);
    }
  };

  return {
    authenticate,
    isAuthenticating,
    error,
  };
};
