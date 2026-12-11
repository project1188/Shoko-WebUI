import { Navigate, useParams } from 'react-router';

import PluginManagementSections from '@/components/Settings/PluginManagement/PluginManagementSections';
import { isPluginManagementSection } from '@/components/Settings/PluginManagement/PluginManagementSections.utils';
import PluginUpdateSettingsButton from '@/components/Settings/PluginManagement/PluginUpdateSettingsButton';
import SettingsDivider from '@/components/Settings/SettingsDivider';
import SettingsHeader from '@/components/Settings/SettingsHeader';
import { translate } from '@/core/i18n';
import useNavigateVoid from '@/hooks/useNavigateVoid';

const PluginManagementSettings = () => {
  const navigate = useNavigateVoid();
  const { section } = useParams();

  if (!isPluginManagementSection(section)) {
    return <Navigate replace to="../installed" />;
  }

  return (
    <>
      <SettingsHeader title={translate('plugins.management.title')} actions={<PluginUpdateSettingsButton />}>
        {translate('plugins.management.description')}
      </SettingsHeader>

      <SettingsDivider />

      <PluginManagementSections section={section} onSectionChange={state => navigate(`../${state}`)} />
    </>
  );
};

export default PluginManagementSettings;
