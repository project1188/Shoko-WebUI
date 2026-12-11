import { useState } from 'react';
import { mdiPower, mdiRefresh, mdiTrashCanOutline } from '@mdi/js';
import { Icon } from '@mdi/react';
import cx from 'classnames';

import { Badge } from '@/components/Badge';
import ConfirmationPromptModal from '@/components/Dialogs/ConfirmationPromptModal';
import Button from '@/components/Input/Button';
import InsetPanel from '@/components/Panels/InsetPanel';
import { translate } from '@/core/i18n';
import {
  useDeletePluginPackageRepositoryMutation,
  useSyncPluginPackageRepositoryMutation,
  useUpdatePluginPackageRepositoryMutation,
} from '@/core/react-query/plugin-package/mutations';
import toast from '@/core/toast';
import { formatDateTime } from '@/core/util';

import type { PackageRepositoryInfoType } from '@/core/types/api/plugin-package';

type Props = {
  repository: PackageRepositoryInfoType;
};

const RepositoryCard = ({ repository }: Props) => {
  const { isPending: isSyncPending, mutate: syncRepository } = useSyncPluginPackageRepositoryMutation();
  const { isPending: isDeletePending, mutateAsync: deleteRepository } = useDeletePluginPackageRepositoryMutation();

  const { isPending: isTogglePending, mutate: updateRepository } = useUpdatePluginPackageRepositoryMutation();

  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleToggle = () => {
    updateRepository({ repositoryId: repository.ID, isEnabled: !repository.IsEnabled }, {
      onError: () =>
        toast.error(
          translate(
            repository.IsEnabled
              ? 'plugins.repositories.disableFailed'
              : 'plugins.repositories.enableFailed',
          ),
          repository.Name,
        ),
    });
  };

  const handleSync = () => {
    syncRepository(repository.ID, {
      onSuccess: () => toast.success(translate('plugins.repositories.synced'), repository.Name),
      onError: () => toast.error(translate('plugins.repositories.syncFailed'), repository.Name),
    });
  };

  const handleDelete = async () => {
    await deleteRepository(repository.ID)
      .then(() => toast.success(translate('plugins.repositories.removed'), repository.Name))
      .catch(() => toast.error(translate('plugins.repositories.removeFailed'), repository.Name));
  };

  return (
    <>
      <InsetPanel className="flex flex-col gap-y-4 p-4">
        <div className="flex flex-col">
          <div className="flex justify-between">
            <div className="flex items-center gap-x-2 font-semibold">
              {repository.Name}
              {!repository.IsEnabled && (
                <Badge className="bg-panel-background-alt">{translate('plugins.repositories.disabled')}</Badge>
              )}
            </div>
            <div className="flex gap-x-2">
              <Button
                onClick={handleToggle}
                loading={isTogglePending}
                tooltip={translate(
                  repository.IsEnabled ? 'plugins.repositories.disable' : 'plugins.repositories.enable',
                )}
              >
                <Icon
                  path={mdiPower}
                  size={0.8}
                  className={cx('text-panel-text-primary', !repository.IsEnabled && 'opacity-65')}
                />
              </Button>
              <Button
                onClick={handleSync}
                disabled={isSyncPending || !repository.IsEnabled}
                tooltip={translate('plugins.repositories.sync')}
              >
                <Icon path={mdiRefresh} size={0.8} spin={isSyncPending} />
              </Button>
              <Button
                onClick={() => setConfirmDelete(true)}
                disabled={isDeletePending}
                tooltip={translate('common.delete')}
              >
                <Icon path={mdiTrashCanOutline} size={0.8} className="text-panel-text-danger" />
              </Button>
            </div>
          </div>
          {repository.Description && <div className="text-sm">{repository.Description}</div>}
          <div className="truncate text-sm opacity-65">{repository.Url}</div>
        </div>
        <div className="text-sm opacity-65">
          {translate('plugins.repositories.lastSync')}&nbsp;
          {formatDateTime(repository.LastFetchedAt) || translate('common.never')}
        </div>
      </InsetPanel>

      <ConfirmationPromptModal
        show={confirmDelete}
        title={translate('plugins.repositories.removeTitle')}
        confirmButtonType="danger"
        confirmText={translate('common.remove')}
        onClose={() => setConfirmDelete(false)}
        onConfirm={handleDelete}
      >
        <div className="flex flex-wrap">
          {translate('plugins.repositories.removeConfirmPrefix')}&nbsp;
          <span className="font-semibold text-panel-text-important">{repository.Name}</span>
          {translate('plugins.repositories.removeConfirmSuffix')}
        </div>
      </ConfirmationPromptModal>
    </>
  );
};

export default RepositoryCard;
