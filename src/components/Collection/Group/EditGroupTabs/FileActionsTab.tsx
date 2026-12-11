import Action from '@/components/Collection/Group/EditGroupTabs/Action';
import { translate } from '@/core/i18n';
import { useRelocateGroupFilesMutation } from '@/core/react-query/group/mutations';

type Props = {
  groupId: number;
};

const FileActionsTab = ({ groupId }: Props) => {
  const { mutate: relocateGroupFiles } = useRelocateGroupFilesMutation(groupId);

  return (
    <div className="flex h-88 grow flex-col gap-y-4 overflow-y-auto">
      <Action
        name={translate('filter.group.relocateFiles')}
        description={translate('filter.group.relocateDescription')}
        onClick={relocateGroupFiles}
      />
    </div>
  );
};

export default FileActionsTab;
