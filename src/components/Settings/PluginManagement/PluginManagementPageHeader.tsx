import Button from '@/components/Input/Button';
import PluginUpdateSettingsButton from '@/components/Settings/PluginManagement/PluginUpdateSettingsButton';
import { translate } from '@/core/i18n';
import useNavigateVoid from '@/hooks/useNavigateVoid';

const PluginManagementPageHeader = () => {
  const navigate = useNavigateVoid();

  return (
    <div className="flex flex-col gap-y-1">
      <div className="flex items-center justify-between">
        <div className="text-xl font-semibold">{translate('plugins.management.title')}</div>
        <div className="flex items-center gap-2">
          <PluginUpdateSettingsButton />
          <Button buttonType="secondary" buttonSize="normal" onClick={() => navigate('/webui/status')}>
            {translate('plugins.management.backToStatus')}
          </Button>
        </div>
      </div>
      <div>
        {translate('plugins.management.failedToStartHelp')}
      </div>
    </div>
  );
};

export default PluginManagementPageHeader;
