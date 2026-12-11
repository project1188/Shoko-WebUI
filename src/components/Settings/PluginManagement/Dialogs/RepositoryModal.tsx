import { useState } from 'react';

import Button from '@/components/Input/Button';
import Input from '@/components/Input/Input';
import ModalPanel from '@/components/Panels/ModalPanel';
import { translate } from '@/core/i18n';
import { useAddPluginPackageRepositoryMutation } from '@/core/react-query/plugin-package/mutations';
import toast from '@/core/toast';

type Props = {
  show: boolean;
  onClose: () => void;
};

const RepositoryModal = ({ onClose, show }: Props) => {
  const { isPending, mutate: addRepository } = useAddPluginPackageRepositoryMutation();
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');

  const reset = () => {
    setName('');
    setUrl('');
  };

  const isSubmitDisabled = !name.trim() || !url.trim();

  const handleSubmit = () => {
    try {
      const repositoryUrl = new URL(url.trim());

      if (repositoryUrl.protocol !== 'http:' && repositoryUrl.protocol !== 'https:') {
        toast.warning(
          translate('plugins.repositories.invalidUrl'),
          translate('plugins.repositories.invalidProtocol'),
        );
        return;
      }
    } catch {
      toast.warning(
        translate('plugins.repositories.invalidUrl'),
        translate('plugins.repositories.invalidManifest'),
      );
      return;
    }

    addRepository({ name: name.trim(), url: url.trim() }, {
      onSuccess: () => {
        toast.success(
          translate('plugins.repositories.added'),
          translate('plugins.repositories.addedMessage', { name: name.trim() }),
        );
        reset();
        onClose();
      },
      onError: () => toast.error(translate('plugins.repositories.addFailed'), name.trim()),
    });
  };

  return (
    <ModalPanel
      show={show}
      onRequestClose={onClose}
      onAfterOpen={reset}
      size="sm"
      header={translate('plugins.repositories.add')}
    >
      <div className="flex flex-col gap-y-3">
        <Input
          id="plugin-repository-name"
          type="text"
          label={translate('common.name')}
          value={name}
          onChange={event => setName(event.target.value)}
          placeholder={translate('plugins.repositories.namePlaceholder')}
        />

        <Input
          id="plugin-repository-url"
          type="text"
          label={translate('plugins.repositories.manifestUrl')}
          value={url}
          onChange={event => setUrl(event.target.value)}
          placeholder="https://example.com/manifest.json"
        />
      </div>

      <div className="mt-6 flex justify-end gap-x-3">
        <Button buttonType="secondary" buttonSize="normal" onClick={onClose}>
          {translate('common.cancel')}
        </Button>

        <Button
          buttonType="primary"
          buttonSize="normal"
          onClick={handleSubmit}
          loading={isPending}
          disabled={isSubmitDisabled}
          tooltip={isSubmitDisabled ? translate('plugins.repositories.missingFields') : undefined}
        >
          {translate('plugins.repositories.add')}
        </Button>
      </div>
    </ModalPanel>
  );
};

export default RepositoryModal;
