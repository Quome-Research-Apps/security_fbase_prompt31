import Image from 'next/image';
import Link from 'next/link';
import type { Album } from '@/types';
import { Card, CardContent } from '@/components/ui/card';

interface AlbumCardProps {
  album: Album;
}

export function AlbumCard({ album }: AlbumCardProps) {
  return (
    <Link href={`/album/${album.id}`}>
      <Card className="overflow-hidden transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/20">
        <CardContent className="p-0">
          <Image
            src={album.albumArt}
            alt={`Cover art for ${album.title}`}
            width={400}
            height={400}
            className="aspect-square object-cover"
            data-ai-hint="album art"
          />
          <div className="p-4">
            <p className="font-semibold truncate font-headline">{album.title}</p>
            <p className="text-sm text-muted-foreground truncate">{album.artist}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
