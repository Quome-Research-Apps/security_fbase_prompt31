import type { Song, Album, Artist, Playlist } from '@/types';

export const songs: Song[] = [
  { id: 's1', title: 'Cosmic Drift', artist: 'Stellar Waves', artistId: 'a1', album: 'Galaxy Glider', albumId: 'al1', duration: '3:45', albumArt: 'https://picsum.photos/seed/hmn1/400/400' },
  { id: 's2', title: 'Starlight Echo', artist: 'Stellar Waves', artistId: 'a1', album: 'Galaxy Glider', albumId: 'al1', duration: '4:12', albumArt: 'https://picsum.photos/seed/hmn1/400/400' },
  { id: 's3', title: 'Mountain\'s Peak', artist: 'The Climbers', artistId: 'a2', album: 'Summit Songs', albumId: 'al2', duration: '5:02', albumArt: 'https://picsum.photos/seed/hmn2/400/400' },
  { id: 's4', title: 'Valley Low', artist: 'The Climbers', artistId: 'a2', album: 'Summit Songs', albumId: 'al2', duration: '3:58', albumArt: 'https://picsum.photos/seed/hmn2/400/400' },
  { id: 's5', title: 'Neon Pulse', artist: 'Urban Knights', artistId: 'a3', album: 'City Sync', albumId: 'al3', duration: '3:30', albumArt: 'https://picsum.photos/seed/hmn3/400/400' },
  { id: 's6', title: 'Midnight Drive', artist: 'Urban Knights', artistId: 'a3', album: 'City Sync', albumId: 'al3', duration: '4:05', albumArt: 'https://picsum.photos/seed/hmn3/400/400' },
  { id: 's7', title: 'Side A', artist: 'Retrograde', artistId: 'a4', album: 'Mixtape Memories', albumId: 'al4', duration: '2:55', albumArt: 'https://picsum.photos/seed/hmn4/400/400' },
  { id: 's8', title: 'Rewind', artist: 'Retrograde', artistId: 'a4', album: 'Mixtape Memories', albumId: 'al4', duration: '3:15', albumArt: 'https://picsum.photos/seed/hmn4/400/400' },
  { id: 's9', title: 'Angular Lines', artist: 'The Architects', artistId: 'a5', album: 'Blueprints', albumId: 'al5', duration: '4:20', albumArt: 'https://picsum.photos/seed/hmn5/400/400' },
  { id: 's10', title: 'Golden Ratio', artist: 'The Architects', artistId: 'a5', album: 'Blueprints', albumId: 'al5', duration: '3:50', albumArt: 'https://picsum.photos/seed/hmn5/400/400' },
  { id: 's11', title: 'Misty Trail', artist: 'Forest Dwellers', artistId: 'a6', album: 'Earthen', albumId: 'al6', duration: '5:30', albumArt: 'https://picsum.photos/seed/hmn6/400/400' },
  { id: 's12', title: 'Canopy', artist: 'Forest Dwellers', artistId: 'a6', album: 'Earthen', albumId: 'al6', duration: '4:10', albumArt: 'https://picsum.photos/seed/hmn6/400/400' },
];

export const albums: Album[] = [
  { id: 'al1', title: 'Galaxy Glider', artist: 'Stellar Waves', artistId: 'a1', releaseYear: 2023, albumArt: 'https://picsum.photos/seed/hmn1/400/400', songs: songs.filter(s => s.albumId === 'al1') },
  { id: 'al2', title: 'Summit Songs', artist: 'The Climbers', artistId: 'a2', releaseYear: 2022, albumArt: 'https://picsum.photos/seed/hmn2/400/400', songs: songs.filter(s => s.albumId === 'al2') },
  { id: 'al3', title: 'City Sync', artist: 'Urban Knights', artistId: 'a3', releaseYear: 2024, albumArt: 'https://picsum.photos/seed/hmn3/400/400', songs: songs.filter(s => s.albumId === 'al3') },
  { id: 'al4', title: 'Mixtape Memories', artist: 'Retrograde', artistId: 'a4', releaseYear: 2021, albumArt: 'https://picsum.photos/seed/hmn4/400/400', songs: songs.filter(s => s.albumId === 'al4') },
  { id: 'al5', title: 'Blueprints', artist: 'The Architects', artistId: 'a5', releaseYear: 2023, albumArt: 'https://picsum.photos/seed/hmn5/400/400', songs: songs.filter(s => s.albumId === 'al5') },
  { id: 'al6', title: 'Earthen', artist: 'Forest Dwellers', artistId: 'a6', releaseYear: 2022, albumArt: 'https://picsum.photos/seed/hmn6/400/400', songs: songs.filter(s => s.albumId === 'al6') },
];

export const artists: Artist[] = [
    { id: 'a1', name: 'Stellar Waves', imageUrl: 'https://picsum.photos/seed/hmn101/400/400', genres: ['Synthwave', 'Electronic'], albums: albums.filter(al => al.artistId === 'a1') },
    { id: 'a2', name: 'The Climbers', imageUrl: 'https://picsum.photos/seed/hmn102/400/400', genres: ['Indie Folk', 'Acoustic'], albums: albums.filter(al => al.artistId === 'a2') },
    { id: 'a3', name: 'Urban Knights', imageUrl: 'https://picsum.photos/seed/hmn103/400/400', genres: ['Hip Hop', 'R&B'], albums: albums.filter(al => al.artistId === 'a3') },
    { id: 'a4', name: 'Retrograde', imageUrl: 'https://picsum.photos/seed/hmn101/400/400', genres: ['80s Pop', 'Rock'], albums: albums.filter(al => al.artistId === 'a4') },
    { id: 'a5', name: 'The Architects', imageUrl: 'https://picsum.photos/seed/hmn102/400/400', genres: ['Post-Rock', 'Instrumental'], albums: albums.filter(al => al.artistId === 'a5') },
    { id: 'a6', name: 'Forest Dwellers', imageUrl: 'https://picsum.photos/seed/hmn103/400/400', genres: ['Ambient', 'Nature Sounds'], albums: albums.filter(al => al.artistId === 'a6') },
];

export const playlists: Playlist[] = [
  { id: 'pl1', name: 'Lofi Beats to Study', description: 'Chill instrumentals for focus and relaxation.', creator: 'Harmonia', songCount: 50, songs: songs.slice(0, 5) },
  { id: 'pl2', name: 'Workout Hits', description: 'High-energy tracks to get you moving.', creator: 'You', songCount: 25, songs: songs.slice(5, 10) },
  { id: 'pl3', name: 'Indie Discovery', description: 'The best new indie tracks, updated weekly.', creator: 'Harmonia', songCount: 30, songs: [songs[3], songs[7], songs[1]] },
];

export const getAlbumById = (id: string) => albums.find(a => a.id === id);
export const getArtistById = (id: string) => artists.find(a => a.id === id);
export const getPlaylistById = (id: string) => playlists.find(p => p.id === id);
