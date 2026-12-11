import { map } from 'lodash';

import ShokoPanel from '@/components/Panels/ShokoPanel';
import { translate } from '@/core/i18n';
import { useDashboardContinueWatchingQuery } from '@/core/react-query/dashboard/queries';
import { useSettingsQuery } from '@/core/react-query/settings/queries';
import { useSelector } from '@/core/store';
import EpisodeDetails from '@/pages/dashboard/components/EpisodeDetails';

const ContinueWatching = () => {
  const layoutEditMode = useSelector(state => state.mainpage.layoutEditMode);

  const { hideR18Content } = useSettingsQuery().data.WebUI_Settings.dashboard;

  const continueWatchingQuery = useDashboardContinueWatchingQuery({ includeRestricted: !hideR18Content, pageSize: 20 });

  return (
    <ShokoPanel
      title={translate('dashboard.continueWatching.title')}
      isFetching={continueWatchingQuery.isPending}
      editMode={layoutEditMode}
      contentClassName="!flex-row gap-x-6"
    >
      {(!continueWatchingQuery.data || continueWatchingQuery.data.length === 0) && (
        <div className="flex size-full flex-col justify-center gap-y-2 pb-10 text-center">
          <div>{translate('dashboard.episodesInProgress.empty')}</div>
          <div>{translate('dashboard.episodesInProgress.emptyHint')}</div>
        </div>
      )}

      {map(
        continueWatchingQuery.data,
        item => <EpisodeDetails episode={item} key={item.IDs.ID} />,
      )}
    </ShokoPanel>
  );
};

export default ContinueWatching;
