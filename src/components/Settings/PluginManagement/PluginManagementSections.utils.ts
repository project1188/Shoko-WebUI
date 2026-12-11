import { translate } from '@/core/i18n';

export const pluginManagementSections = [
  { label: translate('plugins.sections.installed'), value: 'installed' },
  { label: translate('plugins.sections.browse'), value: 'browse' },
  { label: translate('plugins.sections.updates'), value: 'updates' },
  { label: translate('plugins.sections.repositories'), value: 'repositories' },
] as const;

export type PluginManagementSectionType = typeof pluginManagementSections[number]['value'];

export const isPluginManagementSection = (section?: string): section is PluginManagementSectionType =>
  !!section && pluginManagementSections.some(item => item.value === section);
