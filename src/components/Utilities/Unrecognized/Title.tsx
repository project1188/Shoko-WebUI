import TabTitle from '@/components/Utilities/TabTitle';
import { translate } from '@/core/i18n';

const tabs = [
  { id: 'files', name: translate('unrecognized.tabs.unrecognized') },
  { id: 'manually-linked-files', name: translate('unrecognized.tabs.manuallyLinked') },
  { id: 'ignored-files', name: translate('unrecognized.tabs.ignored') },
];

const Title = () => <TabTitle basePath="../unrecognized" tabs={tabs} title={translate('unrecognized.title')} />;

export default Title;
