import type { ChangeEventHandler, ReactNode } from 'react';

import Checkbox from '@/components/Input/Checkbox';
import InputSmall from '@/components/Input/InputSmall';
import SelectSmall from '@/components/Input/SelectSmall';
import SettingsDivider from '@/components/Settings/SettingsDivider';
import SettingsSection from '@/components/Settings/SettingsSection';
import { translate } from '@/core/i18n';

import type { SettingsAnidbMyListType } from '@/core/types/api/settings';
import type { SettingsContextType } from '@/core/types/context';

type Props = Omit<SettingsContextType, 'setNewSettings'> & {
  isFirstRun?: boolean;
};

const Section = ({ children, isFirstRun, title }: {
  children: ReactNode;
  isFirstRun: boolean;
  title: string;
}) => {
  if (isFirstRun) {
    return (
      <>
        <div className="border-b-2 border-panel-border pb-4 font-semibold">{title}</div>
        <div className="flex flex-col gap-y-2">{children}</div>
      </>
    );
  }

  return (
    <>
      <SettingsSection
        title={title}
      >
        <div className="flex flex-col gap-y-1">{children}</div>
      </SettingsSection>
      <SettingsDivider />
    </>
  );
};

const AniDBSettings = (props: Props) => {
  const { isFirstRun = false, newSettings, updateSetting } = props;

  const {
    DownloadCharacters,
    DownloadCreators,
    DownloadRelatedAnime,
    MaxRelationDepth,
    MyList,
    Notification_HandleMovedFiles,
  } = newSettings.AniDb;

  const {
    AddFiles,
    DeleteType,
    ReadUnwatched,
    ReadWatched,
    SetUnwatched,
    SetWatched,
    StorageState,
  } = MyList;

  // Convention: every control's DOM id must match its settings key (e.g. id="AddFiles"
  // -> AniDb.MyList.AddFiles); do not rename ids for styling/a11y without updating the key.
  const handleInputChange: ChangeEventHandler<HTMLInputElement | HTMLSelectElement> = (event) => {
    const value = event.target.type === 'checkbox' && 'checked' in event.target
      ? event.target.checked
      : event.target.value;
    updateSetting('AniDb', event.target.id, value);
  };

  const handleMyListChange: ChangeEventHandler<HTMLInputElement | HTMLSelectElement> = (event) => {
    const key = event.target.id as keyof SettingsAnidbMyListType;
    const value = event.target.type === 'checkbox' && 'checked' in event.target
      ? event.target.checked
      : event.target.value;
    updateSetting('AniDb', 'MyList', { ...MyList, [key]: value as SettingsAnidbMyListType[typeof key] });
  };

  return (
    <>
      <Section title={translate('settings.anidb.downloadOptions')} isFirstRun={isFirstRun}>
        <Checkbox
          justify
          label={translate('settings.anidb.characterImages')}
          id="DownloadCharacters"
          isChecked={DownloadCharacters}
          onChange={handleInputChange}
        />
        <Checkbox
          justify
          label={translate('settings.anidb.creatorImages')}
          id="DownloadCreators"
          isChecked={DownloadCreators}
          onChange={handleInputChange}
        />
        <Checkbox
          justify
          label={translate('settings.anidb.downloadRelatedAnime')}
          id="DownloadRelatedAnime"
          isChecked={DownloadRelatedAnime}
          onChange={handleInputChange}
        />
        <div className="flex items-center justify-between transition-opacity">
          <div>{translate('settings.anidb.relatedDepth')}</div>
          <InputSmall
            id="MaxRelationDepth"
            value={MaxRelationDepth}
            type="number"
            min={0}
            max={5}
            onChange={handleInputChange}
            className="w-10 px-3 py-1 text-center"
          />
        </div>
      </Section>
      <Section title={translate('settings.anidb.myListOptions')} isFirstRun={isFirstRun}>
        <Checkbox
          justify
          label={translate('settings.anidb.addFiles')}
          id="AddFiles"
          isChecked={AddFiles}
          onChange={handleMyListChange}
        />
        <Checkbox
          justify
          label={translate('settings.anidb.readWatched')}
          id="ReadWatched"
          isChecked={ReadWatched}
          onChange={handleMyListChange}
        />
        <Checkbox
          justify
          label={translate('settings.anidb.readUnwatched')}
          id="ReadUnwatched"
          isChecked={ReadUnwatched}
          onChange={handleMyListChange}
        />
        <Checkbox
          justify
          label={translate('settings.anidb.setWatched')}
          id="SetWatched"
          isChecked={SetWatched}
          onChange={handleMyListChange}
        />
        <Checkbox
          justify
          label={translate('settings.anidb.setUnwatched')}
          id="SetUnwatched"
          isChecked={SetUnwatched}
          onChange={handleMyListChange}
        />
        <SelectSmall
          label={translate('settings.anidb.storageState')}
          id="StorageState"
          value={StorageState}
          onChange={handleMyListChange}
        >
          <option value="Unknown">{translate('settings.anidb.storageUnknown')}</option>
          <option value="HDD">{translate('settings.anidb.storageHdd')}</option>
          <option value="Disk">{translate('settings.anidb.storageDisk')}</option>
          <option value="Deleted">{translate('settings.anidb.storageDeleted')}</option>
          <option value="Remote">{translate('settings.anidb.storageRemote')}</option>
        </SelectSmall>
        <SelectSmall
          label={translate('settings.anidb.deleteAction')}
          id="DeleteType"
          value={DeleteType}
          onChange={handleMyListChange}
        >
          <option value="Delete">{translate('settings.anidb.deleteFileAnidb')}</option>
          <option value="DeleteLocalOnly">{translate('settings.anidb.deleteFileLocal')}</option>
          <option value="MarkDeleted">{translate('settings.anidb.markDeleted')}</option>
          <option value="MarkExternalStorage">{translate('settings.anidb.markExternal')}</option>
          <option value="MarkUnknown">{translate('settings.anidb.markUnknown')}</option>
          <option value="MarkDisk">{translate('settings.anidb.dvdBluRay')}</option>
        </SelectSmall>
      </Section>
      <Section title={translate('settings.anidb.updateOptions')} isFirstRun={isFirstRun}>
        <Checkbox
          justify
          label={translate('settings.anidb.handleMovedFiles')}
          id="Notification_HandleMovedFiles"
          isChecked={Notification_HandleMovedFiles}
          onChange={handleInputChange}
        />
      </Section>
    </>
  );
};

export default AniDBSettings;
