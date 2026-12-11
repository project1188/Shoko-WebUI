import Button from '@/components/Input/Button';
import TransitionDiv from '@/components/TransitionDiv';
import { translate } from '@/core/i18n';
import { useServerStatusQuery } from '@/core/react-query/init/queries';
import { setSaved as setFirstRunSaved } from '@/core/slices/firstrun';
import { useDispatch } from '@/core/store';
import useNavigateVoid from '@/hooks/useNavigateVoid';

const Acknowledgement = () => {
  const dispatch = useDispatch();

  const serverStatusQuery = useServerStatusQuery();

  const navigate = useNavigateVoid();

  const handleNext = () => {
    dispatch(setFirstRunSaved('acknowledgement'));
    navigate('../local-account');
  };

  return (
    <>
      <title>{translate('firstRun.pageTitle', { step: translate('firstRun.step.acknowledgement') })}</title>
      <TransitionDiv className="flex max-w-152 flex-col justify-center gap-y-6 text-justify">
        <div className="text-xl font-semibold">{translate('firstRun.step.acknowledgement')}</div>
        <div>{translate('firstRun.acknowledgement.disclaimer')}</div>
        <div>{translate('firstRun.acknowledgement.license')}</div>
        <div className="font-semibold text-panel-text-important">
          {translate('firstRun.acknowledgement.joinPrefix')}&nbsp;
          <a
            href="https://discord.gg/vpeHDsg"
            target="_blank"
            rel="noopener noreferrer"
            className="text-panel-text-primary hover:underline"
          >
            Discord
          </a>
          {translate('firstRun.acknowledgement.joinSuffix')}
        </div>
        <Button
          onClick={handleNext}
          buttonType="primary"
          className="py-2 font-semibold"
          disabled={serverStatusQuery.data?.State !== 'Waiting'}
        >
          {translate('common.continue')}
        </Button>
      </TransitionDiv>
    </>
  );
};

export default Acknowledgement;
