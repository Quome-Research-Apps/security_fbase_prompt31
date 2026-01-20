export interface Song {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  album: string;
  albumId: string;
  duration: string;
  albumArt: string;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  releaseYear: number;
  albumArt: string;
  songs: Song[];
}

export interface Artist {
  id: string;
  name: string;
  imageUrl: string;
  genres: string[];
  albums: Album[];
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  creator: string;
  songCount: number;
  songs: Song[];
}
