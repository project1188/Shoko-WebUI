import { Fragment, useMemo } from 'react';
import prettyBytes from 'pretty-bytes';

import ShokoPanel from '@/components/Panels/ShokoPanel';
import { translate } from '@/core/i18n';

import type { EpisodeTypeValues } from '@/core/types/api/episode';
import type { WebuiSeriesFileSummaryOverview, WebuiSeriesFileSummarySourceCount } from '@/core/types/api/webui';

const typeLabels: Record<EpisodeTypeValues, string> = {
  Credits: translate('series.files.types.credits'),
  Episode: translate('series.files.types.episodes'),
  Other: translate('series.files.types.other'),
  Parody: translate('series.files.types.parody'),
  Special: translate('series.files.types.special'),
  Trailer: translate('series.files.types.trailer'),
  Unknown: translate('series.files.types.unknown'),
};

type FileTypeSummaryProps = {
  sources: WebuiSeriesFileSummarySourceCount[];
  type: EpisodeTypeValues;
};
const FileTypeSummary = ({ sources, type }: FileTypeSummaryProps) => {
  const typeCount = sources.reduce((prev, curr) => (prev + curr.Count), 0);
  const sourceMap = sources.map(({ Count, Type }) => (`${Type} (${Count})`));
  return (
    <div className="flex flex-col gap-y-1">
      <span className="font-bold">
        {typeLabels[type]}
        &nbsp;
        {sourceMap.length > 1
          && (
            <span className="opacity-65">
              (
              {typeCount}
              )
            </span>
          )}
      </span>
      <span className="font-normal">
        {sourceMap.map((source, index) => (
          // oxlint-disable-next-line react/no-array-index-key -- will not change between renders
          <Fragment key={index}>
            {source}
            <br />
          </Fragment>
        ))}
      </span>
    </div>
  );
};

type Props = {
  overview?: WebuiSeriesFileSummaryOverview;
};
const FileOverview = ({ overview }: Props) => {
  const releaseGroups = useMemo(() => {
    const groupSet = new Set();
    overview?.ReleaseGroups.forEach(groupName => groupSet.add(groupName));

    return (groupSet.size === 0) ? translate('common.notAvailable') : [...groupSet].join(', ');
  }, [overview?.ReleaseGroups]);

  const fileTypeSummaries = useMemo(() => (
    overview?.SourcesByType.map(({ Sources, Type }) => <FileTypeSummary type={Type} sources={Sources} key={Type} />)
  ), [overview?.SourcesByType]);
  return (
    <ShokoPanel
      title={translate('series.files.overview')}
      className="w-100 shrink-0 grow"
      contentClassName="gap-y-6"
      transparent
      sticky
      fullHeight={false}
    >
      {fileTypeSummaries}
      <div className="flex flex-col gap-y-1">
        <span className="font-bold">{translate('series.files.totalSize')}</span>
        {prettyBytes(overview?.TotalFileSize ?? 0, { binary: true })}
      </div>
      <div className="flex flex-col gap-y-1">
        <span className="font-bold">{translate('series.files.groups')}</span>
        {releaseGroups}
      </div>
    </ShokoPanel>
  );
};

export default FileOverview;
