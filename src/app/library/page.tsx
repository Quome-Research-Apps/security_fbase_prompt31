import { PageHeader } from '@/components/ui/page-header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { playlists, artists, albums } from '@/lib/data';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { AlbumCard } from '@/components/ui/album-card';

export default function LibraryPage() {
  return (
    <div>
      <PageHeader title="Your Library" description="All your music in one place." />
      <Tabs defaultValue="playlists">
        <TabsList>
          <TabsTrigger value="playlists">Playlists</TabsTrigger>
          <TabsTrigger value="artists">Artists</TabsTrigger>
          <TabsTrigger value="albums">Albums</TabsTrigger>
        </TabsList>
        <TabsContent value="playlists" className="mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {playlists.map((playlist) => (
                    <Link key={playlist.id} href={`/playlist/${playlist.id}`}>
                        <Card className="flex items-center gap-4 p-3 transition-colors hover:bg-muted/50">
                            <Image src={albums.find(a => a.songs.some(s => playlist.songs.map(ps => ps.id).includes(s.id)))?.albumArt || 'https://picsum.photos/seed/playlist/100/100'} alt={playlist.name} width={80} height={80} className="rounded-md" data-ai-hint="playlist cover" />
                            <div className="flex flex-col">
                            <p className="font-semibold font-headline">{playlist.name}</p>
                            <p className="text-sm text-muted-foreground">{playlist.creator}</p>
                            </div>
                        </Card>
                    </Link>
                ))}
            </div>
        </TabsContent>
        <TabsContent value="artists" className="mt-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {artists.map((artist) => (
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
        </TabsContent>
        <TabsContent value="albums" className="mt-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {albums.map((album) => (
                    <AlbumCard key={album.id} album={album} />
                ))}
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
