import { useMemo, useState } from 'react';
import { mdiLoading, mdiRefresh, mdiTrashCanOutline } from '@mdi/js';
import { Icon } from '@mdi/react';
import { useToggle } from 'usehooks-ts';

import ConfirmationPromptModal from '@/components/Dialogs/ConfirmationPromptModal';
import Button from '@/components/Input/Button';
import InsetPanel from '@/components/Panels/InsetPanel';
import RepositoryModal from '@/components/Settings/PluginManagement/Dialogs/RepositoryModal';
import { translate } from '@/core/i18n';
import {
  useDeletePluginPackageRepositoryMutation,
  useSyncAllPluginPackageRepositoriesMutation,
  useSyncPluginPackageRepositoryMutation,
} from '@/core/react-query/plugin-package/mutations';
import { usePluginPackageRepositoriesQuery } from '@/core/react-query/plugin-package/queries';
import toast from '@/core/toast';
import { formatDate } from '@/core/util';

import type { PackageRepositoryInfoType } from '@/core/types/api/plugin-package';

const RepositoryCard = ({ repository }: { repository: PackageRepositoryInfoType }) => {
  const { isPending: isSyncPending, mutate: syncRepository } = useSyncPluginPackageRepositoryMutation();
  const { isPending: isDeletePending, mutateAsync: deleteRepository } = useDeletePluginPackageRepositoryMutation();

  const [confirmDelete, setConfirmDelete] = useState(false);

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
            <div className="font-semibold">{repository.Name}</div>
            <div className="flex gap-x-2">
              <Button onClick={handleSync} disabled={isSyncPending} tooltip={translate('plugins.repositories.sync')}>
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
          <div className="truncate text-sm opacity-65">{repository.Url}</div>
        </div>
        <div className="text-sm opacity-65">
          {translate('plugins.repositories.lastSync')}&nbsp;
          {formatDate(repository.LastFetchedAt, 'MMMM Do, YYYY HH:mm') || translate('common.never')}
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

type Props = {
  query: string;
};

const RepositoriesSection = ({ query }: Props) => {
  const repositoriesQuery = usePluginPackageRepositoriesQuery();
  const { isPending: isSyncAllPending, mutate: syncAll } = useSyncAllPluginPackageRepositoriesMutation();
  const [showRepositoryModal, toggleRepositoryModal] = useToggle(false);

  const repositories = useMemo(() => {
    if (!repositoriesQuery.data) return [];
    if (!query) return repositoriesQuery.data;

    const matchesQuery = (value: string) => value.toLowerCase().includes(query);

    return repositoriesQuery.data.filter(repository => [repository.Name, repository.Url].some(matchesQuery));
  }, [query, repositoriesQuery.data]);

  const handleSyncAll = () => {
    syncAll(undefined, {
      onSuccess: () => toast.success(translate('plugins.repositories.syncedAll')),
      onError: () => toast.error(translate('plugins.repositories.syncAllFailed')),
    });
  };

  if (repositoriesQuery.isPending) {
    return (
      <div className="flex grow items-center justify-center text-panel-text-primary">
        <Icon path={mdiLoading} spin size={4} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-y-4">
      <div className="flex justify-end gap-x-3">
        <Button
          buttonType="secondary"
          buttonSize="normal"
          onClick={toggleRepositoryModal}
        >
          {translate('plugins.repositories.add')}
        </Button>

        <Button
          buttonType="secondary"
          buttonSize="normal"
          onClick={handleSyncAll}
          loading={isSyncAllPending}
          disabled={repositoriesQuery.isError}
        >
          {translate('plugins.repositories.syncAll')}
        </Button>
      </div>

      {(repositoriesQuery.isError || repositoriesQuery.data?.length === 0) && (
        <InsetPanel className="flex flex-col gap-y-2 p-6">
          <div className="text-lg font-semibold">{translate('plugins.repositories.unavailable')}</div>
          <div className="opacity-65">
            {repositoriesQuery.isError
              ? translate('plugins.repositories.loadFailed')
              : translate('plugins.repositories.empty')}
          </div>
        </InsetPanel>
      )}

      <div className="flex flex-col gap-y-3">
        {repositories.map(repository => (
          <RepositoryCard
            key={repository.ID}
            repository={repository}
          />
        ))}
      </div>

      <RepositoryModal
        show={showRepositoryModal}
        onClose={toggleRepositoryModal}
      />
    </div>
  );
};

export default RepositoriesSection;
