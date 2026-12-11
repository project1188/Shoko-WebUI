import { useMemo, useState } from 'react';
import { useOutletContext, useParams } from 'react-router';
import useMeasure from 'react-use-measure';
import { mdiImagePlusOutline, mdiLoading, mdiStarCircleOutline } from '@mdi/js';
import { Icon } from '@mdi/react';
import { useVirtualizer } from '@tanstack/react-virtual';
import cx from 'classnames';
import { capitalize, debounce } from 'lodash';
import { useToggle } from 'usehooks-ts';

import BackgroundImagePlaceholderDiv from '@/components/BackgroundImagePlaceholderDiv';
import ImageUploadModal from '@/components/Collection/ImageUploadModal';
import ConfirmationPromptModal from '@/components/Dialogs/ConfirmationPromptModal';
import Button from '@/components/Input/Button';
import MultiStateButton from '@/components/Input/MultiStateButton';
import ShokoPanel from '@/components/Panels/ShokoPanel';
import { translate } from '@/core/i18n';
import { useDeleteImageMutation } from '@/core/react-query/image-management/mutations';
import {
  useSetSeriesPreferredImageMutation,
  useUnsetSeriesPreferredImageMutation,
} from '@/core/react-query/series/mutations';
import { useSeriesImagesInfiniteQuery } from '@/core/react-query/series/queries';
import { pxPerRem } from '@/core/util';
import useFlattenListResult from '@/hooks/useFlattenListResult';
import useNavigateVoid from '@/hooks/useNavigateVoid';

import type { SeriesContextType } from '@/components/Collection/constants';
import type { TranslationKey } from '@/core/i18n';
import type { ImageEntityValues, ImageType } from '@/core/types/api/common';
import type { ImageTabType } from '@/core/types/api/image';

const tabToImageTypeMap: Record<ImageTabType, ImageEntityValues> = {
  Posters: 'Primary',
  Backdrops: 'Backdrop',
  Logos: 'Logo',
};

const tabToLabelKeyMap = {
  Posters: 'series.images.poster',
  Backdrops: 'series.images.backdrop',
  Logos: 'series.images.logo',
} as const;

const tabToListedKeyMap: Record<ImageTabType, TranslationKey> = {
  Posters: 'series.images.postersListed',
  Backdrops: 'series.images.backdropsListed',
  Logos: 'series.images.logosListed',
};

const tabStates = [
  { label: translate('series.images.posters'), value: 'Posters' as const },
  { label: translate('series.images.backdrops'), value: 'Backdrops' as const },
  { label: translate('series.images.logos'), value: 'Logos' as const },
];

const InfoLine = ({ title, value }: { title: string, value: string }) => (
  <div className="flex w-full flex-col gap-y-1">
    <span className="font-semibold text-panel-text">{title}</span>
    <span className="line-clamp-1" title={value}>{value}</span>
  </div>
);

const imageItemSize: Record<ImageTabType, { height: number, width: number }> = {
  Posters: { width: 13, height: 19.5 },
  Backdrops: { width: 27, height: 16 },
  Logos: { width: 15, height: 15 },
};

const itemGap = 1; // rem

const SeriesImages = () => {
  const { imageType } = useParams();
  const { scrollRef, series } = useOutletContext<SeriesContextType>();
  const navigate = useNavigateVoid();

  const tabType = (imageType ? capitalize(imageType) : 'Posters') as ImageTabType;

  const { fetchNextPage, isFetchingNextPage, ...imagesQuery } = useSeriesImagesInfiniteQuery(
    series.IDs.ID,
    tabToImageTypeMap[tabType],
    { pageSize: 30 },
    !!series.IDs.ID,
  );

  const [images, imagesTotal] = useFlattenListResult(imagesQuery.data);

  const [selectedImage, setSelectedImage] = useState<ImageType | null>(null);
  const imageTypeLabel = translate(tabToLabelKeyMap[tabType]);

  const { mutate: setPreferred } = useSetSeriesPreferredImageMutation(series.IDs.ID, tabToImageTypeMap[tabType]);
  const { mutate: unsetPreferred } = useUnsetSeriesPreferredImageMutation(series.IDs.ID, tabToImageTypeMap[tabType]);
  const { mutateAsync: deleteImage } = useDeleteImageMutation();
  const [showUploadModal, toggleUploadModal] = useToggle(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleSelectionChange = (item: ImageType) => {
    setSelectedImage(prev => (prev?.UID === item.UID ? null : item));
  };

  const handleTogglePreferredImage = () => {
    if (!selectedImage) return;
    if (selectedImage.Preferred) {
      unsetPreferred(undefined, { onSuccess: () => setSelectedImage(null) });
    } else {
      setPreferred(selectedImage.UID, { onSuccess: () => setSelectedImage(null) });
    }
  };

  const handleDeleteImage = async () => {
    if (!selectedImage) return;
    await deleteImage(selectedImage.UID, {
      onSuccess: () => setSelectedImage(null),
    });
  };

  const handleTabChange = (newType: ImageTabType) => {
    setSelectedImage(null);
    navigate(`../images/${newType.toLowerCase()}`);
  };

  const [gridContainerRef, gridContainerBounds] = useMeasure();

  const { height: itemHeight, width: itemWidth } = imageItemSize[tabType];

  const itemsPerRow = gridContainerBounds.width > 0
    ? Math.max(1, Math.floor((gridContainerBounds.width / pxPerRem + itemGap) / (itemWidth + itemGap)))
    : 0;
  const rowCount = itemsPerRow > 0 ? Math.ceil(imagesTotal / itemsPerRow) : 0;

  // oxlint-disable-next-line react/incompatible-library -- @tanstack/react-virtual attaches refs during render, which is incompatible with the React Compiler
  const virtualizer = useVirtualizer({
    count: rowCount,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => itemHeight * pxPerRem,
    initialOffset: () => scrollRef.current?.scrollTop ?? 0,
    overscan: 4,
    gap: 24,
  });

  const fetchNextPageDebounced = useMemo(
    () =>
      debounce(() => {
        fetchNextPage().catch(console.error);
      }, 50),
    [fetchNextPage],
  );

  return (
    <>
      <title>
        {translate('series.pageTitle', { name: series.Name, section: translate('series.tabs.images') })}
      </title>
      <div className="flex w-full gap-x-6">
        <div className="flex w-100 min-w-64 flex-col">
          <ShokoPanel
            title={translate('series.images.selectedInfo')}
            contentClassName="gap-y-6"
            fullHeight={false}
            transparent
            sticky
          >
            <InfoLine
              title={translate('common.source')}
              value={selectedImage?.Source ?? '-'}
            />
            <InfoLine
              title={translate('common.size')}
              value={selectedImage?.Width && selectedImage?.Height
                ? `${selectedImage.Width} x ${selectedImage.Height}`
                : '-'}
            />
            <Button
              buttonType="primary"
              buttonSize="normal"
              disabled={!selectedImage}
              onClick={handleTogglePreferredImage}
            >
              {selectedImage?.Preferred
                ? translate('series.images.unsetPreferred', { type: imageTypeLabel })
                : translate('series.images.setPreferred', { type: imageTypeLabel })}
            </Button>
            <Button
              buttonType="danger"
              buttonSize="normal"
              disabled={!selectedImage || selectedImage.Source !== 'User'}
              tooltip={selectedImage && selectedImage.Source !== 'User'
                ? translate('series.images.deleteTooltip')
                : ''}
              onClick={() => setShowDeleteConfirm(true)}
            >
              {translate('series.images.delete', { type: imageTypeLabel })}
            </Button>
          </ShokoPanel>
        </div>
        <div className="flex grow flex-col gap-y-6">
          <div className="flex h-24.5 shrink-0 items-center justify-between rounded-lg border border-panel-border bg-panel-background-transparent p-6">
            <div className="text-xl font-semibold">
              {translate('series.tabs.images')} |&nbsp;
              <span className="text-panel-text-important">{imagesTotal || '-'}</span>
              &nbsp;
              {translate(tabToListedKeyMap[tabType])}
            </div>
            <div className="flex gap-x-6">
              <MultiStateButton activeState={tabType} onStateChange={handleTabChange} states={tabStates} />
              <Button
                buttonType="primary"
                buttonSize="small"
                onClick={toggleUploadModal}
                tooltip={translate('series.images.upload', { type: imageTypeLabel })}
              >
                <Icon path={mdiImagePlusOutline} size={1} />
              </Button>
            </div>
          </div>
          <div className="rounded-lg border border-panel-border bg-panel-background-transparent p-6">
            <div className="relative" style={{ height: virtualizer.getTotalSize() }} ref={gridContainerRef}>
              {virtualizer.getVirtualItems().map(virtualRow => (
                <div
                  key={virtualRow.key}
                  ref={virtualizer.measureElement}
                  data-index={virtualRow.index}
                  className="absolute top-0 left-0 flex w-full items-center justify-center gap-x-6"
                  style={{ transform: `translateY(${virtualRow.start}px)` }}
                >
                  {Array.from({ length: itemsPerRow }).map((_, colIndex) => {
                    const index = virtualRow.index * itemsPerRow + colIndex;
                    const image = images[index];
                    const isPlaceholder = index >= imagesTotal;

                    if (isPlaceholder) {
                      return (
                        <div
                          key={`placeholder-${index}`}
                          style={{ width: `${itemWidth}rem`, height: `${itemHeight}rem` }}
                        />
                      );
                    }

                    if (!image) {
                      if (!isFetchingNextPage) {
                        fetchNextPageDebounced();
                      }
                      return (
                        <div
                          key={`loading-${index}`}
                          className="flex shrink-0 items-center justify-center rounded-lg border border-panel-border text-panel-text-primary"
                          style={{
                            width: `${itemWidth}rem`,
                            height: `${itemHeight}rem`,
                          }}
                        >
                          <Icon path={mdiLoading} spin size={2} />
                        </div>
                      );
                    }

                    return (
                      <div
                        onClick={() => handleSelectionChange(image)}
                        key={image.UID}
                        className="group flex cursor-pointer items-center justify-between"
                        style={{ width: `${itemWidth}rem`, height: `${itemHeight}rem` }}
                      >
                        <BackgroundImagePlaceholderDiv
                          image={image}
                          contain={tabType === 'Logos'}
                          className={cx(
                            'size-full rounded-lg drop-shadow-md',
                            image === selectedImage
                              ? 'border-4 border-panel-text-important'
                              : 'border-2 border-panel-border',
                          )}
                          linkToImage
                          zoomOnHover
                          overlayOnHover
                        >
                          {image.Preferred && (
                            <div
                              className="absolute top-0 right-0 z-10 rounded-bl-lg bg-panel-background-overlay p-2 text-panel-text-important transition-opacity"
                              data-tooltip-id="tooltip"
                              data-tooltip-content={translate('common.preferred')}
                            >
                              <Icon path={mdiStarCircleOutline} size={1} />
                            </div>
                          )}
                        </BackgroundImagePlaceholderDiv>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <ImageUploadModal
        show={showUploadModal}
        onClose={toggleUploadModal}
        id={series.IDs.ID}
        type="series"
        imageType={tabType}
      />
      <ConfirmationPromptModal
        show={showDeleteConfirm}
        title={translate('series.images.delete', { type: imageTypeLabel })}
        onConfirm={handleDeleteImage}
        onClose={() => setShowDeleteConfirm(false)}
        confirmText={translate('common.delete')}
        confirmButtonType="danger"
      >
        {translate('series.images.deleteConfirm', { type: imageTypeLabel.toLowerCase() })}
      </ConfirmationPromptModal>
    </>
  );
};

export default SeriesImages;
