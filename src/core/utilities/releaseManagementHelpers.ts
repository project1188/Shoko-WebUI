import { groupBy, mapValues } from 'lodash';

import { translate } from '@/core/i18n';

import type { EpisodeCoverageType } from '@/core/types/api/release-management';
import type { ReleaseSignalTypeValues } from '@/core/types/api/settings';

const episodePriority: string[] = ['Episode', 'Special', 'Trailer', 'Credits', 'Parody', 'Other', 'Unknown'];

export const typeOrder: Record<string, number> = Object.fromEntries(
  episodePriority.map((type, idx) => [type, idx]),
);

export const signalLabels: Record<ReleaseSignalTypeValues, string> = {
  AudioCodec: translate('settings.release.signals.audioCodec'),
  AudioLanguage: translate('settings.release.signals.audioLanguage'),
  AudioStreams: translate('settings.release.signals.audioStreams'),
  BitDepth: translate('settings.release.signals.bitDepth'),
  Censored: translate('settings.release.signals.censored'),
  Chaptered: translate('settings.release.signals.chaptered'),
  Corrupted: translate('settings.release.signals.corrupted'),
  Creditless: translate('settings.release.signals.creditless'),
  GroupHomogeneity: translate('settings.release.signals.groupHomogeneity'),
  Resolution: translate('settings.release.signals.resolution'),
  Source: translate('settings.release.signals.source'),
  SubGroup: translate('settings.release.signals.subGroup'),
  SubtitleLanguage: translate('settings.release.signals.subtitleLanguage'),
  SubtitleStreams: translate('settings.release.signals.subtitleStreams'),
  Version: translate('settings.release.signals.version'),
  VideoCodec: translate('settings.release.signals.videoCodec'),
};

export const typeDisplayNameMap: Record<string, string> = {
  Episode: translate('series.files.types.episodes'),
  Special: translate('series.files.types.special'),
  Trailer: translate('series.files.types.trailer'),
  Credits: translate('series.files.types.credits'),
  Parody: translate('series.files.types.parody'),
  Other: translate('series.files.types.other'),
};

const collapseToRanges = (numbers: number[]): string => {
  const ranges: string[] = [];
  let rangeStart = numbers[0];
  let rangeEnd = numbers[0];

  for (let idx = 1; idx < numbers.length; idx += 1) {
    if (numbers[idx] === rangeEnd + 1) {
      rangeEnd = numbers[idx];
    } else {
      ranges.push(rangeStart === rangeEnd ? `${rangeStart}` : `${rangeStart}-${rangeEnd}`);
      rangeStart = numbers[idx];
      rangeEnd = numbers[idx];
    }
  }
  ranges.push(rangeStart === rangeEnd ? `${rangeStart}` : `${rangeStart}-${rangeEnd}`);
  return ranges.join(', ');
};

export const buildEpisodeCoverageString = (episodes: EpisodeCoverageType[]): string => {
  if (episodes.length === 0) return '';

  const episodesByType = groupBy(episodes, 'Type');
  const episodeNumbersByType = mapValues(episodesByType, eps => eps.map(episode => episode.Number));

  const sortedTypes = episodePriority.filter(type => type in episodeNumbersByType);

  return sortedTypes
    .map(type => `${typeDisplayNameMap[type] ?? type}: ${collapseToRanges(episodeNumbersByType[type])}`)
    .join(', ');
};
