import { useState } from 'react';
import { Navigate, useParams } from 'react-router';
import { mdiCogOutline, mdiMagnify } from '@mdi/js';
import Icon from '@mdi/react';
import { useDebounceValue, useToggle } from 'usehooks-ts';

import Button from '@/components/Input/Button';
import Input from '@/components/Input/Input';
import MultiStateButton from '@/components/Input/MultiStateButton';
import PluginUpdateSettingsModal from '@/components/Settings/PluginManagement/Dialogs/PluginUpdateSettingsModal';
import BrowseSection from '@/components/Settings/PluginManagement/Sections/BrowseSection';
import InstalledSection from '@/components/Settings/PluginManagement/Sections/InstalledSection';
import RepositoriesSection from '@/components/Settings/PluginManagement/Sections/RepositoriesSection';
import UpdatesSection from '@/components/Settings/PluginManagement/Sections/UpdatesSection';
import SettingsHeader from '@/components/Settings/SettingsHeader';
import { translate } from '@/core/i18n';
import useNavigateVoid from '@/hooks/useNavigateVoid';

const sections = [
  { label: translate('plugins.sections.installed'), value: 'installed' },
  { label: translate('plugins.sections.browse'), value: 'browse' },
  { label: translate('plugins.sections.updates'), value: 'updates' },
  { label: translate('plugins.sections.repositories'), value: 'repositories' },
] as const;

const isValidSection = (section?: string): section is typeof sections[number]['value'] =>
  !!section && sections.some(item => item.value === section);

const PluginManagementSettings = () => {
  const navigate = useNavigateVoid();
  const { section } = useParams();
  const [query, setQuery] = useState('');
  const [debouncedQuery] = useDebounceValue(query?.toLowerCase().trim(), 300);
  const [showSettingsModal, toggleSettingsModal] = useToggle(false);

  if (!isValidSection(section)) {
    return <Navigate replace to="../installed" />;
  }

  return (
    <>
      <SettingsHeader
        title={translate('plugins.management.title')}
        actions={
          <Button onClick={toggleSettingsModal} tooltip={translate('plugins.management.settingsTooltip')}>
            <Icon className="text-panel-icon-action" path={mdiCogOutline} size={1} />
          </Button>
        }
      >
        {translate('plugins.management.description')}
      </SettingsHeader>

      <div className="border-b border-panel-border" />

      <MultiStateButton
        activeState={section}
        onStateChange={state => navigate(`../${state}`)}
        states={sections}
      />

      <Input
        id="plugin-search"
        type="text"
        value={query}
        onChange={event => setQuery(event.target.value)}
        placeholder={translate('plugins.management.searchPlaceholder')}
        startIcon={mdiMagnify}
      />

      {section === 'installed' && <InstalledSection query={debouncedQuery} />}
      {section === 'browse' && <BrowseSection query={debouncedQuery} />}
      {section === 'updates' && <UpdatesSection query={debouncedQuery} />}
      {section === 'repositories' && <RepositoriesSection query={debouncedQuery} />}

      <PluginUpdateSettingsModal show={showSettingsModal} onClose={toggleSettingsModal} />
    </>
  );
};

export default PluginManagementSettings;
