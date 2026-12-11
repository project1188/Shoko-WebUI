import Action from '@/components/Collection/Series/EditSeriesTabs/Action';
import { translate } from '@/core/i18n';
import {
  useRehashSeriesFilesMutation,
  useRelocateSeriesFilesMutation,
  useRescanSeriesFilesMutation,
} from '@/core/react-query/series/mutations';

type Props = {
  seriesId: number;
};

const FileActionsTab = ({ seriesId }: Props) => {
  const { mutate: rehashSeriesFiles } = useRehashSeriesFilesMutation(seriesId);
  const { mutate: rescanSeriesFiles } = useRescanSeriesFilesMutation(seriesId);
  const { mutate: relocateSeriesFiles } = useRelocateSeriesFilesMutation(seriesId);

  return (
    <div className="flex h-88 grow flex-col gap-y-4 overflow-y-auto">
      <Action
        name={translate('series.fileActions.rescan.name')}
        description={translate('series.fileActions.rescan.description')}
        onClick={rescanSeriesFiles}
      />
      <Action
        name={translate('series.fileActions.rehash.name')}
        description={translate('series.fileActions.rehash.description')}
        onClick={rehashSeriesFiles}
      />
      <Action
        name={translate('series.fileActions.relocate.name')}
        description={translate('series.fileActions.relocate.description')}
        onClick={relocateSeriesFiles}
      />
    </div>
  );
};

export default FileActionsTab;
