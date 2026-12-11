import TabTitle from '@/components/Utilities/TabTitle';
import { translate } from '@/core/i18n';

const tabs = [
  { id: 'files', name: 'Unrecognized' },
  { id: 'manually-linked-files', name: 'Manually Linked' },
  { id: 'ignored-files', name: 'Ignored' },
];

const Title = () => <TabTitle basePath="../unrecognized" tabs={tabs} title={translate('unrecognized.title')} />;

export default Title;
