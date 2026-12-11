import { mdiAlertOutline } from '@mdi/js';
import { Icon } from '@mdi/react';
import cx from 'classnames';
import prettyBytes from 'pretty-bytes';

import { Badge } from '@/components/Badge';
import { translate } from '@/core/i18n';
import { buildEpisodeCoverageString } from '@/core/utilities/releaseManagementHelpers';

import type {
  EpisodeCoverageType,
  ReleaseCandidateFileType,
  ReleaseCandidateType,
} from '@/core/types/api/release-management';

type Props = {
  candidate: ReleaseCandidateType;
  isAiring: boolean;
  isPrimary: boolean;
  primaryEpisodes: EpisodeCoverageType[];
};

const buildFileStreamSummary = (file: ReleaseCandidateFileType): string => {
  const parts: string[] = [];
  if (file.Version > 0) parts.push(`v${file.Version}`);
  if (file.Source) parts.push(file.Source);
  if (file.Resolution) parts.push(file.Resolution);
  if (file.VideoCodec) parts.push(file.VideoCodec);
  if (file.BitDepth > 0 && file.BitDepth !== 8) parts.push(`${file.BitDepth}-bit`);
  if (file.AudioCodec) parts.push(file.AudioCodec);
  return parts.join(', ');
};

const CandidateCardFileList = ({ candidate, isAiring, isPrimary, primaryEpisodes }: Props) => {
  const primaryEpisodeSet = new Set(primaryEpisodes.map(episode => `${episode.Type}:${episode.Number}`));

  return (
    <div className="mt-4 flex flex-col gap-2 border-t border-panel-border pt-3">
      {candidate.Files.map((file) => {
        const fileCoverage = buildEpisodeCoverageString(file.Episodes);
        const fileStreamSummary = buildFileStreamSummary(file);

        let fileState: 'redundant' | 'kept' | 'also-delete' | 'required' | 'unknown' | 'variation';
        if (file.IsVariation) {
          fileState = 'variation';
        } else if (isPrimary) {
          fileState = 'kept';
        } else if (isAiring) {
          fileState = file.IsRedundant ? 'redundant' : 'kept';
        } else if (candidate.IsRedundant) {
          fileState = 'redundant';
        } else if (file.Episodes.length === 0) {
          fileState = 'unknown';
        } else {
          const allCovered = file.Episodes.every(
            episode => primaryEpisodeSet.has(`${episode.Type}:${episode.Number}`),
          );
          fileState = allCovered ? 'also-delete' : 'required';
        }

        const pathParts = file.AbsolutePath?.split(/[/\\]/) ?? [];
        const fileName = pathParts.at(-1) ?? `Place ${file.PlaceID}`;
        const dirPath = pathParts.length > 1 ? pathParts.slice(0, -1).join('/') : null;

        const isChapteredAnomaly = candidate.IsChapteredMixed && file.IsChaptered !== candidate.IsChaptered;
        const isCensoredAnomaly = candidate.IsCensoredMixed && file.IsCensored !== candidate.IsCensored;
        const isCreditlessAnomaly = candidate.IsCreditlessMixed
          && file.IsCreditless !== candidate.IsCreditless;
        const hasAnomaly = file.IsCorrupted || isChapteredAnomaly || isCensoredAnomaly
          || isCreditlessAnomaly;

        return (
          <div
            key={file.PlaceID}
            className={cx(
              'flex flex-col gap-y-1 rounded-lg border bg-panel-background-alt p-3 text-xs',
              hasAnomaly ? 'border-panel-text-warning/50' : 'border-panel-border',
              file.AbsolutePath == null && 'opacity-65',
            )}
          >
            <div className="flex grow items-center gap-x-2">
              {dirPath && (
                <div className="truncate opacity-65" data-tooltip-id="tooltip" data-tooltip-content={dirPath}>
                  {dirPath}
                </div>
              )}
              <div className="ml-auto shrink-0">
                {fileState === 'redundant' && (
                  <span className="text-panel-text-danger">
                    {translate('utilities.candidateFileState.wouldBeDeleted')}
                  </span>
                )}
                {fileState === 'also-delete' && (
                  <span className="opacity-65">{translate('utilities.candidateFileState.couldAlsoDelete')}</span>
                )}
                {fileState === 'kept' && (
                  <span className="opacity-65">{translate('utilities.candidateFileState.kept')}</span>
                )}
                {fileState === 'required' && (
                  <span className="text-panel-text-warning">
                    {translate('utilities.candidateFileState.required')}
                  </span>
                )}
                {fileState === 'variation' && (
                  <span className="opacity-65">{translate('utilities.candidateFileState.variation')}</span>
                )}
                {fileState === 'unknown' && (
                  <span
                    className="flex items-center gap-1 text-panel-text-warning"
                    data-tooltip-id="tooltip"
                    data-tooltip-content={translate('utilities.candidateFileState.unknownTooltip')}
                  >
                    <Icon path={mdiAlertOutline} size={0.6667} />
                    {translate('utilities.candidateFileState.unknown')}
                  </span>
                )}
              </div>
            </div>

            <div className="truncate text-sm font-semibold" data-tooltip-id="tooltip" data-tooltip-content={fileName}>
              {fileName}
            </div>

            <div className="flex flex-wrap gap-x-4 opacity-65">
              {fileCoverage && <span>{fileCoverage}</span>}
              <span>{prettyBytes(file.FileSize, { binary: true })}</span>
              {!file.AbsolutePath && (
                <span className="text-panel-text-warning">{translate('utilities.common.pathUnavailable')}</span>
              )}
            </div>

            {fileStreamSummary && <div className="opacity-65">{fileStreamSummary}</div>}

            {(file.AudioLanguages.length > 0 || file.SubtitleLanguages.length > 0) && (
              <div className="opacity-65">
                {file.AudioLanguages.length > 0
                  && translate('utilities.common.audioList', { list: file.AudioLanguages.join(', ') })}
                {file.AudioLanguages.length > 0 && file.SubtitleLanguages.length > 0
                  && translate('utilities.common.listSeparator')}
                {file.SubtitleLanguages.length > 0
                  && translate('utilities.common.subtitleList', { list: file.SubtitleLanguages.join(', ') })}
              </div>
            )}

            <div className="mt-1 flex flex-wrap gap-x-2 gap-y-1">
              {file.IsVariation && <Badge className="bg-panel-input">{translate('utilities.common.variation')}</Badge>}

              {file.IsChaptered != null && (file.IsChaptered || isChapteredAnomaly) && (
                <Badge
                  className={cx(
                    isChapteredAnomaly
                      ? 'bg-panel-text-warning/10 text-panel-text-warning'
                      : 'bg-panel-background-alt',
                  )}
                >
                  {isChapteredAnomaly && <Icon path={mdiAlertOutline} size={0.5833} />}
                  {file.IsChaptered
                    ? translate('utilities.common.chaptered')
                    : translate('utilities.common.unchaptered')}
                </Badge>
              )}

              {file.IsCensored && (
                <Badge className="bg-panel-text-warning/10 text-panel-text-warning">
                  {isCensoredAnomaly && <Icon path={mdiAlertOutline} size={0.5833} />}
                  {translate('utilities.common.censored')}
                </Badge>
              )}

              {file.IsCreditless && (
                <Badge
                  className={cx(
                    isCreditlessAnomaly
                      ? 'bg-panel-text-warning/10 text-panel-text-warning'
                      : 'bg-panel-background-alt',
                  )}
                >
                  {translate('utilities.common.creditless')}
                </Badge>
              )}

              {file.IsCorrupted && (
                <Badge className="bg-panel-text-danger/10 text-panel-text-danger">
                  <Icon path={mdiAlertOutline} size={0.5833} />
                  {translate('utilities.common.corrupted')}
                </Badge>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CandidateCardFileList;
