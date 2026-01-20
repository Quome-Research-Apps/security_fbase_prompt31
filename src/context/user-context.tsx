"use client";

import React, { createContext, useContext, useState, useMemo } from 'react';

type UserTier = 'free' | 'premium';

interface UserContextType {
  tier: UserTier;
  toggleTier: () => void;
  userName: string;
}

const UserContext = createContext<UserContextType | null>(null);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tier, setTier] = useState<UserTier>('free');

  const toggleTier = () => {
    setTier(prevTier => (prevTier === 'free' ? 'premium' : 'free'));
  };

  const value = useMemo(() => ({
    tier,
    toggleTier,
    userName: 'Guest User',
  }), [tier]);

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
