import { albums, playlists } from '@/lib/data';
import { AlbumCard } from '@/components/ui/album-card';
import { PageHeader } from '@/components/ui/page-header';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { AdBanner } from '@/components/ad-banner';

export default function HomePage() {
  return (
    <div className="space-y-12">
      <PageHeader title="Welcome to Harmonia" description="Discover your next favorite artist." />
      
      <AdBanner />

      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4 text-primary">Featured Albums</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {albums.slice(0, 6).map((album) => (
            <AlbumCard key={album.id} album={album} />
          ))}
        </div>
      </section>
      
      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4 text-primary">Popular Playlists</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
      </section>
    </div>
  );
}
