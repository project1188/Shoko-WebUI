import { mdiFolderPlusOutline } from '@mdi/js';
import Icon from '@mdi/react';
import { produce } from 'immer';

import Button from '@/components/Input/Button';
import Checkbox from '@/components/Input/Checkbox';
import InputSmall from '@/components/Input/InputSmall';
import ManagedFolder from '@/components/Settings/ManagedFolder';
import SettingsHeader from '@/components/Settings/SettingsHeader';
import { translate } from '@/core/i18n';
import { useManagedFoldersQuery } from '@/core/react-query/managed-folder/queries';
import { setStatus } from '@/core/slices/modals/managedFolder';
import { useDispatch } from '@/core/store';
import useSettingsContext from '@/hooks/useSettingsContext';

import type { ManagedFolderType } from '@/core/types/api/managed-folder';

const ImportSettings = () => {
  const dispatch = useDispatch();
  const { newSettings, updateSetting } = useSettingsContext();
  const managedFolderQuery = useManagedFoldersQuery();
  const managedFolders = managedFolderQuery?.data ?? [] as ManagedFolderType[];

  const handleAddButton = () => {
    dispatch(setStatus(true));
  };

  const {
    AutomaticallyDeleteDuplicatesOnImport,
    UseExistingFileWatchedStatus,
    VideoExtensions,
  } = newSettings.Import;

  const {
    AllowRelocationInsideDestinationOnImport,
    MoveOnImport,
    RenameOnImport,
  } = newSettings.Plugins.Renamer;

  const handleRenamerSettingChange = (
    type: 'MoveOnImport' | 'RenameOnImport' | 'AllowRelocationInsideDestinationOnImport',
    value: boolean,
  ) => {
    const renamerSettings = produce(newSettings.Plugins.Renamer, settings => ({
      ...settings,
      [type]: value,
    }));
    updateSetting('Plugins', 'Renamer', renamerSettings);
  };

  return (
    <>
      <SettingsHeader title={translate('settings.import.title')}>
        {translate('settings.import.description')}
      </SettingsHeader>

      <div className="border-b border-panel-border" />

      <div className="mt-0.5 flex flex-col gap-y-6">
        <div className="flex items-center font-semibold">{translate('settings.import.options')}</div>
        <div className="flex flex-col gap-y-1">
          <Checkbox
            justify
            label={translate('settings.import.renameOnImport')}
            id="rename-on-import"
            isChecked={RenameOnImport}
            onChange={event => handleRenamerSettingChange('RenameOnImport', event.target.checked)}
          />
          <Checkbox
            justify
            label={translate('settings.import.moveOnImport')}
            id="move-on-import"
            isChecked={MoveOnImport}
            onChange={event => handleRenamerSettingChange('MoveOnImport', event.target.checked)}
          />
          <Checkbox
            justify
            label={translate('settings.import.allowRelocation')}
            id="allow-relocation-inside-destination-on-import"
            isChecked={AllowRelocationInsideDestinationOnImport}
            onChange={event =>
              handleRenamerSettingChange('AllowRelocationInsideDestinationOnImport', event.target.checked)}
          />
          <Checkbox
            justify
            label={translate('settings.import.deleteDuplicates')}
            id="delete-duplicates-on-import"
            isChecked={AutomaticallyDeleteDuplicatesOnImport}
            onChange={event => updateSetting('Import', 'AutomaticallyDeleteDuplicatesOnImport', event.target.checked)}
          />
          <Checkbox
            justify
            label={translate('settings.import.setFileWatched')}
            id="set-file-watched"
            isChecked={UseExistingFileWatchedStatus}
            onChange={event => updateSetting('Import', 'UseExistingFileWatchedStatus', event.target.checked)}
          />
          <div className="flex items-center justify-between">
            {translate('settings.import.videoExtensions')}
            <InputSmall
              id="username"
              value={VideoExtensions.join(',')}
              type="text"
              onChange={event => updateSetting('Import', 'VideoExtensions', event.target.value.split(','))}
              className="w-64 px-3 py-1"
            />
          </div>
        </div>
      </div>
      <div className="border-b border-panel-border" />

      <div className="mt-0.5 flex flex-col gap-y-6">
        <div className="flex items-center justify-between">
          <div className="font-semibold">{translate('settings.import.managedFolders')}</div>
          <Button onClick={handleAddButton} tooltip={translate('common.addFolder')}>
            <Icon
              className="text-panel-icon-action"
              path={mdiFolderPlusOutline}
              size={0.85}
            />
          </Button>
        </div>
        <div className="flex flex-col gap-y-1">
          {managedFolders.map((folder, index) => (
            <ManagedFolder key={folder.ID} index={index} folder={folder} className="py-4" />
          ))}
        </div>
      </div>
      <div className="border-b border-panel-border" />
    </>
  );
};

export default ImportSettings;
