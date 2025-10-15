'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
  mode?: 'protected' | 'guest'; // 'protected' = requires login, 'guest' = unauthenticated only
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  mode = 'protected',
}) => {
  const user = useAuthStore((state) => state.user);
  const router = useRouter();

  useEffect(() => {
    if (mode === 'protected' && !user) {
      // User must be logged in to view protected pages
      router.replace('/signin');
      return;
    }

    if (mode === 'guest' && user) {
      // Logged-in users cannot view guest-only pages like SignIn
      router.replace('/dashboard');
    }
  }, [user, router, mode]);

  // Only render children when the correct condition is met
  const isAuthorized =
    (mode === 'protected' && !!user) || (mode === 'guest' && !user);   

  if (!isAuthorized) {
    return <p className="text-center mt-10">Redirecting...</p>;
  }

  return <>{children}</>;
};
