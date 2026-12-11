import { useState } from 'react';

import Action from '@/components/Collection/Series/EditSeriesTabs/Action';
import ConfirmationPromptModal from '@/components/Dialogs/ConfirmationPromptModal';
import { translate } from '@/core/i18n';
import { useDeleteSeriesMutation } from '@/core/react-query/series/mutations';
import toast from '@/core/toast';
import useNavigateVoid from '@/hooks/useNavigateVoid';

type Props = {
  seriesId: number;
};

const DeleteActionsTab = ({ seriesId }: Props) => {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const navigate = useNavigateVoid();

  const { isPending: deletePending, mutate: deleteSeries, mutateAsync: deleteSeriesAsync } = useDeleteSeriesMutation();

  const navigateToCollection = () => navigate('/webui/collection');

  const handleDelete = async () => {
    if (!showConfirmModal || deletePending) return;
    await deleteSeriesAsync({ seriesId, deleteFiles: true, completelyRemove: true })
      .then(() => {
        toast.success(translate('series.delete.deletedCompletely'));
        navigateToCollection();
      })
      .catch(() => toast.error(translate('series.delete.failed')));
  };

  return (
    <div className="flex grow flex-col gap-y-4 overflow-y-auto">
      <Action
        name={translate('series.delete.keepFiles.name')}
        description={translate('series.delete.keepFiles.description')}
        onClick={() =>
          deleteSeries({ seriesId, deleteFiles: false }, {
            onSuccess: () => {
              toast.success(translate('series.delete.deleted'));
              navigateToCollection();
            },
          })}
      />
      <Action
        name={translate('series.delete.removeFiles.name')}
        description={translate('series.delete.removeFiles.description')}
        onClick={() =>
          deleteSeries({ seriesId, deleteFiles: true }, {
            onSuccess: () => {
              toast.success(translate('series.delete.deletedWithFiles'));
              navigateToCollection();
            },
          })}
      />
      <Action
        name={translate('series.delete.allData.name')}
        description={translate('series.delete.allData.description')}
        onClick={() => setShowConfirmModal(true)}
      />
      <ConfirmationPromptModal
        show={showConfirmModal}
        title={translate('series.delete.confirmTitle')}
        onConfirm={handleDelete}
        onClose={() => setShowConfirmModal(false)}
        confirmText={translate('common.delete')}
        confirmButtonType="danger"
      >
        {translate('series.delete.confirmBody')}
      </ConfirmationPromptModal>
    </div>
  );
};

export default DeleteActionsTab;
