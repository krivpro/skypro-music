import Centerblock from '@/components/Centerblock/Centerblock';
import PlaylistInitializer from '@/components/PlaylistInitializer/PlaylistInitializer';
import { getSelectionById } from '@/services/selectionsApi';
import { getAllTracks } from '@/services/tracksApi';
import { ApiError } from '@/services/fetchApi';

type PlaylistPageProps = {
  params: Promise<{ id: string }>;
};

export default async function PlaylistPage({ params }: PlaylistPageProps) {
  const { id } = await params;
  const selectionId = Number(id);

  if (Number.isNaN(selectionId)) {
    throw new ApiError('Некорректный идентификатор подборки');
  }

  const [selection, allTracks] = await Promise.all([
    getSelectionById(selectionId),
    getAllTracks(),
  ]);

  const tracks = allTracks.filter((track) =>
    selection.items.includes(track._id),
  );

  return (
    <>
      <PlaylistInitializer tracks={tracks} />
      <Centerblock tracks={tracks} title={selection.name ?? 'Подборка'} />
    </>
  );
}
