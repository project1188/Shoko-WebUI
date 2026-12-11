import { Link } from 'react-router';
import prettyBytes from 'pretty-bytes';

import ShokoPanel from '@/components/Panels/ShokoPanel';
import { translate } from '@/core/i18n';
import { useDashbordStatsQuery } from '@/core/react-query/dashboard/queries';
import { resetFilter } from '@/core/slices/collection';
import { useDispatch, useSelector } from '@/core/store';
import { startQuickFilter } from '@/core/utilities/filter';
import useNavigateVoid from '@/hooks/useNavigateVoid';

const Item = (
  { filter, link, title, value = 0 }: { title: string, value?: string | number, link?: string, filter?: string },
) => {
  const dispatch = useDispatch();
  const navigate = useNavigateVoid();
  const handleMissingFilter = (filterName: string) => {
    dispatch(resetFilter());
    startQuickFilter(filterName).then(() => {
      navigate('/webui/collection/filter/live');
    }).catch(console.error);
  };

  return (
    <div className="flex">
      <div className="grow">
        {title}
      </div>
      {/* oxlint-disable-next-line no-nested-ternary -- nested ternary picks between linked, filtered and plain display */}
      {link
        ? <Link to={link} className="font-semibold text-panel-text-primary">{value}</Link>
        : filter
        ? (
          <div
            className="cursor-pointer font-semibold text-panel-text-primary"
            onClick={() => handleMissingFilter(filter)}
          >
            {value}
          </div>
        )
        : <div>{value}</div>}
    </div>
  );
};

const CollectionStats = () => {
  const layoutEditMode = useSelector(state => state.mainpage.layoutEditMode);

  const statsQuery = useDashbordStatsQuery();

  const childrenFirst = [
    <Item key="series" title={translate('common.series')} value={statsQuery.data?.SeriesCount} />,
    <Item
      key="series-completed"
      title={translate('dashboard.collectionStats.seriesCompleted')}
      value={statsQuery.data?.FinishedSeries}
    />,
    <Item
      key="episodes-watched"
      title={translate('dashboard.collectionStats.episodesWatched')}
      value={statsQuery.data?.WatchedEpisodes}
    />,
    <Item
      key="hours-watched"
      title={translate('dashboard.collectionStats.hoursWatched')}
      value={translate('dashboard.collectionStats.hoursWatchedValue', { hours: statsQuery.data?.WatchedHours ?? 0 })}
    />,
  ];
  const childrenSecond = [
    <Item
      key="collection-size"
      title={translate('dashboard.collectionStats.collectionSize')}
      value={prettyBytes(statsQuery.data?.FileSize ?? 0, { binary: true })}
    />,
    <Item
      key="files"
      title={translate('common.files')}
      value={statsQuery.data?.FileCount}
      link="/webui/utilities/file-search"
    />,
    <Item
      key="unrecognized-files"
      title={translate('dashboard.unrecognizedFiles.title')}
      value={statsQuery.data?.UnrecognizedFiles}
      link="/webui/utilities/unrecognized"
    />,
    <Item
      key="multiple-files"
      title={translate('dashboard.collectionStats.duplicateEpisodes')}
      value={statsQuery.data?.EpisodesWithMultipleFiles}
      link="/webui/utilities/release-management"
    />,
    <Item
      key="duplicate-files"
      title={translate('dashboard.collectionStats.duplicateHashes')}
      value={statsQuery.data?.FilesWithDuplicateLocations}
      link="/webui/utilities/duplicate-files"
    />,
  ];

  const childrenThird = [
    <Item
      key="missing-links"
      title={translate('dashboard.collectionStats.missingTmdbLinks')}
      value={statsQuery.data?.SeriesWithMissingLinks}
      filter="MissingTmdbLink"
    />,
    <Item
      key="missing-episodes-collecting"
      title={translate('dashboard.collectionStats.missingEpisodesCollecting')}
      value={statsQuery.data?.MissingEpisodesCollecting}
      link="/webui/utilities/missing-episodes?onlyCollecting=true"
    />,
    <Item
      key="missing-episodes"
      title={translate('dashboard.collectionStats.missingEpisodesTotal')}
      value={statsQuery.data?.MissingEpisodes}
      link="/webui/utilities/missing-episodes"
    />,
  ];

  return (
    <ShokoPanel
      title={translate('dashboard.collectionStats.title')}
      isFetching={statsQuery.isPending}
      editMode={layoutEditMode}
      contentClassName="flex gap-y-6"
    >
      <div className="flex flex-col gap-y-1">
        {childrenFirst}
      </div>
      <div className="flex flex-col gap-y-1">
        {childrenSecond}
      </div>
      <div className="flex flex-col gap-y-1">
        {childrenThird}
      </div>
    </ShokoPanel>
  );
};

export default CollectionStats;
