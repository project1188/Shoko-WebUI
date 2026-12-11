import type { ChangeEvent } from 'react';
import { mdiInformationOutline, mdiMagnify } from '@mdi/js';
import Icon from '@mdi/react';

import Input from '@/components/Input/Input';
import Select from '@/components/Input/Select';
import ShokoPanel from '@/components/Panels/ShokoPanel';
import { translate } from '@/core/i18n';

type Props = {
  type: string;
  availability: string;
  watched: string;
  hidden: string;
  search: string;
  unaired: string;
  hasUnaired: boolean;
  hasMissing: boolean;
  onFilterChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
};

const EpisodeSearchAndFilterPanel = (props: Props) => {
  const {
    availability,
    hasMissing,
    hasUnaired,
    hidden,
    onFilterChange,
    search,
    type,
    unaired,
    watched,
  } = props;

  return (
    <div className="flex flex-col gap-y-6">
      <ShokoPanel
        title={translate('series.searchAndFilter')}
        className="w-full lg:w-100"
        contentClassName="gap-y-6"
        fullHeight={false}
        sticky
        transparent
      >
        <Input
          inputClassName=""
          id="search"
          label={translate('series.episodes.search')}
          startIcon={mdiMagnify}
          type="text"
          placeholder={translate('common.searchEllipsis')}
          value={search}
          onChange={onFilterChange}
        />

        <Select
          id="type"
          label={translate('common.type')}
          value={type}
          onChange={onFilterChange}
        >
          <option value="">{translate('common.all')}</option>
          <option value="Episode">{translate('common.episodes')}</option>
          <option value="Special">{translate('series.episodes.specials')}</option>
          <option value="Other">{translate('series.episodes.others')}</option>
          <option value="Credits">{translate('series.tabs.credits')}</option>
          <option value="Unknown,Trailer,Parody">{translate('series.episodes.misc')}</option>
        </Select>

        <Select
          id="includeMissing"
          label={translate('series.episodes.status')}
          value={availability}
          onChange={onFilterChange}
        >
          <option value="true">{translate('series.episodes.allEpisodes')}</option>
          <option value="false">{translate('series.episodes.available')}</option>
          <option value="only">{translate('series.episodes.missing')}</option>
        </Select>

        <Select
          id="includeWatched"
          label={translate('series.episodes.watchedState')}
          value={watched}
          onChange={onFilterChange}
        >
          <option value="true">{translate('common.all')}</option>
          <option value="only">{translate('series.watched')}</option>
          <option value="false">{translate('series.unwatched')}</option>
        </Select>

        <Select
          id="includeHidden"
          label={translate('series.episodes.hiddenStatus')}
          value={hidden}
          onChange={onFilterChange}
        >
          <option value="true">{translate('series.episodes.showAll')}</option>
          <option value="false">{translate('series.episodes.hideHidden')}</option>
          <option value="only">{translate('series.episodes.onlyHidden')}</option>
        </Select>

        <Select
          id="includeUnaired"
          label={translate('series.episodes.airStatus')}
          value={unaired}
          onChange={onFilterChange}
        >
          <option value="true">{translate('common.all')}</option>
          <option value="only">{translate('series.episodes.unaired')}</option>
          <option value="false">{translate('series.episodes.aired')}</option>
        </Select>

        {(hasUnaired || hasMissing) && <hr className="border border-panel-border" />}
        <div className="flex flex-col gap-y-3">
          {hasUnaired && (
            <div className="flex flex-row gap-x-3">
              <Icon path={mdiInformationOutline} className="text-panel-icon-warning" size={1} />
              <div className="grow text-base font-semibold">
                {translate('series.episodes.hasUnaired')}
              </div>
            </div>
          )}
          {hasMissing && (
            <div className="flex flex-row gap-x-3">
              <Icon path={mdiInformationOutline} className="text-panel-icon-warning" size={1} />
              <div className="grow text-base font-semibold">
                {translate('series.episodes.hasMissing')}
              </div>
            </div>
          )}
        </div>
      </ShokoPanel>
    </div>
  );
};

export default EpisodeSearchAndFilterPanel;
