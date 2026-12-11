import { translate } from '@/core/i18n';

import type { ImageEntityValues } from '@/core/types/api/common';

export const getImageEntityLabel = (imageType: ImageEntityValues) => {
  switch (imageType) {
    case 'Primary':
      return translate('messages.image.type.primary');
    case 'Backdrop':
      return translate('messages.image.type.backdrop');
    case 'Banner':
      return translate('messages.image.type.banner');
    case 'Logo':
      return translate('messages.image.type.logo');
    case 'Disc':
      return translate('messages.image.type.disc');
    default:
      return translate('messages.image.type.none');
  }
};
