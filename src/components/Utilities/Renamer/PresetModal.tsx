import { useState } from 'react';

import Button from '@/components/Input/Button';
import Input from '@/components/Input/Input';
import Select from '@/components/Input/Select';
import ModalPanel from '@/components/Panels/ModalPanel';
import { translate } from '@/core/i18n';
import {
  useCreateRelocationPresetMutation,
  useUpdateRelocationPresetMutation,
} from '@/core/react-query/relocation/mutations';
import { useRelocationProvidersQuery } from '@/core/react-query/relocation/queries';
import toast from '@/core/toast';

import type { RelocationPresetType } from '@/core/types/api/relocation';

type Props = {
  onClose: () => void;
  preset?: RelocationPresetType;
  rename: boolean;
  show: boolean;
};

const PresetModal = (props: Props) => {
  const {
    onClose,
    preset,
    rename,
    show,
  } = props;
  const providers = useRelocationProvidersQuery(show && !rename).data;

  const [presetName, setPresetName] = useState(rename ? preset?.Name ?? '' : '');
  const [pickedProvider, setPickedProvider] = useState<string | undefined>();

  const selectedProvider = rename
    ? preset?.ProviderID ?? 'na'
    : pickedProvider ?? providers?.[0]?.ID ?? 'na';

  const { isPending: isCreatePresetPending, mutate: createPreset } = useCreateRelocationPresetMutation();
  const { isPending: isUpdatePresetPending, mutate: updatePreset } = useUpdateRelocationPresetMutation();

  const handleSave = () => {
    if (rename) {
      if (!preset) return;

      updatePreset({
        presetId: preset.ID,
        Name: presetName,
      }, {
        onSuccess: onClose,
        onError: () => toast.error(translate('renamer.toast.presetRenameFailed')),
      });
      return;
    }

    createPreset({
      Name: presetName,
      ProviderID: selectedProvider,
    }, {
      onSuccess: (newPreset) => {
        toast.success(
          translate('renamer.toast.presetCreated'),
          translate('renamer.toast.presetCreatedDetail', { name: newPreset.Name }),
        );
        onClose();
      },
      onError: () => toast.error(translate('renamer.toast.presetCreateFailed')),
    });
  };

  return (
    <ModalPanel
      show={show}
      onRequestClose={onClose}
      header={rename ? translate('renamer.preset.rename') : translate('renamer.preset.create')}
      size="sm"
    >
      <Select
        label={translate('renamer.preset.provider')}
        id="provider"
        value={selectedProvider}
        onChange={event => setPickedProvider(event.target.value)}
        disabled={rename}
      >
        {providers?.map(provider => (
          <option key={provider.ID} value={provider.ID}>
            {`${provider.Name} - ${provider.Version}`}
          </option>
        ))}

        {providers?.length === 0 && (
          <option key="na" value="na">
            {translate('renamer.preset.noProviders')}
          </option>
        )}

        {rename && (
          <option key={selectedProvider} value={selectedProvider}>
            {selectedProvider}
          </option>
        )}
      </Select>

      <Input
        id="preset-name"
        type="text"
        label={translate('renamer.preset.name')}
        value={presetName}
        onChange={event => setPresetName(event.target.value)}
      />

      <div className="flex justify-end gap-x-3 font-semibold">
        <Button onClick={onClose} buttonType="secondary" className="px-6 py-2">
          {translate('common.cancel')}
        </Button>
        <Button
          onClick={handleSave}
          buttonType="primary"
          className="px-6 py-2"
          loading={isUpdatePresetPending || isCreatePresetPending}
          disabled={!presetName || selectedProvider === 'na'}
        >
          {translate('common.save')}
        </Button>
      </div>
    </ModalPanel>
  );
};

export default PresetModal;
