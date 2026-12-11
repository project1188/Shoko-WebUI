import PlexSettings from '@/components/Settings/MetadataSitesSettings/PlexSettings';
import SettingsDivider from '@/components/Settings/SettingsDivider';
import SettingsHeader from '@/components/Settings/SettingsHeader';
import { translate } from '@/core/i18n';

const IntegrationsSettings = () => (
  <>
    <SettingsHeader title={translate('settings.integrations.title')}>
      {translate('settings.integrations.description')}
    </SettingsHeader>

    <SettingsDivider />

    <PlexSettings />
    <SettingsDivider />
  </>
);

export default IntegrationsSettings;
