import MetadataSearchSettings from '@/components/Settings/MetadataSitesSettings/MetadataSearchSettings';
import MetadataSourceList from '@/components/Settings/MetadataSitesSettings/MetadataSourceList';
import TransitionDiv from '@/components/TransitionDiv';
import { translate } from '@/core/i18n';
import useFirstRunSettingsContext from '@/hooks/useFirstRunSettingsContext';

const MetadataTab = () => {
  const { metadataDraft, newSettings, setMetadataDraft, setNewSettings } = useFirstRunSettingsContext();

  return (
    <TransitionDiv className="flex flex-col gap-y-6">
      <div>{translate('firstRun.metadataSources.tab.description')}</div>

      <div className="border-b border-panel-border" />

      <div className="flex flex-col gap-y-6">
        <div className="font-semibold">{translate('firstRun.metadataSources.tab.searchOptions')}</div>
        <div className="flex flex-col gap-y-1">
          <MetadataSearchSettings newSettings={newSettings} setNewSettings={setNewSettings} />
        </div>
      </div>

      <div className="border-b border-panel-border" />

      <MetadataSourceList
        metadataDraft={metadataDraft}
        newSettings={newSettings}
        setMetadataDraft={setMetadataDraft}
        setNewSettings={setNewSettings}
      />
    </TransitionDiv>
  );
};

export default MetadataTab;
