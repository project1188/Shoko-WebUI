import {
  mdiCalendarMonthOutline,
  mdiClipboardOutline,
  mdiClockOutline,
  mdiOpenInNew,
  mdiPencilCircleOutline,
  mdiStarHalfFull,
} from '@mdi/js';
import { Icon } from '@mdi/react';
import { toNumber } from 'lodash';

import Button from '@/components/Input/Button';
import { translate } from '@/core/i18n';
import { convertTimeSpanToMs, copyToClipboard, dayjs, formatDate, getAnidbEpisodeLink } from '@/core/util';

import type { EpisodeType } from '@/core/types/api/episode';

const getDuration = (duration: string) => {
  const minutes = dayjs.duration(convertTimeSpanToMs(duration)).asMinutes();
  const intMinutes = Math.round(toNumber(minutes));
  return translate('series.episodeDetails.duration', { minutes: intMinutes });
};

const handleCopyToClipboard = (id: string) => {
  copyToClipboard(id, translate('series.episodeDetails.shokoId')).catch(console.error);
};

const EpisodeDetails = ({ episode, onEditTitle }: { episode: EpisodeType, onEditTitle?: () => void }) => (
  <div className="flex max-h-52 grow flex-col gap-y-4 overflow-hidden">
    <div className="flex justify-between font-semibold">
      <div className="opacity-65">
        {episode.AniDB?.Type ?? translate('common.episode')}
        &nbsp;
        {episode.AniDB?.EpisodeNumber}
      </div>
      {episode.Size > 1 && (
        <div>
          <span className="text-panel-text-important">{episode.Size}</span>
          &nbsp;
          {translate('common.files')}
        </div>
      )}
    </div>

    <div className="-mt-4 flex items-center gap-x-2 text-xl font-semibold">
      {episode.Name}
      {onEditTitle && (
        <Button onClick={onEditTitle} tooltip={translate('series.episodeDetails.editTitle')}>
          <Icon className="text-panel-icon-action" path={mdiPencilCircleOutline} size={0.8} />
        </Button>
      )}
    </div>

    <div className="flex flex-wrap items-center gap-x-3 text-sm font-semibold">
      <div className="flex items-center gap-x-2">
        <Icon className="text-panel-icon" path={mdiCalendarMonthOutline} size={1} />
        {formatDate(episode.AniDB?.AirDate, 'MMMM Do, YYYY') || translate('common.unknown')}
      </div>
      <div className="flex items-center gap-x-2">
        <Icon className="text-panel-icon" path={mdiClockOutline} size={1} />
        {getDuration(episode.Duration)}
      </div>
      <div className="flex items-center gap-x-2">
        <Icon className="text-panel-icon" path={mdiStarHalfFull} size={1} />
        {toNumber(episode.AniDB?.Rating.Value).toFixed(2)}
        &nbsp;(
        {episode.AniDB?.Rating.Votes}
        &nbsp;{translate('series.episodeDetails.votes')})
      </div>
      <div
        className="flex cursor-pointer items-center gap-x-2"
        onClick={() => handleCopyToClipboard(episode.IDs.ID.toString())}
      >
        <Icon
          className="hidden text-panel-icon-action lg:inline"
          path={mdiClipboardOutline}
          size={1}
        />
        {translate('series.copyShokoId')}
      </div>
      {episode.AniDB?.ID && (
        <a href={getAnidbEpisodeLink(episode.AniDB.ID)} target="_blank" rel="noopener noreferrer">
          <div className="flex items-center gap-x-2 text-panel-text-primary">
            <div className="metadata-link-icon AniDB" />
            AniDB
            <Icon className="text-panel-icon-action" path={mdiOpenInNew} size={1} />
          </div>
        </a>
      )}
    </div>

    <div className="line-clamp-3">
      {episode.Description || translate('series.episodeDetails.noDescription')}
    </div>
  </div>
);

export default EpisodeDetails;
