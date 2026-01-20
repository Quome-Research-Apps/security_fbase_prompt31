'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/ui/page-header';
import { songs, albums, artists } from '@/lib/data';
import { SongList } from '@/components/ui/song-list';
import { AlbumCard } from '@/components/ui/album-card';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { Search as SearchIcon } from 'lucide-react';

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSongs = searchTerm.length > 2 ? songs.filter(s => s.title.toLowerCase().includes(searchTerm.toLowerCase()) || s.artist.toLowerCase().includes(searchTerm.toLowerCase())) : [];
  const filteredAlbums = searchTerm.length > 2 ? albums.filter(a => a.title.toLowerCase().includes(searchTerm.toLowerCase()) || a.artist.toLowerCase().includes(searchTerm.toLowerCase())) : [];
  const filteredArtists = searchTerm.length > 2 ? artists.filter(a => a.name.toLowerCase().includes(searchTerm.toLowerCase())) : [];

  return (
    <div>
      <PageHeader title="Search" description="Find your favorite songs, artists, and albums." />
      <div className="relative mb-8">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="What do you want to listen to?"
          className="w-full max-w-lg pl-10 text-lg py-6 rounded-full"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {searchTerm.length > 2 && (
        <div className="space-y-12">
          {filteredSongs.length > 0 && (
            <section>
              <h2 className="text-2xl font-headline font-semibold mb-4 text-primary">Songs</h2>
              <SongList songs={filteredSongs.slice(0, 5)} />
            </section>
          )}

          {filteredAlbums.length > 0 && (
            <section>
              <h2 className="text-2xl font-headline font-semibold mb-4 text-primary">Albums</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {filteredAlbums.map((album) => (
                  <AlbumCard key={album.id} album={album} />
                ))}
              </div>
            </section>
          )}

          {filteredArtists.length > 0 && (
            <section>
              <h2 className="text-2xl font-headline font-semibold mb-4 text-primary">Artists</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {filteredArtists.map((artist) => (
                  <Link href={`/artist/${artist.id}`} key={artist.id}>
                    <Card className="overflow-hidden text-center transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/20">
                      <CardContent className="p-0">
                        <Image src={artist.imageUrl} alt={artist.name} width={400} height={400} className="aspect-square object-cover rounded-full p-4" data-ai-hint="artist portrait" />
                        <div className="p-4 pt-0">
                          <p className="font-semibold truncate font-headline">{artist.name}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
