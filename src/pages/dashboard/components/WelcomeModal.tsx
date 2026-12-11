import Modal from 'react-modal';

import Button from '@/components/Input/Button';
import { translate } from '@/core/i18n';
import useDocsUrl from '@/hooks/useDocsUrl';

type Props = {
  onClose: () => void;
  show: boolean;
};

const WelcomeModal = (props: Props) => {
  const {
    onClose,
    show,
  } = props;

  Modal.setAppElement('#app-root');
  const docsUrl = useDocsUrl();

  return (
    <Modal
      isOpen={show}
      onRequestClose={onClose}
      overlayClassName="fixed inset-0 bg-black/50 z-[110]"
      shouldCloseOnOverlayClick={false}
      className="flex h-full items-center justify-center"
    >
      <div className="flex h-fit w-full items-center justify-center">
        <div
          className="flex h-[66%] w-150 flex-col rounded-lg border border-panel-border bg-panel-background drop-shadow-lg"
          onClick={event => event.stopPropagation()}
        >
          <div>
            <div className="rounded-t-lg border-b border-panel-border bg-panel-background-alt p-6 text-xl font-semibold">
              <div className="flex text-xl font-semibold">{translate('dashboard.welcome.title')}</div>
            </div>
          </div>
          <div className="flex grow flex-col gap-y-6">
            <div className="flex flex-col gap-y-6 p-6">
              <p>{translate('dashboard.welcome.description')}</p>
              <p>{translate('dashboard.welcome.closingNote')}</p>
              <p className="flex flex-col">
                <a className="font-semibold text-panel-text-primary" href={docsUrl}>
                  {translate('dashboard.welcome.usingShoko')}
                </a>
                <a className="font-semibold text-panel-text-primary" href={`${docsUrl}/faq`}>
                  {translate('dashboard.welcome.faq')}
                </a>
              </p>
              <p className="flex flex-col">
                <a className="font-semibold text-panel-text-primary" href={docsUrl}>
                  {translate('dashboard.welcome.playerIntegrations')}
                </a>
                <a className="font-semibold text-panel-text-primary" href="https://discord.gg/vpeHDsg">
                  {translate('dashboard.welcome.communitySupport')}
                </a>
              </p>

              <Button buttonSize="normal" buttonType="primary" onClick={onClose}>
                {translate('dashboard.welcome.dismiss')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default WelcomeModal;
