import ReleaseComparisonSettings from '@/components/Settings/ReleaseComparisonSettings';
import SettingsDivider from '@/components/Settings/SettingsDivider';
import SettingsHeader from '@/components/Settings/SettingsHeader';
import { translate } from '@/core/i18n';
import useSettingsContext from '@/hooks/useSettingsContext';

const ReleaseManagementSettings = () => {
  const { newSettings, setNewSettings } = useSettingsContext();

  return (
    <>
      <SettingsHeader title={translate('settings.page.tabs.releaseManagement')}>
        {translate('settings.releaseManagement.description')}
      </SettingsHeader>

      <SettingsDivider />

      <ReleaseComparisonSettings
        preferences={newSettings.ReleaseComparisonPreferences}
        onChange={preferences => setNewSettings({ ...newSettings, ReleaseComparisonPreferences: preferences })}
      />

      <SettingsDivider />
    </>
  );
};

export default ReleaseManagementSettings;
