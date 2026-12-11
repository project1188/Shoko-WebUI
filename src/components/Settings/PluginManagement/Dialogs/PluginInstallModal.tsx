import Button from '@/components/Input/Button';
import InsetPanel from '@/components/Panels/InsetPanel';
import ModalPanel from '@/components/Panels/ModalPanel';
import ShokoMarkdown from '@/components/ShokoMarkdown';
import { translate } from '@/core/i18n';
import { useInstallPluginPackageMutation } from '@/core/react-query/plugin-package/mutations';
import toast from '@/core/toast';

import type { PackageReleaseInfoType } from '@/core/types/api/plugin-package';

type PackageType = {
  Manifest: {
    Name: string;
  };
  Release: PackageReleaseInfoType;
};

type Props = {
  show: boolean;
  onClose: () => void;
  oldPackage?: PackageType;
  newPackage: PackageType;
  packageId: string;
};

const PluginInstallModal = (props: Props) => {
  const { newPackage, oldPackage, onClose, packageId, show } = props;

  const { isPending: isInstallPending, mutate: installPlugin } = useInstallPluginPackageMutation();

  const handleInstall = () => {
    if (!newPackage) return;
    installPlugin({ packageId, releaseVersion: newPackage.Release.Version }, {
      onSuccess: () => {
        toast.success(
          translate(oldPackage ? 'plugins.install.upgraded' : 'plugins.install.installed'),
          `${newPackage.Manifest.Name} ${newPackage.Release.Version}`,
        );
        onClose();
      },
      onError: () =>
        toast.error(
          translate(oldPackage ? 'plugins.install.upgradeFailed' : 'plugins.install.installFailed'),
          `${newPackage.Manifest.Name} ${newPackage.Release.Version}`,
        ),
    });
  };

  return (
    <ModalPanel
      show={show}
      onRequestClose={onClose}
      size="md"
      header={translate(
        oldPackage ? 'plugins.install.upgradeTitle' : 'plugins.install.installTitle',
        { name: newPackage.Manifest.Name ?? translate('plugins.install.pluginName') },
      )}
      footer={
        <div className="flex justify-end gap-x-2">
          <Button buttonType="secondary" buttonSize="normal" onClick={onClose}>
            {translate('common.cancel')}
          </Button>

          <Button
            buttonType="primary"
            buttonSize="normal"
            onClick={handleInstall}
            loading={isInstallPending}
          >
            {oldPackage ? translate('plugins.install.upgrade') : translate('common.install')}
          </Button>
        </div>
      }
    >
      <div className="grid w-74 grid-cols-2">
        {oldPackage && (
          <>
            {translate('plugins.install.currentVersion')}
            <div className="font-bold">
              {oldPackage.Release.Version}
              {oldPackage.Release.Channel === 'Dev' && ' (Dev)'}
            </div>
          </>
        )}
        {translate(oldPackage ? 'plugins.install.latestVersion' : 'plugins.install.version')}
        <div className="font-bold">
          {newPackage.Release.Version}
          {newPackage.Release.Channel === 'Dev' && ' (Dev)'}
        </div>
      </div>

      <InsetPanel className="flex flex-col gap-y-6 overflow-auto p-4">
        <ShokoMarkdown>
          {newPackage.Release.ReleaseNotes ?? translate('plugins.install.noReleaseNotes')}
        </ShokoMarkdown>
      </InsetPanel>
    </ModalPanel>
  );
};

export default PluginInstallModal;
