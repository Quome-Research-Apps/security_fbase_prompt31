'use client';

import Image from 'next/image';
import { usePlayer } from '@/context/player-context';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Heart,
} from 'lucide-react';

export function MusicPlayer() {
  const { currentSong, isPlaying, togglePlay, playNext, playPrevious } = usePlayer();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-20 h-24 border-t bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto grid h-full grid-cols-3 items-center px-4">
        <div className="flex items-center gap-3">
          {currentSong && (
            <>
              <Image
                src={currentSong.albumArt}
                alt={currentSong.album}
                width={56}
                height={56}
                className="rounded-md"
                data-ai-hint="album art"
              />
              <div>
                <p className="font-semibold">{currentSong.title}</p>
                <p className="text-sm text-muted-foreground">
                  {currentSong.artist}
                </p>
              </div>
              <Button variant="ghost" size="icon">
                <Heart className="h-5 w-5" />
              </Button>
            </>
          )}
        </div>

        <div className="flex flex-col items-center justify-center gap-2">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={playPrevious}>
              <SkipBack className="h-5 w-5" />
            </Button>
            <Button
              variant="default"
              size="icon"
              className="h-12 w-12 rounded-full"
              onClick={togglePlay}
            >
              {isPlaying ? (
                <Pause className="h-6 w-6" />
              ) : (
                <Play className="h-6 w-6" />
              )}
            </Button>
            <Button variant="ghost" size="icon" onClick={playNext}>
              <SkipForward className="h-5 w-5" />
            </Button>
          </div>
          <div className="flex w-full max-w-md items-center gap-2 text-xs">
            <span>{currentSong ? '1:23' : '0:00'}</span>
            <Slider defaultValue={[33]} max={100} step={1} disabled={!currentSong} />
            <span>{currentSong ? currentSong.duration : '0:00'}</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          <Volume2 className="h-5 w-5" />
          <Slider className="w-24" defaultValue={[50]} max={100} step={1} />
        </div>
      </div>
    </div>
  );
}
