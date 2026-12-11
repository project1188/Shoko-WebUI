import prettyBytes from 'pretty-bytes';

import Select from '@/components/Input/Select';
import { translate } from '@/core/i18n';

import type { LogFileType } from '@/core/react-query/logging/types';

type Props = {
  files: LogFileType[];
  onChange: (fileId: string) => void;
  value: string;
};

const getLabel = ({ DailyNumber, Date, Format, IsCurrent, Size }: LogFileType) =>
  [
    DailyNumber > 0 ? `${Date} #${DailyNumber}` : Date,
    prettyBytes(Size),
    IsCurrent && translate('logs.fileSelect.current'),
    Format === 'legacy' && translate('logs.fileSelect.downloadOnly'),
  ].filter(Boolean).join(' · ');

// An empty value stands for the live tail.
const LogFileSelect = ({ files, onChange, value }: Props) => (
  <Select
    id="log-file"
    selectClassName="py-2! pr-10!"
    value={value}
    onChange={event => onChange(event.target.value)}
  >
    <option value="">{translate('logs.fileSelect.live')}</option>
    {files.map(file => <option key={file.ID} value={file.ID}>{getLabel(file)}</option>)}
  </Select>
);

export default LogFileSelect;
