import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Section from '../Section/Section';
import Container from '../Container/Container';
import Form from '../Form/Form';
import PhotosGallery from '../PhotosGallery/PhotosGallery';
import Loader from '../Loader/Loader';
import Modal from '../Modal/Modal';
import Text from '../Text/Text';
import { getPhotos } from '../../services/photos';
import type { Photo } from '../../types/photo';

export default function App() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const handleFormSubmit = async (newQuery: string) => {
    try {
      setIsLoading(true);
      setIsError(false);
      setQuery(newQuery);
      setPage(1);

      const fetchedPhotos = await getPhotos(newQuery, 1);
      setPhotos(fetchedPhotos);
    } catch (error) {
      setIsError(true);
      setPhotos([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadMore = async () => {
    try {
      setIsLoading(true);
      const nextPage = page + 1;
      const fetchedPhotos = await getPhotos(query, nextPage);
      setPhotos((prev) => [...prev, ...fetchedPhotos]);
      setPage(nextPage);
    } catch (error) {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhotoClick = (photo: Photo) => {
    setSelectedPhoto(photo);
  };

  const handleCloseModal = () => {
    setSelectedPhoto(null);
  };

  return (
    <>
      <Section>
        <Container>
          <Form onSubmit={handleFormSubmit} />

          {isError && (
            <Text
              textAlign="center"
              marginBottom="16"
            >
              Щось пішло не так. Спробуйте ще раз.
            </Text>
          )}

          {!isLoading && !isError && photos.length === 0 && (
            <Text
              textAlign="center"
              marginBottom="16"
            >
              Enter a query to search for photos
            </Text>
          )}

          {photos.length > 0 && (
            <PhotosGallery
              photos={photos}
              onPhotoClick={handlePhotoClick}
              onLoadMore={handleLoadMore}
              isLoading={isLoading}
            />
          )}
        </Container>
      </Section>

      {isLoading && <Loader />}

      {selectedPhoto && (
        <Modal onClose={handleCloseModal}>
          <img
            src={selectedPhoto.src.original}
            alt={selectedPhoto.alt}
          />
        </Modal>
      )}

      <Toaster position="top-center" />
    </>
  );
}
