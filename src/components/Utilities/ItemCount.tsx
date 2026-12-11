import { translate } from '@/core/i18n';

type Props = {
  count: number;
  selected?: number;
  suffix?: string;
  selectedSuffix?: string;
};

const ItemCount = ({ count, selected, selectedSuffix, suffix }: Props) => (
  <div className="text-lg font-semibold">
    <span>
      <span className="text-panel-text-important">
        {count}
        &nbsp;
      </span>
      {suffix && suffix}
      {!suffix && translate(count === 1 ? 'common.file' : 'common.files')}
    </span>
    {(selected ?? 0) > 0 && (
      <>
        <span>&nbsp;|&nbsp;</span>
        <span>
          <span className="text-panel-text-important">
            {selected ?? 0}
            &nbsp;
          </span>
          {selectedSuffix && `${selectedSuffix} `}
          {translate('common.selected')}
        </span>
      </>
    )}
  </div>
);

export default ItemCount;
