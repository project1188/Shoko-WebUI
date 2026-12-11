import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router';

import Button from '@/components/Input/Button';
import TransitionDiv from '@/components/TransitionDiv';
import { translate } from '@/core/i18n';
import { useLoginMutation } from '@/core/react-query/auth/mutations';
import { useCompleteSetupMutation } from '@/core/react-query/init/mutations';
import { useServerStatusQuery } from '@/core/react-query/init/queries';
import { setSaved as setFirstRunSaved } from '@/core/slices/firstrun';
import { useDispatch, useSelector } from '@/core/store';
import useNavigateVoid from '@/hooks/useNavigateVoid';

import Footer from './Footer';

type OutletContextType = {
  setIsPersistent: (value: boolean) => void;
};

const StartServer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigateVoid();

  const [pollingInterval, setPollingInterval] = useState(0);

  const { setIsPersistent } = useOutletContext<OutletContextType>();
  const { mutate: completeSetup } = useCompleteSetupMutation();
  const { mutate: login } = useLoginMutation();
  const serverStatusQuery = useServerStatusQuery(pollingInterval);

  const user = useSelector(state => state.firstrun.user);

  const handleNext = () => {
    setPollingInterval(0);
    dispatch(setFirstRunSaved('start-server'));
    login(
      {
        user: user.Username,
        pass: user.Password,
        device: 'web-ui',
        rememberUser: false,
      },
      {
        onSuccess: () => navigate('../managed-folders'),
      },
    );
  };

  const handleStart = () => {
    setIsPersistent(true);
    completeSetup();
    setPollingInterval(500);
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
              : (serverStatusQuery.data?.StartupMessage
                ?? <span className="font-semibold">{translate('firstRun.startServer.notStarted')}</span>)}
          </div>
          <div className="mt-24 flex items-center justify-center">
            {pollingInterval === 0
              && ((!serverStatusQuery.isSuccess && !serverStatusQuery.isError)
                || serverStatusQuery.data?.State === 'Waiting')
              && (
                <Button onClick={() => handleStart()} buttonType="primary" className="w-64 py-2 font-semibold">
                  {translate('firstRun.step.startServer')}
                </Button>
              )}
          </div>
        </div>
        <Footer
          prevDisabled={serverStatusQuery.data?.State !== 'Waiting'}
          nextDisabled={serverStatusQuery.data?.State !== 'Started'}
          saveFunction={handleNext}
        />
      </TransitionDiv>
    </>
  );
};

export default StartServer;
