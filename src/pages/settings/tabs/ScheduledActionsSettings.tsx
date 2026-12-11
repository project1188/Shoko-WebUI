import { useState } from 'react';
import { mdiLoading } from '@mdi/js';
import { Icon } from '@mdi/react';
import { groupBy, map } from 'lodash';
import { useToggle } from 'usehooks-ts';

import ScheduledActionItem from '@/components/Settings/ScheduledActions/ScheduledActionItem';
import TriggersModal from '@/components/Settings/ScheduledActions/TriggersModal';
import SettingsDivider from '@/components/Settings/SettingsDivider';
import SettingsHeader from '@/components/Settings/SettingsHeader';
import { translate } from '@/core/i18n';
import { useScheduledActionsQuery } from '@/core/react-query/scheduled-action/queries';

const ScheduledActionsSettings = () => {
  const actionsQuery = useScheduledActionsQuery();
  const categories = groupBy(actionsQuery.data, action => action.CategoryName);

  const [selectedActionId, setSelectedActionId] = useState<string | null>(null);
  const [showTriggersModal, toggleTriggersModal] = useToggle(false);

  const selectedAction = actionsQuery.data?.find(action => action.ID === selectedActionId);

  const handleEdit = (actionId: string) => {
    setSelectedActionId(actionId);
    toggleTriggersModal();
  };

  return (
    <>
      <SettingsHeader title={translate('plugins.scheduledActions.title')}>
        {translate('plugins.scheduledActions.description')}
        <div className="mt-2 text-sm opacity-65">
          {translate('plugins.scheduledActions.manualRunNote')}
        </div>
      </SettingsHeader>

      {actionsQuery.isPending && (
        <div className="flex justify-center text-panel-text-primary">
          <Icon path={mdiLoading} size={3} spin />
        </div>
      )}

      {actionsQuery.isError && (
        <div className="text-panel-text-danger">{translate('plugins.scheduledActions.loadFailed')}</div>
      )}

      {actionsQuery.isSuccess && actionsQuery.data.length === 0 && (
        <div className="opacity-65">{translate('plugins.scheduledActions.empty')}</div>
      )}

      {map(categories, (actions, categoryName) => (
        <div key={categoryName} className="flex flex-col gap-y-6">
          <SettingsDivider />
          <div className="flex flex-col gap-y-2">
            <div className="font-semibold">{categoryName}</div>
            {actions.map(action => <ScheduledActionItem key={action.ID} action={action} onEditTriggers={handleEdit} />)}
          </div>
        </div>
      ))}

      {selectedAction && (
        <TriggersModal
          key={selectedAction.ID}
          action={selectedAction}
          onClose={toggleTriggersModal}
          show={showTriggersModal}
        />
      )}
    </>
  );
};

export default ScheduledActionsSettings;
