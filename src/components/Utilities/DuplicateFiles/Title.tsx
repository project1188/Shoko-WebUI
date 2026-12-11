import TabTitle from '@/components/Utilities/TabTitle';
import { translate } from '@/core/i18n';

const tabs = [
  { id: 'linked', name: translate('utilities.duplicateFiles.tabs.linked') },
  { id: 'unrecognized', name: translate('utilities.duplicateFiles.tabs.unrecognized') },
];

const Title = () => (
  <TabTitle
    basePath="../duplicate-files"
    tabs={tabs}
    title={translate('shell.utilities.duplicateFiles')}
  />
);

export default Title;
