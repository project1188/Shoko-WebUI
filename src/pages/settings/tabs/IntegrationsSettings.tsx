import PlexSettings from '@/components/Settings/MetadataSitesSettings/PlexSettings';
import SettingsHeader from '@/components/Settings/SettingsHeader';
import { translate } from '@/core/i18n';

const IntegrationsSettings = () => (
  <>
    <SettingsHeader title={translate('settings.integrations.title')}>
      {translate('settings.integrations.description')}
    </SettingsHeader>

    <div className="border-b border-panel-border" />

    <PlexSettings />
    <div className="border-b border-panel-border" />
  </>
);

export default IntegrationsSettings;
