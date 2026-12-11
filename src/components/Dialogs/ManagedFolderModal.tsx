import { useState } from 'react';
import type { ChangeEvent, ReactNode } from 'react';
import { mdiFolderOpen, mdiRadioboxBlank, mdiRadioboxMarked } from '@mdi/js';
import { Icon } from '@mdi/react';
import cx from 'classnames';
import { find } from 'lodash';

import Button from '@/components/Input/Button';
import Checkbox from '@/components/Input/Checkbox';
import Input from '@/components/Input/Input';
import Select from '@/components/Input/Select';
import ModalPanel from '@/components/Panels/ModalPanel';
import { translate } from '@/core/i18n';
import {
  useCreateManagedFolderMutation,
  useDeleteManagedFolderMutation,
  useUpdateManagedFolderMutation,
} from '@/core/react-query/managed-folder/mutations';
import { useManagedFoldersQuery } from '@/core/react-query/managed-folder/queries';
import { setStatus as setBrowseStatus } from '@/core/slices/modals/browseFolder';
import { setStatus } from '@/core/slices/modals/managedFolder';
import { useDispatch, useSelector } from '@/core/store';
import toast from '@/core/toast';

import BrowseFolderModal from './BrowseFolderModal';
import ConfirmationPromptModal from './ConfirmationPromptModal';

import type { ManagedFolderType } from '@/core/types/api/managed-folder';

const defaultManagedFolder = {
  WatchForNewFiles: false,
  DropFolderType: 'None',
  Path: '',
  Name: '',
  ID: 0,
} as ManagedFolderType;

type DeleteMode = 'remove-records' | 'keep-records';

type DeleteModeOptionProps = {
  description: ReactNode;
  isSelected: boolean;
  onSelect: () => void;
  title: string;
};

const DeleteModeOption = ({ description, isSelected, onSelect, title }: DeleteModeOptionProps) => (
  <Button
    onClick={onSelect}
    className={cx(
      'flex gap-x-2 rounded-lg border p-4 text-left transition-colors',
      isSelected
        ? 'border-panel-text-primary bg-panel-background-alt'
        : 'border-panel-border hover:bg-panel-background-alt',
    )}
  >
    <Icon
      className="shrink-0 text-panel-icon-action"
      path={isSelected ? mdiRadioboxMarked : mdiRadioboxBlank}
      size={1}
    />
    <div className="flex flex-col gap-y-1">
      <div className="font-semibold">{title}</div>
      <div className="text-sm font-medium opacity-65">{description}</div>
    </div>
  </Button>
);

const ManagedFolderModal = () => {
  const dispatch = useDispatch();

  const { ID, edit, status } = useSelector(state => state.modals.managedFolder);

  const managedFolderQuery = useManagedFoldersQuery();
  const managedFolders = managedFolderQuery?.data ?? [] as ManagedFolderType[];

  const { isPending: isCreatePending, mutate: createFolder } = useCreateManagedFolderMutation();
  const { isPending: isDeletePending, mutateAsync: deleteFolder } = useDeleteManagedFolderMutation();
  const { isPending: isUpdatePending, mutate: updateFolder } = useUpdateManagedFolderMutation();

  const [managedFolder, setManagedFolder] = useState(defaultManagedFolder);
  const [deleteMode, setDeleteMode] = useState<DeleteMode>('keep-records');
  const [removeFromMyList, setRemoveFromMyList] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const getFolderDetails = () => {
    setManagedFolder(defaultManagedFolder);
    setDeleteMode('keep-records');
    setRemoveFromMyList(true);
    setShowDeleteConfirm(false);

    if (edit) {
      const folderDetails = find(managedFolders, { ID }) ?? {};
      setManagedFolder({ ...managedFolder, ...folderDetails });
    }
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const name = event.target.id;
    const value = name === 'WatchForNewFiles' ? event.target.value === '1' : event.target.value;
    setManagedFolder({ ...managedFolder, [name]: value });
  };

  const handleBrowse = () => dispatch(setBrowseStatus(true));
  const handleClose = () => dispatch(setStatus(false));

  const handleDelete = async () => {
    if (!ID) return;
    const removeRecords = deleteMode === 'remove-records';
    await deleteFolder({
      folderId: ID,
      removeRecords,
      skipEvents: removeRecords ? !removeFromMyList : undefined,
    })
      .then(() => {
        toast.success(translate('settings.managedFolder.deleteSuccess'));
        dispatch(setStatus(false));
      })
      .catch(() => {
        toast.error(translate('settings.managedFolder.deleteFailed'));
      });
  };

  const handleSave = () => {
    if (edit) {
      updateFolder(managedFolder, {
        onSuccess: () => {
          toast.success(translate('settings.managedFolder.editSuccess'));
          dispatch(setStatus(false));
        },
      });
    } else {
      createFolder(managedFolder, {
        onSuccess: () => {
          toast.success(translate('settings.managedFolder.addSuccess'));
          dispatch(setStatus(false));
        },
      });
    }
  };

  const onFolderSelect = (Path: string) => setManagedFolder({ ...managedFolder, Path });
  const isLoading = isCreatePending || isDeletePending || isUpdatePending;

  return (
    <>
      <ModalPanel
        show={status}
        onRequestClose={handleClose}
        onAfterOpen={() => getFolderDetails()}
        header={edit ? translate('settings.managedFolder.editTitle') : translate('settings.managedFolder.addTitle')}
        size="sm"
        noPadding
      >
        <div>
          <div className="flex flex-col gap-y-6 p-6">
            <Input
              id="Name"
              value={managedFolder.Name}
              label={translate('common.name')}
              type="text"
              placeholder={translate('settings.managedFolder.namePlaceholder')}
              onChange={handleInputChange}
              className="w-full"
            />
            <Input
              id="Path"
              value={managedFolder.Path}
              label={translate('common.location')}
              type="text"
              placeholder={translate('common.location')}
              onChange={handleInputChange}
              className="w-full"
              endIcons={[{ icon: mdiFolderOpen, onClick: handleBrowse }]}
            />
            <Select
              label={translate('settings.managedFolder.dropType')}
              id="DropFolderType"
              value={managedFolder.DropFolderType ?? 'None'}
              onChange={handleInputChange}
              className="w-full"
            >
              <option value="None">{translate('common.none')}</option>
              <option value="Source">{translate('common.source')}</option>
              <option value="Destination">{translate('settings.managedFolder.dropTypeDestination')}</option>
              <option value="Both">{translate('settings.managedFolder.dropTypeBoth')}</option>
            </Select>
            <Select
              label={translate('settings.managedFolder.watchForNewFiles')}
              id="WatchForNewFiles"
              value={managedFolder.WatchForNewFiles ? 1 : 0}
              onChange={handleInputChange}
              className="w-full"
            >
              <option value={0}>{translate('common.no')}</option>
              <option value={1}>{translate('common.yes')}</option>
            </Select>
          </div>
          <div className="rounded-b-lg border-t border-panel-border bg-panel-background-alt p-6">
            <div className="flex justify-end gap-x-3 font-semibold">
              {edit && (
                <Button onClick={() => setShowDeleteConfirm(true)} buttonType="danger" buttonSize="normal">
                  {translate('common.delete')}
                </Button>
              )}
              <Button onClick={handleClose} buttonType="secondary" buttonSize="normal">
                {translate('common.cancel')}
              </Button>
              <Button
                onClick={handleSave}
                buttonType="primary"
                buttonSize="normal"
                disabled={managedFolder.Name === '' || managedFolder.Path === '' || isLoading}
              >
                {translate('common.save')}
              </Button>
            </div>
          </div>
        </div>
      </ModalPanel>
      <ConfirmationPromptModal
        onConfirm={handleDelete}
        onClose={() => setShowDeleteConfirm(false)}
        show={showDeleteConfirm}
        title={translate('settings.managedFolder.deleteTitle')}
        confirmButtonType={deleteMode === 'remove-records' ? 'danger' : 'primary'}
        confirmText={deleteMode === 'remove-records'
          ? translate('settings.managedFolder.deleteRecords')
          : translate('settings.managedFolder.removeFolderOnly')}
      >
        <div>
          {translate('settings.managedFolder.deleteConfirmPrefix')}&nbsp;
          <span className="font-semibold text-panel-text-important">{managedFolder.Name}</span>
          {translate('settings.managedFolder.deleteConfirmSuffix')}
        </div>

        <div>
          <div className="text-sm opacity-65">{translate('common.location')}</div>
          <div className="break-all text-panel-text-important">{managedFolder.Path}</div>
        </div>

        <div className="flex flex-col gap-y-3">
          <DeleteModeOption
            title={translate('settings.managedFolder.deleteFilesMovedTitle')}
            description={translate('settings.managedFolder.deleteFilesMovedDescription')}
            isSelected={deleteMode === 'keep-records'}
            onSelect={() => setDeleteMode('keep-records')}
          />
          <DeleteModeOption
            title={translate('settings.managedFolder.deleteFilesGoneTitle')}
            description={translate('settings.managedFolder.deleteFilesGoneDescription')}
            isSelected={deleteMode === 'remove-records'}
            onSelect={() => setDeleteMode('remove-records')}
          />
        </div>

        {deleteMode === 'keep-records' && (
          <div className="text-sm opacity-65">
            {translate('settings.managedFolder.keepRecordsNotePrefix')}&nbsp;
            <span className="font-semibold text-panel-text-important">Remove Missing Files</span>
            &nbsp;{translate('settings.managedFolder.keepRecordsNoteMiddle')}&nbsp;
            <span className="font-semibold text-panel-text-important">Remove Missing Files (Keep in MyList)</span>
            &nbsp;{translate('settings.managedFolder.keepRecordsNoteSuffix')}
          </div>
        )}

        {deleteMode === 'remove-records' && (
          <div className="flex flex-col gap-y-2">
            <Checkbox
              id="remove-from-mylist"
              isChecked={removeFromMyList}
              onChange={event => setRemoveFromMyList(event.target.checked)}
              label={translate('settings.managedFolder.removeFromMyList')}
              labelRight
            />
            <div className="text-sm opacity-65">
              {translate('settings.managedFolder.removeFromMyListNote')}
            </div>
          </div>
        )}
      </ConfirmationPromptModal>
      <BrowseFolderModal onSelect={onFolderSelect} />
    </>
  );
};

export default ManagedFolderModal;
