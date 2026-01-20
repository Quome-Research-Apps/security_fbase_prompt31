import { getAlbumById } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { SongList } from '@/components/ui/song-list';
import Link from 'next/link';

export default function AlbumPage({ params }: { params: { id: string } }) {
  const album = getAlbumById(params.id);

  if (!album) {
    notFound();
  }

  return (
    <div>
      <div className="flex flex-col md:flex-row items-center md:items-end gap-6 mb-8">
        <Image
          src={album.albumArt}
          alt={album.title}
          width={200}
          height={200}
          className="rounded-lg shadow-2xl shadow-black"
          data-ai-hint="album art"
        />
        <div className="flex flex-col gap-2 text-center md:text-left">
          <p className="text-sm">Album</p>
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-primary">{album.title}</h1>
          <div className="flex items-center justify-center md:justify-start gap-2 text-sm">
            <Link href={`/artist/${album.artistId}`} className="font-semibold hover:underline">{album.artist}</Link>
            <span>•</span>
            <span>{album.releaseYear}</span>
            <span>•</span>
            <span>{album.songs.length} songs</span>
          </div>
        </div>
      </div>
      <SongList songs={album.songs} />
    </div>
  );
}

export async function generateStaticParams() {
    const { albums } = await import('@/lib/data');
    return albums.map((album) => ({
      id: album.id,
    }));
}
