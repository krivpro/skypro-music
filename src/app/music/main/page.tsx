import Centerblock from '@/components/Centerblock/Centerblock';
import PlaylistInitializer from '@/components/PlaylistInitializer/PlaylistInitializer';
import { getAllTracks } from '@/services/tracksApi';

export default async function MainPage() {
  const tracks = await getAllTracks();

  return (
    <>
      <PlaylistInitializer tracks={tracks} />
      <Centerblock tracks={tracks} title="Треки" />
    </>
  );
}
