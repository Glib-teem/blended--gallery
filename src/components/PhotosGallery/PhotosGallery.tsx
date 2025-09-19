import Grid from '../Grid/Grid';
import PhotosGalleryItem from '../PhotosGalleryItem/PhotosGalleryItem';
import type { Photo } from '../../types/photo';
import styles from './PhotosGallery.module.css';

interface PhotosGalleryProps {
  photos: Photo[];
  onPhotoClick: (photo: Photo) => void;
  onLoadMore?: () => void;
  isLoading?: boolean;
}

export default function PhotosGallery({
  photos,
  onPhotoClick,
  onLoadMore,
  isLoading,
}: PhotosGalleryProps) {
  return (
    <div className={styles.galleryWrapper}>
      <Grid>
        {photos.map((photo) => (
          <PhotosGalleryItem
            key={photo.id}
            photo={photo}
            onPhotoClick={onPhotoClick}
          />
        ))}
      </Grid>

      {onLoadMore && (
        <div className={styles.loadMoreWrapper}>
          <button
            className={styles.loadMoreBtn}
            onClick={onLoadMore}
            disabled={isLoading}
          >
            {isLoading ? 'Loading...' : 'Load More'}
          </button>
        </div>
      )}
    </div>
  );
}
