'use client';
import { useUser } from '@/context/user-context';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Crown } from 'lucide-react';

export function AdBanner() {
  const { tier, toggleTier } = useUser();

  if (tier === 'premium') {
    return null;
  }

  return (
    <Card className="p-4 bg-gradient-to-r from-primary to-accent/80 text-primary-foreground">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-headline font-semibold">Go Premium</h3>
          <p className="text-sm">Enjoy ad-free music, offline downloads, and more.</p>
        </div>
        <Button variant="secondary" onClick={toggleTier}>
          <Crown className="mr-2 h-4 w-4"/>
          Upgrade Now
        </Button>
      </div>
    </Card>
  );
}
