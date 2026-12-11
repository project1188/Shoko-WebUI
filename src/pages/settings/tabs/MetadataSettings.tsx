import { useState } from 'react';
import { mdiExport, mdiImport } from '@mdi/js';
import { Icon } from '@mdi/react';
import { toNumber } from 'lodash';

import MetadataSourceIcon from '@/components/Collection/MetadataSourceIcon';
import MetadataExportModal from '@/components/Dialogs/MetadataExportModal';
import MetadataImportModal from '@/components/Dialogs/MetadataImportModal';
import Button from '@/components/Input/Button';
import InputSmall from '@/components/Input/InputSmall';
import SelectSmall from '@/components/Input/SelectSmall';
import MetadataSearchSettings from '@/components/Settings/MetadataSitesSettings/MetadataSearchSettings';
import MetadataSourceList from '@/components/Settings/MetadataSitesSettings/MetadataSourceList';
import SettingsHeader from '@/components/Settings/SettingsHeader';
import { translate } from '@/core/i18n';
import { useMetadataLinkSourcesQuery } from '@/core/react-query/metadata/queries';
import useSettingsContext from '@/hooks/useSettingsContext';

const MetadataSettings = () => {
  const { metadataDraft, newSettings, setMetadataDraft, setNewSettings, updateSetting } = useSettingsContext();

  const [showExportModal, setShowExportModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);

  const linkSourcesQuery = useMetadataLinkSourcesQuery();

  // Links are exported and imported for one source at a time, the first one until another is picked.
  const linkSources = linkSourcesQuery.data ?? [];
  const [pickedSource, setPickedSource] = useState('');
  const crossReferenceSource = linkSources.find(item => item.Source === pickedSource) ?? linkSources[0];
  const crossReferenceName = crossReferenceSource?.Name ?? '';

  const { AutoPurgeUnlinkedAfterDays, PurgeOrphanedAfterDays } = newSettings.Metadata;

  return (
    <>
      <SettingsHeader title={translate('settings.metadata.title')}>
        {translate('settings.metadata.description')}
      </SettingsHeader>

      <div className="border-b border-panel-border" />

      <div className="flex flex-col gap-y-6">
        <div className="flex items-center font-semibold">{translate('settings.metadata.generalOptions')}</div>
        <div className="flex flex-col gap-y-1">
          <div className="flex items-center justify-between">
            {translate('settings.metadata.purgeOrphanedAfterDays')}
            <InputSmall
              id="Metadata_PurgeOrphanedAfterDays"
              value={PurgeOrphanedAfterDays}
              type="number"
              min={1}
              max={365}
              onChange={event => updateSetting('Metadata', 'PurgeOrphanedAfterDays', toNumber(event.target.value))}
              className="w-16 px-3 py-1"
            />
          </div>
          <div className="flex items-center justify-between">
            {translate('settings.metadata.purgeUnlinkedAfterDays')}
            <InputSmall
              id="Metadata_AutoPurgeUnlinkedAfterDays"
              value={AutoPurgeUnlinkedAfterDays}
              type="number"
              min={0}
              max={365}
              onChange={event => updateSetting('Metadata', 'AutoPurgeUnlinkedAfterDays', toNumber(event.target.value))}
              className="w-16 px-3 py-1"
            />
          </div>
          <div className="text-sm opacity-65">
            {translate('settings.metadata.purgeNote')}
          </div>
          <MetadataSearchSettings newSettings={newSettings} setNewSettings={setNewSettings} />
        </div>
      </div>

      <div className="border-b border-panel-border" />

      <MetadataSourceList
        metadataDraft={metadataDraft}
        newSettings={newSettings}
        setMetadataDraft={setMetadataDraft}
        setNewSettings={setNewSettings}
      />

      <div className="flex flex-col gap-y-6">
        <div className="font-semibold">{translate('settings.metadata.crossReferences')}</div>
        <div>
          {translate('settings.metadata.crossReferencesDescription')}
        </div>
        {linkSources.length === 0
          ? <div className="opacity-65">{translate('settings.metadata.noSourceToLink')}</div>
          : (
            <div className="flex items-center justify-between gap-x-2">
              <div className="flex items-center gap-x-2">
                {crossReferenceSource && (
                  <MetadataSourceIcon hasIcon={crossReferenceSource.HasIcon} source={crossReferenceSource.Source} />
                )}
                <SelectSmall
                  id="metadata-cross-reference-source"
                  value={crossReferenceSource?.Source ?? ''}
                  onChange={event => setPickedSource(event.target.value)}
                >
                  {linkSources.map(item => <option key={item.Source} value={item.Source}>{item.Name}</option>)}
                </SelectSmall>
              </div>
              <div className="flex gap-x-2">
                <Button
                  buttonType="secondary"
                  buttonSize="small"
                  className="flex flex-row flex-wrap items-center gap-x-2"
                  onClick={() => setShowExportModal(true)}
                  tooltip={translate('settings.metadata.exportTooltip', { name: crossReferenceName })}
                >
                  <Icon path={mdiExport} size={0.85} />
                  <span>{translate('common.export')}</span>
                </Button>
                <Button
                  buttonType="secondary"
                  buttonSize="small"
                  className="flex flex-row flex-wrap items-center gap-x-2"
                  onClick={() => setShowImportModal(true)}
                  tooltip={translate('settings.metadata.importTooltip', { name: crossReferenceName })}
                >
                  <Icon path={mdiImport} size={0.85} />
                  <span>{translate('common.import')}</span>
                </Button>
              </div>
            </div>
          )}
      </div>

      <div className="border-b border-panel-border" />

      {crossReferenceSource && (
        <>
          <MetadataExportModal
            show={showExportModal}
            onClose={() => setShowExportModal(false)}
            source={crossReferenceSource.Source}
            sourceName={crossReferenceName}
          />
          <MetadataImportModal
            show={showImportModal}
            onClose={() => setShowImportModal(false)}
            source={crossReferenceSource.Source}
            sourceName={crossReferenceName}
          />
        </>
      )}
    </>
  );
};

export default MetadataSettings;
