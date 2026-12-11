import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router';

import Button from '@/components/Input/Button';
import TransitionDiv from '@/components/TransitionDiv';
import { translate } from '@/core/i18n';
import { useCompleteSetupMutation, useSetDefaultUserMutation } from '@/core/react-query/init/mutations';
import { useServerStatusQuery } from '@/core/react-query/init/queries';
import { useSelector } from '@/core/store';
import useNavigateVoid from '@/hooks/useNavigateVoid';

import Footer from './Footer';

type OutletContextType = {
  setIsPersistent: (value: boolean) => void;
};

const StartServer = () => {
  const navigate = useNavigateVoid();

  const [pollingInterval, setPollingInterval] = useState(0);

  const { setIsPersistent } = useOutletContext<OutletContextType>();
  const { mutate: completeSetup } = useCompleteSetupMutation();
  const { isPending: isUserPending, mutate: setDefaultUser } = useSetDefaultUserMutation();
  const serverStatusQuery = useServerStatusQuery(pollingInterval);

  const user = useSelector(state => state.firstrun.user);
  const startupMessage = serverStatusQuery.data?.StartupMessage;

  const handleStart = () => {
    // Without an account the server would create `Default` with a blank password.
    if (!user.Username) {
      navigate('../local-account');
      return;
    }
    // The server only holds the account in memory, so a restart since `Local Account` has dropped it.
    setDefaultUser(user, {
      onSuccess: () => {
        setIsPersistent(true);
        completeSetup();
        setPollingInterval(500);
      },
    });
  };

  useEffect(() => {
    if (serverStatusQuery.data?.State === 'Started' || serverStatusQuery.data?.State === 'Failed') {
      // oxlint-disable-next-line react/set-state-in-effect -- stop polling once the server has started or failed
      setPollingInterval(0);
    }
  }, [serverStatusQuery.data]);

  return (
    <>
      <title>{translate('firstRun.pageTitle', { step: translate('firstRun.step.startServer') })}</title>
      <TransitionDiv className="flex max-w-152 flex-col justify-center gap-y-6">
        <div className="text-xl font-semibold">{translate('firstRun.step.startServer')}</div>
        <div className="text-justify">{translate('firstRun.startServer.description')}</div>
        <div className="flex flex-col">
          <div className="flex gap-x-2">
            <span className="font-semibold">{translate('common.status')}:</span>
            {serverStatusQuery.data?.State === 'Started'
              ? <span className="font-semibold">{translate('firstRun.startServer.started')}</span>
              // Never a bare text node: page translators replace those, and React then crashes removing the original.
              : ((startupMessage && <span key={startupMessage}>{startupMessage}</span>)
                ?? <span className="font-semibold">{translate('firstRun.startServer.notStarted')}</span>)}
          </div>
          {serverStatusQuery.data?.State === 'Failed' && (
            <div className="mt-6 flex flex-col gap-y-4">
              <div className="text-justify">
                <span className="font-semibold text-panel-text-danger">
                  {translate('firstRun.startServer.failedTitle')}&nbsp;
                </span>
                {translate('firstRun.startServer.failedDescription')}
              </div>
              <div className="flex justify-center gap-x-3 font-semibold">
                <Button onClick={() => navigate('/webui/status')} buttonType="secondary" className="w-48 py-2">
                  {translate('firstRun.startServer.serverStatus')}
                </Button>
                <Button
                  onClick={() => navigate('/webui/plugin-management')}
                  buttonType="primary"
                  className="w-48 py-2"
                >
                  {translate('firstRun.startServer.managePlugins')}
                </Button>
              </div>
            </div>
          )}
          <div className="mt-24 flex items-center justify-center">
            {pollingInterval === 0
              && ((!serverStatusQuery.isSuccess && !serverStatusQuery.isError)
                || serverStatusQuery.data?.State === 'Waiting')
              && (
                <Button
                  onClick={() => handleStart()}
                  buttonType="primary"
                  className="w-64 py-2 font-semibold"
                  loading={isUserPending}
                >
                  {translate('firstRun.step.startServer')}
                </Button>
              )}
          </div>
        </div>
      </TransitionDiv>
      <Footer nextDisabled />
    </>
  );
};

export default StartServer;
