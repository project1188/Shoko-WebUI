import { useState } from 'react';

import PluginManagementSections from '@/components/Settings/PluginManagement/PluginManagementSections';
import PluginRestartPanel from '@/components/Settings/PluginManagement/PluginRestartPanel';
import TransitionDiv from '@/components/TransitionDiv';
import { translate } from '@/core/i18n';
import { setSaved as setFirstRunSaved } from '@/core/slices/firstrun';
import { useDispatch } from '@/core/store';

import Footer from './Footer';

import type { PluginManagementSectionType } from '@/components/Settings/PluginManagement/PluginManagementSections.utils';

const Plugins = () => {
  const dispatch = useDispatch();
  const [section, setSection] = useState<PluginManagementSectionType>('installed');

  return (
    <>
      <title>{translate('firstRun.pageTitle', { step: translate('firstRun.step.plugins') })}</title>
      <TransitionDiv className="flex size-full max-w-230 flex-col gap-y-6">
        <div className="text-xl font-semibold">{translate('firstRun.step.plugins')}</div>
        <div className="text-justify">
          {translate('firstRun.plugins.description')}
        </div>
        <PluginRestartPanel returnTo="/webui/firstrun/plugins">
          {translate('firstRun.plugins.restartNotice')}
        </PluginRestartPanel>
        <div className="flex min-h-0 grow flex-col gap-y-6 overflow-y-auto pr-4">
          <PluginManagementSections section={section} onSectionChange={setSection} />
        </div>
        <Footer
          nextPage="start-server"
          saveFunction={() => dispatch(setFirstRunSaved('plugins'))}
        />
      </TransitionDiv>
    </>
  );
};

export default Plugins;
