import cx from 'classnames';

import { translate } from '@/core/i18n';

import type { MatchRatingValues } from '@/core/types/api/episode';

const getAbbreviation = (rating?: MatchRatingValues) => {
  switch (rating) {
    case 'DateAndTitleMatches':
      return ['DT', translate('metadata.linking.matchRating.dateAndTitle')];
    case 'DateAndTitleKindaMatches':
      return ['~DT', translate('metadata.linking.matchRating.dateAndApproxTitle')];
    case 'DateMatches':
      return ['D', translate('common.date')];
    case 'TitleMatches':
      return ['T', translate('common.title')];
    case 'TitleKindaMatches':
      return ['~T', translate('metadata.linking.matchRating.approxTitle')];
    case 'DateKindaMatches':
      return ['~D', translate('metadata.linking.matchRating.approxDate')];
    case 'DateAndNumberMatches':
      return ['DN', translate('metadata.linking.matchRating.dateAndNumber')];
    case 'DateOffsetMatches':
      return ['~DN', translate('metadata.linking.matchRating.numberOffset')];
    case 'UserVerified':
      return ['UO', translate('metadata.linking.matchRating.userOverride')];
    case 'FirstAvailable':
      return ['BG', translate('metadata.linking.matchRating.bestGuess')];
    default:
      return ['', ''];
  }
};

type Props = {
  isDisabled: boolean;
  isOdd: boolean;
  rating?: MatchRatingValues;
};

const MatchRating = ({ isDisabled, isOdd, rating }: Props) => (
  <div
    className={cx(
      'flex w-16 items-center justify-center rounded-md border border-panel-border text-button-primary-text',
      {
        'bg-panel-text-important': rating === 'DateAndTitleMatches'
          || rating === 'TitleMatches' || rating === 'DateAndNumberMatches',
        'bg-panel-text-warning': rating === 'DateMatches' || rating === 'TitleKindaMatches'
          || rating === 'DateAndTitleKindaMatches' || rating === 'DateKindaMatches' || rating === 'DateOffsetMatches',
        'bg-panel-text-primary': rating === 'UserVerified',
        'bg-panel-text-danger': rating === 'FirstAvailable',
        'bg-panel-background': (!rating || rating === 'None') && !isOdd,
        'bg-panel-background-alt': (!rating || rating === 'None') && isOdd,
        'opacity-65': isDisabled,
      },
    )}
    data-tooltip-id="tooltip"
    data-tooltip-content={getAbbreviation(rating)[1]}
  >
    {getAbbreviation(rating)[0]}
  </div>
);

export default MatchRating;
