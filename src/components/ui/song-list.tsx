"use client";

import type { Song } from '@/types';
import { usePlayer } from '@/context/player-context';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Clock, Music2, Play, Pause } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface SongListProps {
  songs: Song[];
  showAlbumArt?: boolean;
}

export function SongList({ songs, showAlbumArt = false }: SongListProps) {
  const { playSong, currentSong, isPlaying } = usePlayer();

  const handlePlay = (song: Song) => {
    playSong(song, songs);
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12">#</TableHead>
          {showAlbumArt && <TableHead className="w-20"></TableHead>}
          <TableHead>Title</TableHead>
          {!showAlbumArt && <TableHead>Album</TableHead>}
          <TableHead className="text-right">
            <Clock className="inline-block h-4 w-4" />
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {songs.map((song, index) => {
          const isActive = currentSong?.id === song.id;
          return (
            <TableRow
              key={song.id}
              className="group cursor-pointer"
              onClick={() => handlePlay(song)}
            >
              <TableCell className={cn("font-medium", isActive && "text-accent")}>
                <div className="relative flex items-center justify-center">
                  <span className="group-hover:hidden">{index + 1}</span>
                  <div className="absolute hidden group-hover:flex">
                     {isActive && isPlaying ? (
                       <Pause size={16} className="text-accent"/>
                     ) : (
                       <Play size={16} className={cn(isActive && "text-accent")}/>
                     )}
                  </div>
                </div>
              </TableCell>
               {showAlbumArt && (
                <TableCell>
                  <Image src={song.albumArt} alt={song.album} width={40} height={40} className="rounded-md" data-ai-hint="album art"/>
                </TableCell>
              )}
              <TableCell>
                <div className="flex flex-col">
                  <span className={cn("font-semibold", isActive && "text-accent")}>{song.title}</span>
                  <span className="text-sm text-muted-foreground">{song.artist}</span>
                </div>
              </TableCell>
              {!showAlbumArt && <TableCell className="text-muted-foreground">{song.album}</TableCell>}
              <TableCell className="text-right text-muted-foreground">{song.duration}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
