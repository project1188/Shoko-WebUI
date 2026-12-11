import SettingsNavLink from '@/components/Settings/SettingsNavLink';
import SettingsPluginNav from '@/components/Settings/SettingsPluginNav';
import { translate } from '@/core/i18n';

const items = [
  { name: translate('settings.page.tabs.general'), path: 'general' },
  { name: translate('settings.page.tabs.import'), path: 'import' },
  { name: translate('settings.page.tabs.hashing'), path: 'hashing' },
  { name: translate('settings.page.tabs.releases'), path: 'releases' },
  { name: translate('settings.page.tabs.anidb'), path: 'anidb' },
  { name: translate('settings.page.tabs.metadata'), path: 'metadata' },
  { name: translate('settings.page.tabs.airingSchedule'), path: 'airing-schedule' },
  { name: translate('settings.page.tabs.collection'), path: 'collection' },
  { name: translate('settings.page.tabs.integrations'), path: 'integrations' },
  { name: translate('settings.page.tabs.scheduledActions'), path: 'scheduled-actions' },
  { name: translate('settings.page.tabs.releaseManagement'), path: 'release-management' },
  { name: translate('settings.page.tabs.pluginManagement'), path: 'plugin-management' },
  // { name: 'Display', path: 'display' },
  { name: translate('settings.page.tabs.userManagement'), path: 'user-management' },
  // { name: 'Themes', path: 'themes' },
  { name: translate('settings.page.tabs.apiKeys'), path: 'api-keys' },
];

const SettingsSidebar = () => (
  <div className="relative top-0 z-10 flex w-87.5 flex-col gap-y-4 rounded-lg border border-panel-border bg-panel-background-transparent p-6 font-semibold">
    <div className="sticky top-6">
      <div className="mb-8 text-center text-xl">
        {translate('settings.page.title')}
      </div>
      <div className="flex flex-col items-center gap-y-2">
        {items.map(item => (
          <SettingsNavLink to={item.path} key={item.path}>
            {item.name}
          </SettingsNavLink>
        ))}
        <SettingsPluginNav />
      </div>
    </div>
  </div>
);

export default SettingsSidebar;
