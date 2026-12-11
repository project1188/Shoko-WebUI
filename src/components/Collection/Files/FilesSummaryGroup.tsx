import { useMemo } from 'react';
import { forEach, map, omit } from 'lodash';
import prettyBytes from 'pretty-bytes';

import { translate } from '@/core/i18n';

import type { WebuiSeriesFileSummaryGroupRangeByType, WebuiSeriesFileSummaryGroupType } from '@/core/types/api/webui';

const countLabels: Record<string, string> = {
  Episode: translate('series.files.countEpisode'),
  Episodes: translate('series.files.countEpisodes'),
  Other: translate('series.files.countOther'),
  Special: translate('series.files.countSpecial'),
  Specials: translate('series.files.countSpecials'),
};

type HeaderFragmentProps = {
  range?: string;
  title?: string;
};
const HeaderFragment = ({ range, title }: HeaderFragmentProps) => {
  if (!title || !range) return null;
  return (
    <>
      <span>{title}</span>
      <span className="text-panel-text-important">{range}</span>
    </>
  );
};

type HeaderProps = {
  ranges: WebuiSeriesFileSummaryGroupRangeByType;
};
const Header = ({ ranges }: HeaderProps) => (
  <div className="flex gap-x-2">
    <HeaderFragment
      title={translate(ranges?.Episode?.Range.length > 2 ? 'series.files.episodesRange' : 'series.files.episodeRange')}
      range={ranges?.Episode?.Range}
    />
    <HeaderFragment
      title={translate(ranges?.Special?.Range.length > 2 ? 'series.files.specialsRange' : 'series.files.specialRange')}
      range={ranges?.Special?.Range}
    />
    {map(omit(ranges, ['Episode', 'Special']), (item, key) => <HeaderFragment title={key} range={item?.Range} />)}
  </div>
);

type RowProps = {
  label: string;
  value: string;
};
const Row = ({ label, value }: RowProps) => (
  <div className="flex gap-x-12">
    <div className="w-20 shrink-0 font-semibold">
      {label}
    </div>
    <div className="max-w-132 wrap-break-word">
      {value}
    </div>
  </div>
);

const Group = ({ group }: { group: WebuiSeriesFileSummaryGroupType }) => {
  const sizes = useMemo(() => {
    const sizeMap: Record<string, { size: number, count: number }> = {};
    forEach(group.RangeByType, (item, key: keyof WebuiSeriesFileSummaryGroupRangeByType) => {
      let idx = 'Other';
      if (key === 'Episode') {
        idx = item.Count > 1 ? 'Episodes' : 'Episode';
      } else if (key === 'Special') {
        idx = item.Count > 1 ? 'Specials' : 'Special';
      }

      if (!sizeMap[idx]) {
        sizeMap[idx] = { size: 0, count: 0 };
      }
      sizeMap[idx].size += item.FileSize;
      sizeMap[idx].count += item.Count;
    });

    return map(sizeMap, (size, name) => (
      `${size.count} ${countLabels[name] ?? name} (${prettyBytes(size.size, { binary: true })})`
    )).join(' | ');
  }, [group]);

  const groupDetails = group.GroupName ? `${group.GroupName} (${group.GroupNameShort})` : '-';

  const videoDetails = useMemo(() => {
    const conditions: string[] = [];
    if (group.FileSource) {
      conditions.push(group.FileSource.replace('BluRay', 'Blu-Ray'));
    }
    if (group.FileVersion) {
      conditions.push(`v${group.FileVersion}`);
    }
    if (group.VideoBitDepth) {
      conditions.push(`${group.VideoBitDepth}-bit`);
    }
    if (group.VideoResolution) {
      conditions.push(`${group.VideoResolution} (${group.VideoWidth}x${group.VideoHeight})`);
    }
    if (group.VideoCodecs) {
      conditions.push(group.VideoCodecs);
    }
    return conditions.length ? conditions.join(' | ') : '-';
  }, [group]);

  const audioDetails = useMemo(() => {
    const conditions: string[] = [];
    if (group.AudioCodecs) {
      conditions.push(group.AudioCodecs.toUpperCase());
    }
    if (group.AudioLanguages) {
      if (group.AudioStreamCount !== undefined) {
        conditions.push(translate('series.files.multiAudio', { languages: group.AudioLanguages.join(', ') }));
      } else {
        conditions.push(group.AudioLanguages.join(', '));
      }
    }
    return conditions.length ? conditions.join(' | ') : '-';
  }, [group]);

  const subtitleDetails = useMemo(() => {
    const conditions: string[] = [];
    if (group.SubtitleCodecs) {
      conditions.push(group.SubtitleCodecs.toUpperCase());
    }
    if (group.SubtitleLanguages) {
      if (group.SubtitleStreamCount !== undefined) {
        conditions.push(translate('series.files.multiAudio', { languages: group.SubtitleLanguages.join(', ') }));
      } else {
        conditions.push(group.SubtitleLanguages.join(', '));
      }
    }
    return conditions.length ? conditions.join(' | ') : '-';
  }, [group]);

  const locationDetails = group.FileLocation ?? '-';

  return (
    <div className="flex flex-col gap-y-6 rounded-sm border border-panel-border bg-panel-background-transparent p-6">
      <div className="flex text-xl font-semibold">
        <Header ranges={group.RangeByType} />
      </div>
      <div className="flex gap-x-18">
        <div className="flex flex-col gap-y-2">
          <Row label={translate('common.group')} value={groupDetails} />
          <Row label={translate('common.video')} value={videoDetails} />
          <Row label={translate('common.location')} value={locationDetails} />
        </div>
        <div className="flex flex-col gap-y-2">
          <Row label={translate('common.total')} value={sizes} />
          <Row label={translate('common.audio')} value={audioDetails} />
          <Row label={translate('common.subtitles')} value={subtitleDetails} />
        </div>
      </div>
    </div>
  );
};

type Props = {
  groups?: WebuiSeriesFileSummaryGroupType[];
};

const FilesSummaryGroups = ({ groups }: Props) =>
  map(
    groups,
    (group, index) => <Group key={index} group={group} />,
  );

export default FilesSummaryGroups;
