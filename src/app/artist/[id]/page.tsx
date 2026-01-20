import { getArtistById, songs } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { SongList } from '@/components/ui/song-list';
import { AlbumCard } from '@/components/ui/album-card';
import { PageHeader } from '@/components/ui/page-header';

export default function ArtistPage({ params }: { params: { id: string } }) {
  const artist = getArtistById(params.id);

  if (!artist) {
    notFound();
  }
  
  const popularSongs = songs.filter(s => s.artistId === artist.id).slice(0, 5);

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row items-center md:items-end gap-6">
        <Image
          src={artist.imageUrl}
          alt={artist.name}
          width={200}
          height={200}
          className="rounded-full shadow-2xl shadow-black"
          data-ai-hint="artist portrait"
        />
        <div className="flex flex-col gap-2 text-center md:text-left">
            <p className="text-sm">Artist</p>
            <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-primary">{artist.name}</h1>
            <p className="text-muted-foreground">{artist.genres.join(', ')}</p>
        </div>
      </div>
      
      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4 text-primary">Popular</h2>
        <SongList songs={popularSongs} />
      </section>

      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4 text-primary">Albums</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {artist.albums.map((album) => (
            <AlbumCard key={album.id} album={album} />
          ))}
        </div>
      </section>
    </div>
  );
}

export async function generateStaticParams() {
    const { artists } = await import('@/lib/data');
    return artists.map((artist) => ({
      id: artist.id,
    }));
}
