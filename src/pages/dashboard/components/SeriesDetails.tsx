import { reduce } from 'lodash';

import SeriesPoster from '@/components/SeriesPoster';
import { translate } from '@/core/i18n';

import type { SeriesType } from '@/core/types/api/series';

type Props = {
  series: SeriesType;
};

const SeriesDetails = ({ series }: Props) => {
  const mainPoster = series.Images.Posters?.[0];
  const episodeCount = series.Size;
  const episodeText = translate('dashboard.series.episodeCount', { count: episodeCount });
  const fileCount = reduce(series.Sizes.FileSources, (total, value) => total + value, 0);
  const fileText = translate('common.fileCount', { count: fileCount });
  const subtitle = episodeCount === fileCount ? episodeText : `${episodeText} | ${fileText}`;

  return (
    <SeriesPoster
      image={mainPoster}
      title={series.Name}
      subtitle={subtitle}
      shokoId={series.IDs.ID}
      anidbSeriesId={series.IDs.AniDB}
    />
  );
};

export default SeriesDetails;
