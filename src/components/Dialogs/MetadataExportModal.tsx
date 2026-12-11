import { useEffect } from 'react';
import { useHotkeys } from 'react-hotkeys-hook';
import { mapValues } from 'lodash';
import { useImmer } from 'use-immer';

import Button from '@/components/Input/Button';
import Checkbox from '@/components/Input/Checkbox';
import InputSmall from '@/components/Input/InputSmall';
import SelectSmall from '@/components/Input/SelectSmall';
import ModalPanel from '@/components/Panels/ModalPanel';
import { translate } from '@/core/i18n';
import { useExportMetadataCrossReferencesMutation } from '@/core/react-query/metadata/mutations';
import useToggleModalKeybinds from '@/hooks/useToggleModalKeybinds';

import type { MetadataCrossReferenceSectionType } from '@/core/react-query/metadata/types';
import type { IncludeOnlyFilterType } from '@/core/react-query/types';

type Props = {
  show: boolean;
  onClose: () => void;
  /** The source, as routes take it. */
  source: string;
  sourceName: string;
};

type AnidbFilterKeyType = 'AnidbAnimeID' | 'AnidbEpisodeID';
type SourceFilterKeyType = 'SeriesID' | 'EpisodeID' | 'MovieID';
type FilterKeyType = AnidbFilterKeyType | SourceFilterKeyType;

const sections: { label: string, value: MetadataCrossReferenceSectionType }[] = [
  { label: translate('dialogs.metadataExport.section.movie'), value: 'Movie' },
  { label: translate('dialogs.metadataExport.section.series'), value: 'Series' },
  { label: translate('dialogs.metadataExport.section.episode'), value: 'Episode' },
];

const anidbFilters: { label: string, value: AnidbFilterKeyType }[] = [
  { label: translate('dialogs.metadataExport.filter.anidbAnimeId'), value: 'AnidbAnimeID' },
  { label: translate('dialogs.metadataExport.filter.anidbEpisodeId'), value: 'AnidbEpisodeID' },
];

// The source's own IDs are text, as a source may use any form of ID.
const sourceFilters: { label: string, value: SourceFilterKeyType }[] = [
  { label: translate('dialogs.metadataExport.filter.seriesId'), value: 'SeriesID' },
  { label: translate('dialogs.metadataExport.filter.episodeId'), value: 'EpisodeID' },
  { label: translate('dialogs.metadataExport.filter.movieId'), value: 'MovieID' },
];

type ExportOptionsType = {
  Sections: MetadataCrossReferenceSectionType[];
  Automatic: IncludeOnlyFilterType;
  WithEpisodes: IncludeOnlyFilterType;
  IncludeComments: boolean;
  filters: Record<FilterKeyType, string>;
};

const defaultOptions: ExportOptionsType = {
  Sections: ['Movie', 'Series', 'Episode'],
  Automatic: 'true',
  WithEpisodes: 'true',
  IncludeComments: true,
  filters: {
    AnidbAnimeID: '',
    AnidbEpisodeID: '',
    SeriesID: '',
    EpisodeID: '',
    MovieID: '',
  },
};

const MetadataExportModal = ({ onClose, show, source, sourceName }: Props) => {
  const { isPending, mutate: exportXrefs } = useExportMetadataCrossReferencesMutation(source, sourceName);

  const [options, setOptions] = useImmer(defaultOptions);

  useEffect(() => {
    if (!show) setOptions(defaultOptions);
  }, [setOptions, show]);

  const canExport = options.Sections.length > 0 && !isPending;

  const handleClose = () => {
    if (!isPending) onClose();
  };

  const handleSectionToggle = (section: MetadataCrossReferenceSectionType, checked: boolean) => {
    setOptions((draft) => {
      const next = checked
        ? [...draft.Sections, section]
        : draft.Sections.filter(value => value !== section);
      draft.Sections = sections.map(({ value }) => value).filter(value => next.includes(value));
    });
  };

  const handleExport = () => {
    if (!canExport) return;
    const filters = mapValues(options.filters, value => value.trim());
    exportXrefs({
      Sections: options.Sections,
      Automatic: options.Automatic,
      WithEpisodes: options.WithEpisodes,
      IncludeComments: options.IncludeComments,
      ...Object.fromEntries(
        anidbFilters
          .filter(({ value }) => filters[value] !== '')
          .map(({ value }) => [value, Number(filters[value])]),
      ),
      ...Object.fromEntries(
        sourceFilters
          .filter(({ value }) => filters[value] !== '')
          .map(({ value }) => [value, filters[value]]),
      ),
    }, {
      onSuccess: ({ isEmpty }) => {
        if (!isEmpty) onClose();
      },
    });
  };

  useToggleModalKeybinds(show, 'modal');
  useToggleModalKeybinds(!show, 'primary');
  useHotkeys('escape', handleClose, { scopes: 'modal' });

  return (
    <ModalPanel
      show={show}
      onRequestClose={handleClose}
      size="sm"
      header={translate('dialogs.metadataExport.title', { source: sourceName })}
      footer={
        <div className="flex justify-end gap-x-3">
          <Button buttonType="secondary" buttonSize="normal" onClick={onClose} disabled={isPending}>
            {translate('common.cancel')}
          </Button>
          <Button
            buttonType="primary"
            buttonSize="normal"
            onClick={handleExport}
            disabled={!canExport}
            loading={isPending}
          >
            {translate('common.export')}
          </Button>
        </div>
      }
    >
      <div>
        {translate('dialogs.metadataExport.descriptionPrefix')}
        {sourceName}
        {translate('dialogs.metadataExport.descriptionSuffix')}
      </div>

      <div className="flex flex-col gap-y-2">
        <div className="font-semibold">{translate('dialogs.metadataExport.sections')}</div>
        <div className="flex flex-col rounded-lg border border-panel-border bg-panel-input px-4 py-2">
          {sections.map(({ label, value }) => (
            <Checkbox
              key={value}
              id={`metadata-export-section-${value}`}
              label={label}
              labelRight
              isChecked={options.Sections.includes(value)}
              onChange={event => handleSectionToggle(value, event.target.checked)}
            />
          ))}
        </div>
        {options.Sections.length === 0 && (
          <div className="text-xs text-panel-text-danger">{translate('dialogs.metadataExport.sectionsRequired')}</div>
        )}
      </div>

      <div className="flex flex-col gap-y-2">
        <div className="font-semibold">{translate('common.options')}</div>
        <div className="flex flex-col gap-y-1">
          <SelectSmall
            id="metadata-export-automatic"
            label={translate('dialogs.metadataExport.automaticLinks')}
            value={options.Automatic}
            onChange={event =>
              setOptions((draft) => {
                draft.Automatic = event.target.value as IncludeOnlyFilterType;
              })}
          >
            <option value="true">{translate('dialogs.metadataExport.includeAll')}</option>
            <option value="false">{translate('dialogs.metadataExport.verifiedOnly')}</option>
            <option value="only">{translate('dialogs.metadataExport.automaticOnly')}</option>
          </SelectSmall>
          <div className="text-xs opacity-65">
            {translate('dialogs.metadataExport.automaticHint')}
          </div>
        </div>
        <div className="flex flex-col gap-y-1">
          <SelectSmall
            id="metadata-export-with-episodes"
            label={translate('dialogs.metadataExport.episodeMapping')}
            value={options.WithEpisodes}
            onChange={event =>
              setOptions((draft) => {
                draft.WithEpisodes = event.target.value as IncludeOnlyFilterType;
              })}
          >
            <option value="true">{translate('dialogs.metadataExport.includeAll')}</option>
            <option value="false">{translate('dialogs.metadataExport.unmappedOnly')}</option>
            <option value="only">{translate('dialogs.metadataExport.mappedOnly')}</option>
          </SelectSmall>
          <div className="text-xs opacity-65">
            {translate('dialogs.metadataExport.episodeMappingHint')}
          </div>
        </div>
        <div className="flex flex-col gap-y-1">
          <Checkbox
            justify
            id="metadata-export-include-comments"
            label={translate('dialogs.metadataExport.includeComments')}
            isChecked={options.IncludeComments}
            onChange={event =>
              setOptions((draft) => {
                draft.IncludeComments = event.target.checked;
              })}
          />
          <div className="text-xs opacity-65">
            {translate('dialogs.metadataExport.includeCommentsHint')}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-y-2">
        <div className="flex items-center gap-x-2">
          <span className="font-semibold">{translate('common.filters')}</span>
          <span className="text-xs opacity-65">({translate('common.optional')})</span>
        </div>
        <div className="text-xs opacity-65">
          {translate('dialogs.metadataExport.filtersHint')}
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-2">
          {anidbFilters.map(({ label, value }) => (
            <div key={value} className="flex items-center justify-between">
              {label}
              <InputSmall
                id={`metadata-export-filter-${value}`}
                type="number"
                min={1}
                value={options.filters[value]}
                onChange={event =>
                  setOptions((draft) => {
                    draft.filters[value] = event.target.value;
                  })}
                className="w-24 px-3 py-1"
              />
            </div>
          ))}
          {sourceFilters.map(({ label, value }) => (
            <div key={value} className="flex items-center justify-between">
              {`${sourceName} ${label}`}
              <InputSmall
                id={`metadata-export-filter-${value}`}
                type="text"
                value={options.filters[value]}
                onChange={event =>
                  setOptions((draft) => {
                    draft.filters[value] = event.target.value;
                  })}
                className="w-24 px-3 py-1"
              />
            </div>
          ))}
        </div>
      </div>
    </ModalPanel>
  );
};

export default MetadataExportModal;
