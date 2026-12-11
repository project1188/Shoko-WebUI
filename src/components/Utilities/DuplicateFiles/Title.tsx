import TabTitle from '@/components/Utilities/TabTitle';
import { translate } from '@/core/i18n';

const tabs = [
  { id: 'linked', name: 'Linked' },
  { id: 'unrecognized', name: 'Unrecognized' },
];

const Title = () => (
  <TabTitle
    basePath="../duplicate-files"
    tabs={tabs}
    title={translate('shell.utilities.duplicateFiles')}
  />
);

export default Title;
