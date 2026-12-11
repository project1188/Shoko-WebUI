import Action from '@/components/Collection/Series/EditSeriesTabs/Action';
import { translate } from '@/core/i18n';
import {
  useAutoSearchTmdbMatchMutation,
  useRefreshSeriesAniDBInfoMutation,
  useRefreshSeriesTMDBInfoMutation,
  useUpdateSeriesTMDBImagesMutation,
} from '@/core/react-query/series/mutations';

type Props = {
  seriesId: number;
};

const UpdateActionsTab = ({ seriesId }: Props) => {
  const { mutate: refreshAnidb } = useRefreshSeriesAniDBInfoMutation(seriesId);
  const { mutate: autoMatchTmdb } = useAutoSearchTmdbMatchMutation(seriesId);
  const { mutate: refreshTmdb } = useRefreshSeriesTMDBInfoMutation(seriesId);
  const { mutate: updateTmdbImagesMutation } = useUpdateSeriesTMDBImagesMutation(seriesId);

  const triggerAnidbRefresh = (force: boolean, cacheOnly: boolean) => {
    refreshAnidb({ force, cacheOnly });
  };

  const updateTmdbImagesForce = () => {
    updateTmdbImagesMutation({ force: true });
  };

  return (
    <div className="flex h-88 grow flex-col gap-y-4 overflow-y-auto">
      <Action
        name={translate('series.update.anidb.name')}
        description={translate('series.update.anidb.description')}
        onClick={() => triggerAnidbRefresh(false, false)}
      />
      <Action
        name={translate('series.update.anidbForce.name')}
        description={translate('series.update.anidbForce.description')}
        onClick={() => triggerAnidbRefresh(true, false)}
      />
      <Action
        name={translate('series.update.anidbCache.name')}
        description={translate('series.update.anidbCache.description')}
        onClick={() => triggerAnidbRefresh(false, true)}
      />
      <Action
        name={translate('series.update.tmdbSearch.name')}
        description={translate('series.update.tmdbSearch.description')}
        onClick={autoMatchTmdb}
      />
      <Action
        name={translate('series.update.tmdb.name')}
        description={translate('series.update.tmdb.description')}
        onClick={refreshTmdb}
      />
      <Action
        name={translate('series.update.tmdbImages.name')}
        description={translate('series.update.tmdbImages.description')}
        onClick={updateTmdbImagesForce}
      />
    </div>
  );
};

export default UpdateActionsTab;
