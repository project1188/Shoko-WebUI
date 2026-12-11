import cx from 'classnames';

import { translate } from '@/core/i18n';

import type { ReleaseCandidateType } from '@/core/types/api/release-management';

type Props = {
  candidate: ReleaseCandidateType;
};

const parseMixedFlag = (
  isMixed: boolean,
  trueLabel: string,
  falseLabel: string,
  value?: boolean,
): string => {
  if (value == null) return translate('common.notAvailable');
  if (isMixed) return translate('utilities.candidateSignals.mostly', { value: value ? trueLabel : falseLabel });
  return value ? translate('common.yes') : translate('common.no');
};

const CandidateCardSignals = ({ candidate }: Props) => (
  <div className="flex flex-col gap-y-1">
    <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-3 lg:grid-cols-4">
      <div>
        {translate('utilities.candidateSignals.source')}
        &nbsp;
        <span className="font-semibold">{candidate.Source ?? translate('common.unknown')}</span>
      </div>
      <div>
        {translate('utilities.candidateSignals.resolution')}
        &nbsp;
        <span className="font-semibold">{candidate.Resolution ?? translate('common.unknown')}</span>
      </div>
      <div>
        {translate('utilities.candidateSignals.video')}
        &nbsp;
        <span className="font-semibold">{candidate.VideoCodec ?? translate('common.unknown')}</span>
      </div>
      <div>
        {translate('utilities.candidateSignals.bitDepth')}
        &nbsp;
        <span className="font-semibold">
          {candidate.BitDepth > 0 ? `${candidate.BitDepth}-bit` : translate('common.unknown')}
        </span>
      </div>
      <div>
        {translate('utilities.candidateSignals.audio')}
        &nbsp;
        <span className="font-semibold">{candidate.AudioCodec ?? translate('common.unknown')}</span>
      </div>
      <div>
        {translate('utilities.candidateSignals.audioStreams')}
        &nbsp;
        <span className="font-semibold">{candidate.AudioStreamCount}</span>
      </div>
      <div>
        {translate('utilities.candidateSignals.subtitleStreams')}
        &nbsp;
        <span className="font-semibold">{candidate.SubtitleStreamCount}</span>
      </div>
      <div>
        {translate('utilities.candidateSignals.version')}
        &nbsp;
        <span className="font-semibold">
          v
          {candidate.Version > 0 ? candidate.Version : 1}
        </span>
      </div>
      <div>
        {translate('utilities.candidateSignals.chaptered')}
        &nbsp;
        <span className="font-semibold">
          {parseMixedFlag(
            candidate.IsChapteredMixed,
            translate('utilities.common.chaptered'),
            translate('utilities.common.unchaptered'),
            candidate.IsChaptered,
          )}
        </span>
      </div>
      <div>
        {translate('utilities.candidateSignals.censored')}
        &nbsp;
        <span
          className={cx(
            'font-semibold',
            candidate.IsCensored && !candidate.IsCensoredMixed && 'text-panel-text-warning',
          )}
        >
          {parseMixedFlag(
            candidate.IsCensoredMixed,
            translate('utilities.common.censored'),
            translate('utilities.common.uncensored'),
            candidate.IsCensored,
          )}
        </span>
      </div>
      <div>
        {translate('utilities.candidateSignals.creditless')}
        &nbsp;
        <span className="font-semibold">
          {parseMixedFlag(
            candidate.IsCreditlessMixed,
            translate('utilities.common.creditless'),
            translate('utilities.common.notCreditless'),
            candidate.IsCreditless,
          )}
        </span>
      </div>
      {candidate.IsCorrupted && (
        <div className="font-semibold text-panel-text-danger">{translate('utilities.common.corrupted')}</div>
      )}
    </div>

    {((candidate.AudioLanguages?.length ?? 0) > 0 || (candidate.SubtitleLanguages?.length ?? 0) > 0) && (
      <div className="grid grid-cols-2 gap-x-6 text-sm">
        {(candidate.AudioLanguages?.length ?? 0) > 0 && (
          <div>
            {translate('utilities.candidateSignals.audioLanguages')}
            &nbsp;
            <span className="font-semibold">{candidate.AudioLanguages!.join(', ')}</span>
          </div>
        )}
        {(candidate.SubtitleLanguages?.length ?? 0) > 0 && (
          <div>
            {translate('utilities.candidateSignals.subtitleLanguages')}
            &nbsp;
            <span className="font-semibold">{candidate.SubtitleLanguages!.join(', ')}</span>
          </div>
        )}
      </div>
    )}
  </div>
);

export default CandidateCardSignals;
