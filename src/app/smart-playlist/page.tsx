'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { createSmartPlaylistAction } from '@/app/actions/smart-playlist-action';
import { PageHeader } from '@/components/ui/page-header';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Sparkles, Loader2, Music2 } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  message: '',
  errors: [],
  playlist: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Playlist
        </>
      )}
    </Button>
  );
}

export default function SmartPlaylistPage() {
  const [state, formAction] = useFormState(createSmartPlaylistAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message === 'error' && state.errors?.length) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.errors.join(', '),
      });
    }
  }, [state, toast]);

  return (
    <div>
      <PageHeader
        title="Smart Playlist Generator"
        description="Describe the vibe, and let AI create the perfect playlist for you."
      />

      <Card className="max-w-2xl">
        <CardContent className="pt-6">
          <form action={formAction} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="prompt">Playlist Prompt</Label>
              <Textarea
                id="prompt"
                name="prompt"
                placeholder="e.g., 'A rainy day, coffee shop, acoustic indie folk playlist' or 'Upbeat 80s synth-pop for a summer road trip'"
                rows={4}
              />
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      {state.message === 'success' && state.playlist && (
        <Card className="max-w-2xl mt-8">
          <CardHeader>
            <CardTitle className="font-headline text-primary flex items-center gap-2">
              <Music2 />
              Your Generated Playlist
            </CardTitle>
            <CardDescription>{state.playlist.playlistDescription}</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {state.playlist.songTitles.map((title, index) => (
                <li key={index} className="flex items-center gap-3 p-2 rounded-md hover:bg-muted/50">
                  <Sparkles className="h-4 w-4 text-accent" />
                  <span>{title}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
