import ShokoMascot from '@/../images/shoko_mascot.png';
import Button from '@/components/Input/Button';
import Events from '@/core/events';
import { translate } from '@/core/i18n';
import { useVersionQuery } from '@/core/react-query/init/queries';
import { useUpdateWebuiMutation } from '@/core/react-query/webui/mutations';
import { useDispatch } from '@/core/store';
import { getMinimumServerVersion } from '@/core/util';

const UnsupportedPage = () => {
  const dispatch = useDispatch();
  const { isPending: isUpdateWebuiPending, mutate: updateWebui } = useUpdateWebuiMutation();

  const versionQuery = useVersionQuery();
  const isVersionUnreadable = !versionQuery.isPending && !versionQuery.data?.Server?.Version;

  const handleLogout = () => {
    dispatch({ type: Events.AUTH_LOGOUT });
  };

  const handleWebUiUpdate = () => {
    updateWebui('Stable', {
      onSuccess: () => handleLogout(),
    });
  };

  return (
    <>
      <title>{translate('status.unsupported.title')}</title>
      <div className="relative flex grow items-center justify-center overflow-hidden p-6">
        <div className="z-20 flex h-full max-w-225.75 flex-col items-center justify-center gap-y-4 overflow-y-auto md:gap-y-6">
          <div className="text-2xl text-panel-text md:text-5xl">{translate('status.unsupported.stop')}</div>
          <div className="text-2xl text-panel-text md:text-5xl">{translate('status.unsupported.blocked')}</div>
          <div className="flex flex-col gap-y-4">
            {isVersionUnreadable
              ? <div>{translate('status.unsupported.unreadableVersion')}</div>
              : <div>{translate('status.unsupported.incompatibleVersion')}</div>}
            <div>{translate('status.unsupported.daily')}</div>
            <div>
              {translate('status.unsupported.stablePrefix')}&nbsp;
              <span className="font-semibold text-panel-text-important">
                {translate('status.unsupported.stableHighlight')}&nbsp;
              </span>
              {translate('status.unsupported.stableSuffix')}
            </div>
            <div>
              {translate('status.unsupported.helpPrefix')}&nbsp;
              <a
                href="https://discord.gg/vpeHDsg"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-panel-text-primary"
              >
                Discord
              </a>
              &nbsp;{translate('status.unsupported.helpSuffix')}
            </div>
            {versionQuery.data?.Server && (
              <div>
                {translate('status.unsupported.serverVersion')}&nbsp;
                {versionQuery.data.Server.Version}
                <br />
                {translate('status.unsupported.minimumServerVersion')}&nbsp;
                {getMinimumServerVersion()}
                <br />
                {translate('status.unsupported.webuiVersion')}&nbsp;
                {versionQuery.data.WebUI?.Version}
              </div>
            )}
          </div>
          <div className="flex flex-col gap-y-2 md:flex-row md:gap-x-4">
            <Button
              onClick={handleWebUiUpdate}
              className="px-4 py-2 drop-shadow-md"
              buttonType="primary"
              loading={isUpdateWebuiPending}
            >
              {translate('status.unsupported.forceUpdate')}
            </Button>
          </div>
        </div>
        <img
          src={ShokoMascot}
          alt={translate('status.mascotAlt')}
          className="absolute -right-36 -bottom-40 z-10 opacity-30"
        />
      </div>
    </>
  );
};

export default UnsupportedPage;
