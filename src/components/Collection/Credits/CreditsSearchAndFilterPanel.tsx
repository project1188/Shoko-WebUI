import type { ChangeEvent } from 'react';
import { mdiInformationOutline, mdiMagnify, mdiPlayCircleOutline } from '@mdi/js';
import Icon from '@mdi/react';

import Checkbox from '@/components/Input/Checkbox';
import Input from '@/components/Input/Input';
import ShokoPanel from '@/components/Panels/ShokoPanel';
import { translate } from '@/core/i18n';

type Props = {
  inputPlaceholder: string;
  search: string;
  handleSearchChange: (event: ChangeEvent<HTMLInputElement>) => void;
  roleFilter: Set<string>;
  handleFilterChange: (event: ChangeEvent<HTMLInputElement>) => void;
  uniqueRoles: string[];
  refreshAniDbAction: () => void;
  aniDbRefreshing: boolean;
};
const CreditsSearchAndFilterPanel = (
  {
    aniDbRefreshing,
    handleFilterChange,
    handleSearchChange,
    inputPlaceholder,
    refreshAniDbAction,
    roleFilter,
    search,
    uniqueRoles,
  }: Props,
) => (
  <ShokoPanel
    title={translate('series.searchAndFilter')}
    className="w-100"
    contentClassName="gap-y-6"
    sticky
    transparent
    fullHeight={false}
  >
    <div className="flex flex-col gap-y-2">
      <span className="flex w-full text-base font-semibold">
        {translate('common.name')}
      </span>
      <Input
        id="search"
        startIcon={mdiMagnify}
        type="text"
        placeholder={inputPlaceholder}
        value={search}
        inputClassName="px-4 py-3"
        onChange={handleSearchChange}
      />
    </div>
    <div className="flex flex-col gap-y-2">
      <div className="text-base font-semibold">{translate('series.credits.roles')}</div>
      <div className="flex flex-col gap-y-2 rounded-lg bg-panel-input p-6">
        {uniqueRoles.map(desc => (
          <Checkbox
            justify
            label={desc}
            key={desc}
            id={desc}
            isChecked={!roleFilter.has(desc)}
            onChange={handleFilterChange}
          />
        ))}
      </div>
    </div>
    <div className="flex flex-col gap-y-2">
      <div className="text-base font-semibold">{translate('series.credits.quickActions')}</div>
      <button
        type="button"
        className="flex w-full flex-row justify-between disabled:cursor-not-allowed disabled:opacity-65"
        onClick={refreshAniDbAction}
        disabled={aniDbRefreshing}
      >
        {translate('series.credits.forceRefresh')}
        <Icon
          path={mdiPlayCircleOutline}
          className="pointer-events-auto text-panel-icon-action group-disabled:cursor-not-allowed"
          size={1}
        />
      </button>
    </div>
    <hr className="border border-panel-border" />
    <div className="flex flex-row gap-x-3">
      <Icon path={mdiInformationOutline} className="text-panel-icon-warning" size={1} />
      <div className="grow text-base font-semibold">
        {translate('series.credits.spoilerWarning')}
      </div>
    </div>
  </ShokoPanel>
);

export default CreditsSearchAndFilterPanel;
