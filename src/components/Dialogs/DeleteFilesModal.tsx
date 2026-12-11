import { useEffect, useMemo } from 'react';
import { mdiMinusCircleOutline } from '@mdi/js';
import Icon from '@mdi/react';

import Button from '@/components/Input/Button';
import ModalPanel from '@/components/Panels/ModalPanel';
import { translate } from '@/core/i18n';

import type { FileType } from '@/core/types/api/file';

type Props = {
  selectedFiles: FileType[];
  show: boolean;
  removeFile: (fileId: number) => void;
  onConfirm: () => void;
  onClose: () => void;
};

const Title = ({ fileCount }: { fileCount: number }) => (
  <div className="flex flex-row justify-between gap-x-0.5 text-xl font-semibold">
    <div>{translate('dialogs.deleteFiles.title')}</div>
    <div>
      <span className="text-panel-text-important">{fileCount}</span>
      &nbsp;
      {translate('dialogs.deleteFiles.filesLabel', { count: fileCount })}
    </div>
  </div>
);

const DeleteFilesModal = (props: Props) => {
  const { onClose, onConfirm, removeFile, selectedFiles, show: showModal } = props;

  const handleConfirm = () => {
    onClose();
    onConfirm();
  };

  const fileList = useMemo(
    () =>
      selectedFiles.map(file => (
        <div
          key={`file-${file.ID}`}
          className="mt-2 flex gap-x-3 first:mt-0"
          onClick={() => removeFile(file.ID)}
        >
          <div className="grow">
            {file.Locations[0]?.RelativePath?.split(/[/\\]+/g).slice(-2).join('/')
              ?? translate('dialogs.deleteFiles.missingPath', { id: file.ID })}
          </div>
          <div className="cursor-pointer text-panel-text-danger">
            <Icon path={mdiMinusCircleOutline} size={1} />
          </div>
        </div>
      )),
    [selectedFiles, removeFile],
  );

  useEffect(() => {
    if (showModal && selectedFiles.length === 0) {
      onClose();
    }
  }, [showModal, selectedFiles, onClose]);

  return (
    <ModalPanel
      show={showModal}
      onRequestClose={onClose}
      size="md"
      header={<Title fileCount={fileList.length} />}
    >
      <div className="flex flex-col gap-y-4">
        <p>{translate('dialogs.deleteFiles.confirm')}</p>
        <p>{translate('dialogs.deleteFiles.removeHint')}</p>
      </div>
      <div className="flex flex-row">
        <div className="mt-2 w-full rounded-lg border border-panel-border bg-panel-background-alt p-4">
          <div className="flex h-64 flex-col overflow-y-auto bg-panel-background-alt">
            {fileList}
          </div>
        </div>
      </div>
      <div className="flex justify-end gap-x-3 font-semibold">
        <Button onClick={onClose} buttonType="secondary" className="px-6 py-2">
          {translate('common.cancel')}
        </Button>
        <Button onClick={handleConfirm} buttonType="danger" className="px-6 py-2">
          {translate('dialogs.deleteFiles.confirmButton')}
        </Button>
      </div>
    </ModalPanel>
  );
};

export default DeleteFilesModal;
