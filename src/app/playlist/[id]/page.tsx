import { getPlaylistById } from '@/lib/data';
import { notFound } from 'next/navigation';
import { SongList } from '@/components/ui/song-list';
import { Music2 } from 'lucide-react';

export default function PlaylistPage({ params }: { params: { id: string } }) {
  const playlist = getPlaylistById(params.id);

  if (!playlist) {
    notFound();
  }

  return (
    <div>
        <div className="flex flex-col md:flex-row items-center md:items-end gap-6 mb-8">
            <div className="w-[200px] h-[200px] bg-muted flex items-center justify-center rounded-lg shadow-2xl shadow-black">
                <Music2 className="w-24 h-24 text-muted-foreground" />
            </div>
            <div className="flex flex-col gap-2 text-center md:text-left">
                <p className="text-sm">Playlist</p>
                <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-primary">{playlist.name}</h1>
                <p className="text-muted-foreground">{playlist.description}</p>
                <div className="flex items-center justify-center md:justify-start gap-2 text-sm">
                    <span className="font-semibold">{playlist.creator}</span>
                    <span>•</span>
                    <span>{playlist.songCount} songs</span>
                </div>
            </div>
        </div>
      <SongList songs={playlist.songs} showAlbumArt={true} />
    </div>
  );
}

export async function generateStaticParams() {
    const { playlists } = await import('@/lib/data');
    return playlists.map((playlist) => ({
      id: playlist.id,
    }));
}
