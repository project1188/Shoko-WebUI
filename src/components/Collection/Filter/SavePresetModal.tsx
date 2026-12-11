import { useState } from 'react';
import { toNumber } from 'lodash';

import Button from '@/components/Input/Button';
import Input from '@/components/Input/Input';
import Select from '@/components/Input/Select';
import ModalPanel from '@/components/Panels/ModalPanel';
import { translate } from '@/core/i18n';
import { useCreateFilterMutation } from '@/core/react-query/filter/mutations';
import { useFiltersQuery } from '@/core/react-query/filter/queries';
import toast from '@/core/toast';

import type { FilterCondition } from '@/core/types/api/filter';

type Props = {
  show: boolean;
  onClose: () => void;
  filterCondition?: FilterCondition;
};

const SavePresetModal = ({ filterCondition, onClose, show }: Props) => {
  const filtersQuery = useFiltersQuery(show);

  const [name, setName] = useState('');
  const [parentFilter, setParentFilter] = useState(-1);

  const { isPending: isCreatePending, mutate: createFilter } = useCreateFilterMutation();

  const filterExists = filtersQuery.data?.List.some(filter => filter.Name === name) ?? false;

  const directoryFilters = filtersQuery.data?.List.filter(filter => filter.IsDirectory) ?? [];

  const handleSave = () => {
    createFilter({
      Name: name,
      ApplyAtSeriesLevel: true,
      Expression: filterCondition,
      Sorting: { Type: 'Name', IsInverted: false },
      ParentID: parentFilter === -1 ? undefined : parentFilter,
    }, {
      onSuccess: () => onClose(),
      onError: () => toast.error(translate('filter.presets.saveFailed')),
    });
  };

  return (
    <ModalPanel
      show={show}
      onRequestClose={onClose}
      onAfterOpen={() => {
        setName('');
        setParentFilter(-1);
      }}
      header={translate('filter.presets.savePreset')}
      size="sm"
    >
      <Input
        id="name"
        label={translate('common.name')}
        type="text"
        value={name}
        onChange={event => setName(event.target.value)}
      />

      <Select
        id="parentFilter"
        label={translate('filter.presets.parent')}
        value={parentFilter}
        onChange={event => setParentFilter(toNumber(event.target.value))}
        disabled={directoryFilters.length === 0}
      >
        <option value={-1}>{translate('common.none')}</option>
        {directoryFilters.map(filter => (
          <option key={filter.IDs.ID} value={filter.IDs.ID}>
            {filter.Name}
          </option>
        ))}
      </Select>

      <div className="flex justify-end gap-x-3 font-semibold">
        <Button
          onClick={onClose}
          buttonType="secondary"
          buttonSize="normal"
        >
          {translate('common.cancel')}
        </Button>
        <Button
          onClick={handleSave}
          buttonType="primary"
          buttonSize="normal"
          disabled={!name || filterExists}
          tooltip={filterExists ? translate('filter.presets.nameExists') : ''}
          loading={isCreatePending}
        >
          {translate('common.save')}
        </Button>
      </div>
    </ModalPanel>
  );
};

export default SavePresetModal;
