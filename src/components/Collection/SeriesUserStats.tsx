import { Link } from 'react-router';

import SeriesRating from '@/components/Collection/Series/SeriesRating';
import { translate } from '@/core/i18n';
import { formatThousand } from '@/core/util';

import type { SeriesType } from '@/core/types/api/series';

type SeriesInfoProps = {
  series: SeriesType;
};

const SeriesUserStats = ({ series }: SeriesInfoProps) => (
  <div className="flex flex-col gap-y-2">
    <div className="flex justify-between">
      <div className="font-semibold">{translate('collection.userStats.fileCount')}</div>
      <div className="flex flex-row gap-x-1 font-normal">
        <span>{formatThousand(series.Sizes.Local.Episodes)}</span>
        <span>
          {translate('collection.countLabel.episode', { count: series.Sizes.Local.Episodes })}
        </span>
        {series.Sizes.Local.Specials > 0 && (
          <>
            <span>|</span>
            <span>{formatThousand(series.Sizes.Local.Specials)}</span>
            <span>
              {translate('collection.countLabel.special', { count: series.Sizes.Local.Specials })}
            </span>
          </>
        )}
      </div>
    </div>

    <div className="flex justify-between">
      <div className="font-semibold">{translate('collection.userStats.watched')}</div>
      <div className="flex flex-row gap-x-1 font-normal">
        <span>{formatThousand(series.Sizes.Watched.Episodes)}</span>
        <span>
          {translate('collection.countLabel.episode', { count: series.Sizes.Watched.Episodes })}
        </span>
        {series.Sizes.Total.Specials > 0 && series.Sizes.Watched.Specials > 0 && (
          <>
            <span>|</span>
            <span>{formatThousand(series.Sizes.Watched.Specials)}</span>
            <span>
              {translate('collection.countLabel.special', { count: series.Sizes.Watched.Specials })}
            </span>
          </>
        )}
      </div>
    </div>

    <div className="flex justify-between">
      <div className="font-semibold">{translate('collection.userStats.missing')}</div>
      {(series.Sizes.Missing.Episodes > 0 || series.Sizes.Missing.Specials > 0)
        ? (
          <div className="flex gap-x-1">
            {series.Sizes.Missing.Episodes > 0 && (
              <Link
                to="episodes?type=Episode&includeMissing=only&includeUnaired=false"
                className="text-panel-text-primary"
              >
                {formatThousand(series.Sizes.Missing.Episodes)}
                &nbsp;
                {translate('collection.countLabel.episode', { count: series.Sizes.Missing.Episodes })}
              </Link>
            )}
            {series.Sizes.Missing.Episodes > 0 && series.Sizes.Missing.Specials > 0 && <span>|</span>}
            {series.Sizes.Missing.Specials > 0 && (
              <Link
                to="episodes?type=Special&includeMissing=only&includeUnaired=false"
                className="text-panel-text-primary"
              >
                {formatThousand(series.Sizes.Missing.Specials)}
                &nbsp;
                {translate('collection.countLabel.special', { count: series.Sizes.Missing.Specials })}
              </Link>
            )}
          </div>
        )
        : <div>{translate('collection.userStats.noneNiceWork')}</div>}
    </div>

    <div className="flex items-center justify-between">
      <div className="font-semibold">
        {translate('collection.userStats.seriesRating')}&nbsp;
        {series.UserRating?.Type === 'Temporary' && translate('collection.userStats.temp')}
      </div>
      <SeriesRating seriesId={series.IDs.ID} ratingValue={series.UserRating?.Value ?? 0} />
    </div>
  </div>
);

export default SeriesUserStats;
