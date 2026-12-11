import { useMemo } from 'react';
import { mdiLoading } from '@mdi/js';
import { Icon } from '@mdi/react';
import { useToggle } from 'usehooks-ts';

import Button from '@/components/Input/Button';
import InsetPanel from '@/components/Panels/InsetPanel';
import RepositoryModal from '@/components/Settings/PluginManagement/Dialogs/RepositoryModal';
import RepositoryCard from '@/components/Settings/PluginManagement/RepositoryCard';
import { translate } from '@/core/i18n';
import {
  useRestoreDefaultPluginPackageRepositoriesMutation,
  useSyncAllPluginPackageRepositoriesMutation,
} from '@/core/react-query/plugin-package/mutations';
import { usePluginPackageRepositoriesQuery } from '@/core/react-query/plugin-package/queries';
import toast from '@/core/toast';

type Props = {
  query: string;
};

const RepositoriesSection = ({ query }: Props) => {
  const repositoriesQuery = usePluginPackageRepositoriesQuery();
  const { isPending: isSyncAllPending, mutate: syncAll } = useSyncAllPluginPackageRepositoriesMutation();
  const { isPending: isRestorePending, mutate: restoreDefaults } = useRestoreDefaultPluginPackageRepositoriesMutation();
  const [showRepositoryModal, toggleRepositoryModal] = useToggle(false);

  const handleRestoreDefaults = () => {
    restoreDefaults(undefined, {
      onSuccess: restored =>
        toast.success(
          restored.length > 0
            ? translate('plugins.repositories.restored')
            : translate('plugins.repositories.nothingToRestore'),
          restored.map(repository => repository.Name).join(', '),
        ),
      onError: () => toast.error(translate('plugins.repositories.restoreFailed')),
    });
  };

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
          onClick={handleRestoreDefaults}
          loading={isRestorePending}
          tooltip={translate('plugins.repositories.restoreDefaultsTooltip')}
        >
          {translate('plugins.repositories.restoreDefaults')}
        </Button>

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
