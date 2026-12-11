import { mdiCogOutline } from '@mdi/js';
import Icon from '@mdi/react';
import { useToggle } from 'usehooks-ts';

import Button from '@/components/Input/Button';
import PluginUpdateSettingsModal from '@/components/Settings/PluginManagement/Dialogs/PluginUpdateSettingsModal';
import { translate } from '@/core/i18n';

const PluginUpdateSettingsButton = () => {
  const [showSettingsModal, toggleSettingsModal] = useToggle(false);

  return (
    <>
      <Button onClick={toggleSettingsModal} tooltip={translate('plugins.management.settingsTooltip')}>
        <Icon className="text-panel-icon-action" path={mdiCogOutline} size={1} />
      </Button>
      <PluginUpdateSettingsModal show={showSettingsModal} onClose={toggleSettingsModal} />
    </>
  );
};

export default PluginUpdateSettingsButton;
