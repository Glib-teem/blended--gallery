import axios from 'axios';
import type { Photo } from '../types/photo';

const API_KEY = '563492ad6f9170000100000108dc2880626e4436b3634ce1cf6b4d74';
axios.defaults.baseURL = 'https://api.pexels.com/v1/';
axios.defaults.headers.common['Authorization'] = API_KEY;
axios.defaults.params = {
  orientation: 'landscape',
};

export const getPhotos = async (
  query: string,
  page: number = 1,
  perPage: number = 12
): Promise<Photo[]> => {
  const response = await axios.get(`search`, {
    params: { query, page, per_page: perPage },
  });
  return response.data.photos;
};
