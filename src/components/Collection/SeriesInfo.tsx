import { useMemo } from 'react';
import { useParams } from 'react-router';
import cx from 'classnames';
import { toNumber } from 'lodash';

import { translate } from '@/core/i18n';
import { useSeriesOverviewQuery } from '@/core/react-query/webui/queries';
import { resetFilter } from '@/core/slices/collection';
import { useDispatch } from '@/core/store';
import { convertTimeSpanToMs, dayjs, formatDate, getPartialDateEnd } from '@/core/util';
import { startQuickFilter } from '@/core/utilities/filter';
import useNavigateVoid from '@/hooks/useNavigateVoid';

import type { SeriesType } from '@/core/types/api/series';
import type { WebuiSeriesDetailsType } from '@/core/types/api/webui';

type SeriesInfoProps = {
  series: SeriesType;
};

const SeriesInfo = ({ series }: SeriesInfoProps) => {
  const { seriesId } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigateVoid();

  // Series Data;
  const seriesOverviewQuery = useSeriesOverviewQuery(toNumber(seriesId!), !!seriesId);
  const overview = seriesOverviewQuery?.data ?? {} as WebuiSeriesDetailsType;
  const startDate = series.AniDB?.AirDate ?? null;
  const endDate = series.AniDB?.EndDate ?? null;
  const airDate = useMemo(() => {
    if (!startDate) return translate('common.unknown');
    const start = formatDate(startDate);
    if (!endDate) return translate('collection.seriesInfo.ongoingRange', { date: start });
    const end = formatDate(endDate);
    return start === end ? start : `${start} - ${end}`;
  }, [startDate, endDate]);

  const status = useMemo(() => {
    if (!startDate) {
      return translate('common.unknown');
    }
    if (!endDate || getPartialDateEnd(endDate).isAfter(dayjs())) {
      return translate('collection.seriesInfo.currentlyAiring');
    }
    return translate('collection.seriesInfo.finished');
  }, [startDate, endDate]);

  const handleSeasonFilter = () => {
    if (!overview.FirstAirSeason) return;
    dispatch(resetFilter());
    const [season, year] = overview.FirstAirSeason.split(' ');
    startQuickFilter('InSeason', { kind: 'multiPair', values: [[year, season]], match: 'Or' }).then(() => {
      navigate('/webui/collection/filter/live');
    }).catch(console.error);
  };

  if (!seriesId) return null;

  return (
    <>
      <div className="flex w-full flex-col gap-y-2">
        <div className="flex justify-between capitalize">
          <div className="font-semibold">{translate('common.type')}</div>
          <div className="truncate">
            &nbsp;
            {series?.AniDB?.Type}
          </div>
        </div>
        <div className="flex justify-between capitalize">
          <div className="font-semibold">{translate('common.source')}</div>
          <div className="truncate">
            &nbsp;
            {overview.SourceMaterial}
          </div>
        </div>
        <div className="flex justify-between capitalize">
          <div className="font-semibold">{translate('collection.seriesInfo.airdate')}</div>
          <div className="truncate">
            &nbsp;
            {airDate}
          </div>
        </div>
        <div className="flex justify-between capitalize">
          <div className="font-semibold">{translate('common.status')}</div>
          {/* TODO: Check if there are more status types */}
          <div className="truncate">
            &nbsp;
            {status}
          </div>
        </div>
      </div>
      <div className="flex w-full flex-col gap-y-2">
        <div className="flex justify-between capitalize">
          <div className="font-semibold">{translate('common.episodes')}</div>
          <div className="truncate">
            &nbsp;
            {series?.Sizes.Total.Episodes}
            &nbsp;
            {translate('collection.countLabel.episode', { count: series?.Sizes.Total.Episodes })}
            <span className="mx-1">|</span>
            {series?.Sizes.Total.Specials}
            &nbsp;
            {translate('collection.countLabel.special', { count: series?.Sizes.Total.Specials })}
          </div>
        </div>
        <div className="flex justify-between capitalize">
          <div className="font-semibold">{translate('collection.seriesInfo.length')}</div>
          <div className="truncate">
            &nbsp;
            {overview.RuntimeLength
              ? translate('collection.seriesInfo.minutesPerEpisode', {
                count: dayjs.duration(convertTimeSpanToMs(overview.RuntimeLength)).asMinutes(),
              })
              : '--'}
          </div>
        </div>
        <div className="flex justify-between capitalize">
          <div className="font-semibold">{translate('collection.seriesInfo.season')}</div>
          <div
            className={cx(
              'truncate',
              overview.FirstAirSeason && 'cursor-pointer font-semibold text-panel-text-primary',
            )}
            onClick={handleSeasonFilter}
          >
            &nbsp;
            {overview?.FirstAirSeason ?? '--'}
          </div>
        </div>
        <div className="flex justify-between capitalize">
          <div className="font-semibold">{translate('collection.seriesInfo.studio')}</div>
          <div className="truncate">
            &nbsp;
            {overview?.Studios?.[0]
              ? overview?.Studios?.[0].Name
              : translate('collection.seriesInfo.studioNotListed')}
          </div>
        </div>
      </div>
    </>
  );
};

export default SeriesInfo;
