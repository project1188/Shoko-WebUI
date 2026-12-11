import type { ChangeEvent, MouseEventHandler } from 'react';
import {
  mdiCogOutline,
  mdiFilterMenuOutline,
  mdiFilterOutline,
  mdiFormatListText,
  mdiMagnify,
  mdiPencil,
  mdiPencilOutline,
  mdiViewGridOutline,
} from '@mdi/js';
import { useToggle } from 'usehooks-ts';

import DisplaySettingsModal from '@/components/Collection/DisplaySettingsModal';
import FilterPresetsModal from '@/components/Dialogs/FilterPresetsModal';
import IconButton from '@/components/Input/IconButton';
import Input from '@/components/Input/Input';
import { translate } from '@/core/i18n';
import useEditGroupCallback from '@/hooks/collection/useEditGroupCallback';

import type { CollectionGroupType } from '@/core/types/api/collection';
import type { SeriesType } from '@/core/types/api/series';

type Props = {
  canEditFilter: boolean;
  groupSearch: string;
  isSeries: boolean;
  item: CollectionGroupType | SeriesType;
  mode: string;
  onEditFilter: () => void;
  seriesSearch: string;
  setSearch: (event: ChangeEvent<HTMLInputElement>) => void;
  toggleFilterSidebar: () => void;
  toggleMode: () => void;
};

const OptionButton = (
  { icon, onClick, tooltip }: {
    icon: string;
    onClick: MouseEventHandler<HTMLButtonElement>;
    tooltip?: string;
  },
) => (
  <IconButton
    icon={icon}
    buttonType="secondary"
    buttonSize="normal"
    onClick={onClick}
    tooltip={tooltip}
  />
);

const TitleOptions = (props: Props) => {
  const {
    canEditFilter,
    groupSearch,
    isSeries,
    item,
    mode,
    onEditFilter,
    seriesSearch,
    setSearch,
    toggleFilterSidebar,
    toggleMode,
  } = props;

  const [showFilterModal, toggleFilterModal] = useToggle(false);
  const [showDisplaySettingsModal, toggleDisplaySettingsModal] = useToggle(false);
  const editGroupModalCallback = useEditGroupCallback(item);

  return (
    <>
      <div className="flex gap-x-2">
        <Input
          id="search"
          type="text"
          placeholder={translate('common.searchEllipsis')}
          startIcon={mdiMagnify}
          value={isSeries ? seriesSearch : groupSearch}
          onChange={setSearch}
        />
        {!isSeries && (
          <OptionButton
            onClick={toggleFilterModal}
            icon={mdiFilterMenuOutline}
            tooltip={translate('collection.titleOptions.filterPresets')}
          />
        )}
        {isSeries && (
          <OptionButton
            onClick={editGroupModalCallback}
            icon={mdiPencil}
            tooltip={translate('collection.list.editGroup')}
          />
        )}
        {canEditFilter
          ? (
            <OptionButton
              onClick={onEditFilter}
              icon={mdiPencilOutline}
              tooltip={translate('collection.titleOptions.editFilter')}
            />
          )
          : (
            <OptionButton
              onClick={toggleFilterSidebar}
              icon={mdiFilterOutline}
              tooltip={translate('common.filter')}
            />
          )}
        <OptionButton
          onClick={toggleMode}
          icon={mode === 'poster' ? mdiFormatListText : mdiViewGridOutline}
          tooltip={translate('collection.titleOptions.switchMode', {
            mode: mode === 'poster' ? translate('collection.view.list') : translate('collection.view.poster'),
          })}
        />
        <OptionButton
          onClick={toggleDisplaySettingsModal}
          icon={mdiCogOutline}
          tooltip={translate('collection.displaySettings.title')}
        />
      </div>
      <FilterPresetsModal show={showFilterModal} onClose={toggleFilterModal} />
      <DisplaySettingsModal show={showDisplaySettingsModal} onClose={toggleDisplaySettingsModal} />
    </>
  );
};

export default TitleOptions;
