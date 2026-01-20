"use client";

import { UserProvider } from '@/context/user-context';
import { PlayerProvider } from '@/context/player-context';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <UserProvider>
      <PlayerProvider>{children}</PlayerProvider>
    </UserProvider>
  );
}
