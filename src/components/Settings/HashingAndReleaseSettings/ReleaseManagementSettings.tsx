import { mdiDragHorizontalVariant } from '@mdi/js';
import { Icon } from '@mdi/react';

import DnDList from '@/components/DnDList/DnDList';
import Checkbox from '@/components/Input/Checkbox';
import InputSmall from '@/components/Input/InputSmall';
import SelectSmall from '@/components/Input/SelectSmall';
import InsetPanel from '@/components/Panels/InsetPanel';
import { translate } from '@/core/i18n';

import type { TranslationKey } from '@/core/i18n';
import type { ReleaseComparisonPreferencesType, ReleaseSignalTypeValues } from '@/core/types/api/settings';
import type { DropResult } from '@hello-pangea/dnd';

const signalLabelKeys: Record<ReleaseSignalTypeValues, TranslationKey> = {
  AudioCodec: 'settings.release.signals.audioCodec',
  AudioLanguage: 'settings.release.signals.audioLanguage',
  AudioStreams: 'settings.release.signals.audioStreams',
  BitDepth: 'settings.release.signals.bitDepth',
  Censored: 'settings.release.signals.censored',
  Chaptered: 'settings.release.signals.chaptered',
  Corrupted: 'settings.release.signals.corrupted',
  Creditless: 'settings.release.signals.creditless',
  GroupHomogeneity: 'settings.release.signals.groupHomogeneity',
  Resolution: 'settings.release.signals.resolution',
  Source: 'settings.release.signals.source',
  SubGroup: 'settings.release.signals.subGroup',
  SubtitleLanguage: 'settings.release.signals.subtitleLanguage',
  SubtitleStreams: 'settings.release.signals.subtitleStreams',
  Version: 'settings.release.signals.version',
  VideoCodec: 'settings.release.signals.videoCodec',
};

const ALL_SIGNALS = Object.keys(signalLabelKeys) as ReleaseSignalTypeValues[];

type Props = {
  preferences: ReleaseComparisonPreferencesType;
  onChange: (updated: ReleaseComparisonPreferencesType) => void;
};

const ReleaseManagementSettings = ({ onChange, preferences }: Props) => {
  const updateSetting = <K extends keyof ReleaseComparisonPreferencesType>(
    key: K,
    value: ReleaseComparisonPreferencesType[K],
  ) => onChange({ ...preferences, [key]: value });

  const orderedSignals = preferences.SignalPriority.length > 0
    ? preferences.SignalPriority
    : [...ALL_SIGNALS];

  const handleSignalReorder = (result: DropResult) => {
    if (!result.destination || result.destination.index === result.source.index) return;
    const newOrder = [...orderedSignals];
    const [moved] = newOrder.splice(result.source.index, 1);
    newOrder.splice(result.destination.index, 0, moved);
    updateSetting('SignalPriority', newOrder);
  };

  return (
    <div className="flex flex-col gap-y-6">
      <div className="flex flex-col gap-y-2">
        <div className="font-semibold">{translate('settings.release.deletion')}</div>

        <div className="flex flex-col">
          <Checkbox
            id="rm-auto-delete-on-import"
            isChecked={preferences.AutoDeleteOnImport}
            onChange={event => updateSetting('AutoDeleteOnImport', event.target.checked)}
            justify
            label={translate('settings.release.autoDeleteOnImport')}
          />
          <div className="text-xs opacity-65">
            {translate('settings.release.autoDeleteOnImportDescription')}
          </div>
        </div>

        <div className="flex flex-col">
          <Checkbox
            id="rm-per-file-deletion-airing"
            isChecked={preferences.PerFileDeletionForAiringSeries}
            onChange={event => updateSetting('PerFileDeletionForAiringSeries', event.target.checked)}
            justify
            label={translate('settings.release.perFileDeletion')}
          />
          <div className="text-xs opacity-65">
            {translate('settings.release.perFileDeletionDescription')}
          </div>
        </div>
      </div>

      <div className="border-t border-panel-border" />

      <div className="flex flex-col gap-y-2">
        <div className="font-semibold">{translate('settings.release.qualityPreferences')}</div>

        <div className="flex flex-col gap-y-1">
          <div className="flex items-center justify-between">
            <span>{translate('settings.release.episodeTypeScope')}</span>
            <SelectSmall
              id="rm-episode-type-scope"
              value={preferences.EpisodeTypeScope}
              onChange={event =>
                updateSetting('EpisodeTypeScope', event.target.value as 'KeepTogether' | 'BestPerType')}
            >
              <option value="KeepTogether">{translate('settings.release.episodeTypeAllTogether')}</option>
              <option value="BestPerType">{translate('settings.release.episodeTypePerType')}</option>
            </SelectSmall>
          </div>
          <div className="text-xs opacity-65">
            {translate('settings.release.episodeTypeScopeDescription')}
          </div>
        </div>
      </div>

      <div className="border-t border-panel-border" />

      <div className="flex flex-col gap-y-2">
        <div className="flex flex-col gap-y-1">
          <div className="flex items-center font-semibold">
            {translate('settings.release.signalPriority')}
            <span className="ml-2 text-xs font-normal opacity-65">{translate('common.dragToReorder')}</span>
          </div>
          <div className="text-xs opacity-65">
            {translate('settings.release.signalPriorityDescription')}
          </div>
        </div>

        <InsetPanel className="flex min-h-10 flex-col p-4">
          <DnDList onDragEnd={handleSignalReorder}>
            {orderedSignals.map(signal => ({
              key: signal,
              item: (
                <div className="flex cursor-grab items-center gap-x-2 py-1 active:cursor-grabbing">
                  <Icon path={mdiDragHorizontalVariant} size={0.8333} className="shrink-0 opacity-50" />
                  <span className="text-sm">
                    {translate(signalLabelKeys[signal] ?? 'settings.release.signalFallback', { signal })}
                  </span>
                </div>
              ),
            }))}
          </DnDList>
        </InsetPanel>
      </div>

      <div className="border-t border-panel-border" />

      <div className="flex flex-col gap-y-4">
        <div className="text-xs opacity-65">
          {translate('settings.release.commaSeparatedHint')}
        </div>

        <div className="flex flex-col">
          <Checkbox
            id="rm-prefer-higher-bit-depth"
            isChecked={preferences.PreferHigherBitDepth}
            onChange={event => updateSetting('PreferHigherBitDepth', event.target.checked)}
            justify
            label={translate('settings.release.preferHigherBitDepth')}
          />
          <div className="text-xs opacity-65">
            {translate('settings.release.preferHigherBitDepthDescription')}
          </div>
        </div>

        <div className="flex flex-col gap-y-1">
          <div className="flex items-center justify-between">
            <span>{translate('settings.release.sourceOrder')}</span>
            <InputSmall
              id="rm-source-order"
              type="text"
              value={preferences.SourceOrder.join(',')}
              onChange={event => updateSetting('SourceOrder', event.target.value ? event.target.value.split(',') : [])}
              className="w-52 px-3 py-1"
              placeholder="Blu-ray,WEB,DVD"
            />
          </div>
          <div className="text-xs opacity-65">
            {translate('settings.release.sourceOrderDescription')}
          </div>
        </div>

        <div className="flex flex-col gap-y-1">
          <div className="flex items-center justify-between">
            <span>{translate('settings.release.resolutionOrder')}</span>
            <InputSmall
              id="rm-resolution-order"
              type="text"
              value={preferences.ResolutionOrder.join(',')}
              onChange={event =>
                updateSetting('ResolutionOrder', event.target.value ? event.target.value.split(',') : [])}
              className="w-52 px-3 py-1"
              placeholder="1080p,720p,480p"
            />
          </div>
          <div className="text-xs opacity-65">
            {translate('settings.release.resolutionOrderDescription')}
          </div>
        </div>

        <div className="flex flex-col gap-y-1">
          <div className="flex items-center justify-between">
            <span>{translate('settings.release.videoCodecOrder')}</span>
            <InputSmall
              id="rm-video-codec-order"
              type="text"
              value={preferences.VideoCodecOrder.join(',')}
              onChange={event =>
                updateSetting('VideoCodecOrder', event.target.value ? event.target.value.split(',') : [])}
              className="w-52 px-3 py-1"
              placeholder="HEVC,AVC"
            />
          </div>
          <div className="text-xs opacity-65">
            {translate('settings.release.videoCodecOrderDescription')}
          </div>
        </div>

        <div className="flex flex-col gap-y-1">
          <div className="flex items-center justify-between">
            <span>{translate('settings.release.audioCodecOrder')}</span>
            <InputSmall
              id="rm-audio-codec-order"
              type="text"
              value={preferences.AudioCodecOrder.join(',')}
              onChange={event =>
                updateSetting('AudioCodecOrder', event.target.value ? event.target.value.split(',') : [])}
              className="w-52 px-3 py-1"
              placeholder="FLAC,AAC,MP3"
            />
          </div>
          <div className="text-xs opacity-65">
            {translate('settings.release.audioCodecOrderDescription')}
          </div>
        </div>

        <div className="flex flex-col gap-y-1">
          <div className="flex items-center justify-between">
            <span>{translate('settings.release.audioLanguageOrder')}</span>
            <InputSmall
              id="rm-audio-language-order"
              type="text"
              value={preferences.AudioLanguageOrder.join(',')}
              onChange={event =>
                updateSetting('AudioLanguageOrder', event.target.value ? event.target.value.split(',') : [])}
              className="w-52 px-3 py-1"
              placeholder="en,ja"
            />
          </div>
          <div className="text-xs opacity-65">
            {translate('settings.release.audioLanguageOrderDescription')}
          </div>
        </div>

        <div className="flex flex-col gap-y-1">
          <div className="flex items-center justify-between">
            <span>{translate('settings.release.subtitleLanguageOrder')}</span>
            <InputSmall
              id="rm-subtitle-language-order"
              type="text"
              value={preferences.SubtitleLanguageOrder.join(',')}
              onChange={event =>
                updateSetting('SubtitleLanguageOrder', event.target.value ? event.target.value.split(',') : [])}
              className="w-52 px-3 py-1"
              placeholder="en,ja"
            />
          </div>
          <div className="text-xs opacity-65">
            {translate('settings.release.subtitleLanguageOrderDescription')}
          </div>
        </div>

        <div className="flex flex-col gap-y-1">
          <div className="flex items-center justify-between">
            <span>{translate('settings.release.subGroupOrder')}</span>
            <InputSmall
              id="rm-sub-group-order"
              type="text"
              value={preferences.SubGroupOrder.join(',')}
              onChange={event =>
                updateSetting('SubGroupOrder', event.target.value ? event.target.value.split(',') : [])}
              className="w-52 px-3 py-1"
              placeholder="SubsPlease,Erai-raws"
            />
          </div>
          <div className="text-xs opacity-65">
            {translate('settings.release.subGroupOrderDescription')}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReleaseManagementSettings;
