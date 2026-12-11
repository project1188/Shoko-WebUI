import { map } from 'lodash';

import ShokoPanel from '@/components/Panels/ShokoPanel';
import { translate } from '@/core/i18n';
import { useDashboardNextUpQuery } from '@/core/react-query/dashboard/queries';
import { useSettingsQuery } from '@/core/react-query/settings/queries';
import { useSelector } from '@/core/store';
import EpisodeDetails from '@/pages/dashboard/components/EpisodeDetails';

const NextUp = () => {
  const layoutEditMode = useSelector(state => state.mainpage.layoutEditMode);

  const { combineContinueWatching, hideR18Content } = useSettingsQuery().data.WebUI_Settings.dashboard;

  const nextUpQuery = useDashboardNextUpQuery({
    includeRestricted: !hideR18Content,
    onlyUnwatched: !combineContinueWatching,
    pageSize: 20,
  });

  return (
    <ShokoPanel
      title={combineContinueWatching
        ? translate('dashboard.continueWatching.title')
        : translate('dashboard.nextUp.title')}
      isFetching={nextUpQuery.isPending}
      editMode={layoutEditMode}
      contentClassName="!flex-row gap-x-6"
    >
      {(!nextUpQuery.data || nextUpQuery.data.length === 0) && (
        <div className="flex size-full flex-col justify-center gap-y-2 pb-10 text-center">
          <div>{translate('dashboard.episodesInProgress.empty')}</div>
          <div>{translate('dashboard.episodesInProgress.emptyHint')}</div>
        </div>
      )}

      {map(
        nextUpQuery.data,
        item => <EpisodeDetails episode={item} key={item.IDs.ID} />,
      )}
    </ShokoPanel>
  );
};

export default NextUp;
