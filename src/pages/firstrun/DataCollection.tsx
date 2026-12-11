import TransitionDiv from '@/components/TransitionDiv';
import { translate } from '@/core/i18n';

import Footer from './Footer';

const DataCollection = () => (
  <>
    <title>{translate('firstRun.pageTitle', { step: translate('firstRun.step.dataCollection') })}</title>
    <TransitionDiv className="flex max-w-152 flex-col justify-center gap-y-6">
      <div className="text-xl font-semibold">{translate('firstRun.step.dataCollection')}</div>
      <div className="text-justify">
        {translate('firstRun.dataCollection.introPrefix')}&nbsp;
        <a
          href="https://sentry.io/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-panel-text-primary hover:underline"
        >
          Sentry.io
        </a>
        {translate('firstRun.dataCollection.introSuffix')}
      </div>
      <div className="text-justify">{translate('firstRun.dataCollection.privacy')}</div>
      <div className="text-justify">{translate('firstRun.dataCollection.assurance')}</div>
      <Footer nextPage="" finish />
    </TransitionDiv>
  </>
);

export default DataCollection;
