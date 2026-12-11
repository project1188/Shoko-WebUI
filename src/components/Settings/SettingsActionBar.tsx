import Button from '@/components/Input/Button';
import { translate } from '@/core/i18n';

type Props = {
  canSave: boolean;
  isSaving: boolean;
  onCancel: () => void;
  onSave: () => void;
};

const SettingsActionBar = ({ canSave, isSaving, onCancel, onSave }: Props) => (
  <div className="flex justify-end gap-x-3 font-semibold">
    <Button onClick={onCancel} buttonType="secondary" buttonSize="normal">
      {translate('common.cancel')}
    </Button>
    <Button onClick={onSave} buttonType="primary" buttonSize="normal" loading={isSaving} disabled={!canSave}>
      {translate('common.save')}
    </Button>
  </div>
);

export default SettingsActionBar;
