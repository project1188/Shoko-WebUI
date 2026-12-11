import { mdiMinusCircleOutline, mdiPencilCircleOutline } from '@mdi/js';
import { Icon } from '@mdi/react';

import ManagedFolderModal from '@/components/Dialogs/ManagedFolderModal';
import Button from '@/components/Input/Button';
import TransitionDiv from '@/components/TransitionDiv';
import { translate } from '@/core/i18n';
import { useDeleteManagedFolderMutation } from '@/core/react-query/managed-folder/mutations';
import { useManagedFoldersQuery } from '@/core/react-query/managed-folder/queries';
import { setSaved as setFirstRunSaved } from '@/core/slices/firstrun';
import { setEdit as setFolderModalEdit, setStatus as setFolderModalStatus } from '@/core/slices/modals/managedFolder';
import { useDispatch } from '@/core/store';
import toast from '@/core/toast';

import Footer from './Footer';

import type { ManagedFolderType } from '@/core/types/api/managed-folder';

const Folder = (props: ManagedFolderType) => {
  const {
    DropFolderType,
    ID,
    Name,
    Path,
    WatchForNewFiles,
  } = props;

  const dispatch = useDispatch();
  const { mutate: deleteFolder } = useDeleteManagedFolderMutation();

  const handleDeleteFolder = (folderId: number) => {
    deleteFolder({ folderId }, {
      onSuccess: () => toast.success(translate('firstRun.managedFolders.deleteSuccess')),
    });
  };

  const flags: string[] = [];
  if (DropFolderType === 'Source') flags.push(translate('firstRun.managedFolders.flagSource'));
  if (DropFolderType === 'Destination') flags.push(translate('firstRun.managedFolders.flagDestination'));
  if (DropFolderType === 'Both') {
    flags.push(translate('firstRun.managedFolders.flagSource'), translate('firstRun.managedFolders.flagDestination'));
  }
  if (WatchForNewFiles) flags.push(translate('firstRun.managedFolders.flagWatch'));

  return (
    <div className="flex flex-col">
      <div className="flex justify-between font-semibold">
        {Name}
        <div className="flex gap-x-3">
          <Button onClick={() => dispatch(setFolderModalEdit(ID))}>
            <Icon path={mdiPencilCircleOutline} size={1} className="text-panel-text-primary" />
          </Button>
          <Button onClick={() => handleDeleteFolder(ID)}>
            <Icon path={mdiMinusCircleOutline} size={1} className="text-panel-text-danger" />
          </Button>
        </div>
      </div>
      <div className="mt-3.5 flex justify-between">
        {translate('common.location')}
        <span>{Path}</span>
      </div>
      <div className="mt-1 flex justify-between">
        {translate('common.type')}
        <span>{flags.join(', ')}</span>
      </div>
    </div>
  );
};

const ManagedFolders = () => {
  const dispatch = useDispatch();

  const managedFolderQuery = useManagedFoldersQuery();
  const managedFolders = managedFolderQuery?.data ?? [] as ManagedFolderType[];

  return (
    <>
      <title>{translate('firstRun.pageTitle', { step: translate('firstRun.step.managedFolders') })}</title>
      <TransitionDiv className="flex max-w-152 flex-col justify-center gap-y-6 overflow-y-auto">
        <div className="text-xl font-semibold">{translate('firstRun.step.managedFolders')}</div>
        <div className="text-justify">{translate('firstRun.managedFolders.description')}</div>
        <div className="flex font-semibold">
          <Button onClick={() => dispatch(setFolderModalStatus(true))} buttonType="primary" className="px-6 py-2">
            {translate('firstRun.managedFolders.add')}
          </Button>
        </div>
        {managedFolders.length > 0
          ? (
            <>
              <div className="font-semibold">
                {translate('firstRun.managedFolders.current')}
              </div>
              <div className="flex max-h-80 flex-col gap-y-6 overflow-y-auto">
                {managedFolders.map(folder => <Folder key={folder.ID} {...folder} />)}
              </div>
            </>
          )
          : <div className="font-semibold">{translate('firstRun.managedFolders.empty')}</div>}
        <Footer nextPage="data-collection" saveFunction={() => dispatch(setFirstRunSaved('managed-folders'))} />
      </TransitionDiv>

      <ManagedFolderModal />
    </>
  );
};

export default ManagedFolders;
