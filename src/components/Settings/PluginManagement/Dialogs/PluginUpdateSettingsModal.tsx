import { produce } from 'immer';
import { isEqual, toNumber } from 'lodash';

import Button from '@/components/Input/Button';
import Checkbox from '@/components/Input/Checkbox';
import SelectSmall from '@/components/Input/SelectSmall';
import ModalPanel from '@/components/Panels/ModalPanel';
import { translate } from '@/core/i18n';
import { usePatchSettingsMutation } from '@/core/react-query/settings/mutations';
import { useSettingsQuery } from '@/core/react-query/settings/queries';
import { convertMsToTimeSpan, convertTimeSpanToMs, dayjs } from '@/core/util';
import useSyncedState from '@/hooks/useSyncedState';

import type { PluginUpdatesSettingsType } from '@/core/types/api/settings';

type Props = {
  onClose: () => void;
  show: boolean;
};

const PluginUpdateSettingsModal = ({ onClose, show }: Props) => {
  const settings = useSettingsQuery().data;
  const { isPending: isSavePending, mutate: patchSettings } = usePatchSettingsMutation();

  // Outside the settings page the settings may still be loading when this mounts, so follow the query.
  const [updatesSettings, setUpdatesSettings] = useSyncedState(settings.Plugins.Updates);

  const unsavedChanges = !isEqual(settings.Plugins.Updates, updatesSettings);

  const {
    InactivePluginVersionRetention,
    IsAutoSyncEnabled,
    IsAutoUpgradeEnabled,
  } = updatesSettings;

  const updateUpdatesSetting = <Key extends keyof PluginUpdatesSettingsType>(
    key: Key,
    value: PluginUpdatesSettingsType[Key],
  ) => {
    setUpdatesSettings(produce(updatesSettings, (draft) => {
      draft[key] = value;
    }));
  };

  const handleCancel = () => {
    setUpdatesSettings(settings.Plugins.Updates);
    onClose();
  };

  const handleSave = () => {
    const newSettings = produce(settings, (draft) => {
      draft.Plugins.Updates = updatesSettings;
    });

    patchSettings(newSettings, { onSuccess: () => onClose() });
  };

  return (
    <ModalPanel
      show={show}
      onRequestClose={onClose}
      header={translate('plugins.updateSettings.title')}
      size="sm"
      footer={
        <div className="flex justify-end gap-x-3 font-semibold">
          <Button onClick={handleCancel} buttonType="secondary" buttonSize="normal">
            {translate('common.cancel')}
          </Button>
          <Button
            onClick={handleSave}
            buttonType="primary"
            buttonSize="normal"
            loading={isSavePending}
            disabled={!unsavedChanges}
          >
            {translate('common.save')}
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-y-6">
        <div className="flex items-center font-semibold">{translate('plugins.updateSettings.section')}</div>
        <div className="flex flex-col gap-y-1">
          <Checkbox
            justify
            label={translate('plugins.updateSettings.autoSync')}
            id="is-auto-sync-enabled"
            isChecked={IsAutoSyncEnabled}
            onChange={event => updateUpdatesSetting('IsAutoSyncEnabled', event.target.checked)}
          />
          <Checkbox
            justify
            label={translate('plugins.updateSettings.autoUpgrade')}
            id="is-auto-upgrade-enabled"
            isChecked={IsAutoUpgradeEnabled}
            onChange={event => updateUpdatesSetting('IsAutoUpgradeEnabled', event.target.checked)}
          />
          <div className="flex items-center justify-between">
            <span>{translate('plugins.updateSettings.inactiveRetention')}</span>
            <SelectSmall
              id="inactive-plugin-version-retention"
              value={Math.round(dayjs.duration(convertTimeSpanToMs(InactivePluginVersionRetention)).asDays())}
              onChange={event =>
                updateUpdatesSetting(
                  'InactivePluginVersionRetention',
                  convertMsToTimeSpan(dayjs.duration(toNumber(event.target.value), 'days').asMilliseconds()),
                )}
            >
              <option value={7}>{translate('plugins.updateSettings.days', { count: 7 })}</option>
              <option value={14}>{translate('plugins.updateSettings.days', { count: 14 })}</option>
              <option value={30}>{translate('plugins.updateSettings.days', { count: 30 })}</option>
              <option value={90}>{translate('plugins.updateSettings.days', { count: 90 })}</option>
              <option value={180}>{translate('plugins.updateSettings.days', { count: 180 })}</option>
              <option value={365}>{translate('plugins.updateSettings.years', { count: 1 })}</option>
            </SelectSmall>
          </div>
        </div>
      </div>
    </ModalPanel>
  );
};

export default PluginUpdateSettingsModal;
