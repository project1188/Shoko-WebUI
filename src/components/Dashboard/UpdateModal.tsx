import { mdiDownloadCircleOutline } from '@mdi/js';
import { Icon } from '@mdi/react';

import Button from '@/components/Input/Button';
import ModalPanel from '@/components/Panels/ModalPanel';
import ShokoMarkdown from '@/components/ShokoMarkdown';
import { translate } from '@/core/i18n';

type Props = {
  children: string;
  currentVersion?: string;
  handleUpdate: () => void;
  latestVersion?: string;
  onClose: () => void;
  show: boolean;
  type: 'WebUI' | 'Server';
  updatePending: boolean;
  updateSuccess: boolean;
};

const UpdateModal = (props: Props) => {
  const {
    children,
    currentVersion,
    handleUpdate,
    latestVersion,
    onClose,
    show,
    type,
    updatePending,
    updateSuccess,
  } = props;

  return (
    <ModalPanel
      onRequestClose={onClose}
      show={show}
      size="sm"
      header={
        <div className="flex items-center gap-x-2">
          <Icon path={mdiDownloadCircleOutline} size={1} className="text-header-text-important" />
          {type === 'WebUI'
            ? translate('dashboard.updateModal.webuiUpdateAvailable')
            : translate('dashboard.updateModal.serverUpdateAvailable')}
        </div>
      }
      footer={
        <div className="flex justify-end gap-x-2">
          <Button buttonType="secondary" buttonSize="normal" onClick={onClose}>
            {type === 'WebUI' ? translate('common.cancel') : translate('common.close')}
          </Button>

          {type === 'WebUI' && (
            <Button
              buttonType="primary"
              buttonSize="normal"
              onClick={handleUpdate}
              loading={updatePending}
              disabled={updateSuccess}
              tooltip={updateSuccess ? translate('dashboard.updateModal.updateCompleted') : ''}
            >
              {translate('common.update')}
            </Button>
          )}
        </div>
      }
    >
      <div className="grid w-74 grid-cols-2">
        <div>{translate('dashboard.updateModal.currentVersion')}</div>
        <div className="font-bold">{currentVersion ?? translate('common.unknown')}</div>
        <div>{translate('dashboard.updateModal.latestVersion')}</div>
        <div className="font-bold">{latestVersion ?? translate('common.unknown')}</div>
      </div>
      <div className="flex flex-col gap-y-6 overflow-auto rounded-lg border border-panel-border bg-panel-input p-4">
        <ShokoMarkdown>
          {children}
        </ShokoMarkdown>
      </div>
    </ModalPanel>
  );
};

export default UpdateModal;
