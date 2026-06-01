import axios from 'axios';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch posts from JSONPlaceholder
 * @param {number} page - Page number for pagination
 * @param {number} limit - Number of posts per page
 * @returns {Promise<Array>} - Array of posts
 */
export const getPosts = async (page = 1, limit = 10) => {
  try {
    const response = await apiClient.get('/posts', {
      params: {
        _page: page,
        _limit: limit,
        _expand: 'user', // Expands user details for each post
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching posts:', error);
    throw error;
  }
};

/**
 * Fetch comments from JSONPlaceholder. If postId is provided, fetches comments for that post.
 * @param {number} [postId] - Optional post ID to filter comments
 * @returns {Promise<Array>} - Array of comments
 */
export const getComments = async (postId = null) => {
  try {
    const url = postId ? `/posts/${postId}/comments` : '/comments';
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error(`Error fetching comments${postId ? ` for post ${postId}` : ''}:`, error);
    throw error;
  }
};

const mapPhoto = (photo) => {
  if (!photo) return photo;
  return {
    ...photo,
    url: `https://picsum.photos/seed/${photo.id}/600/600`,
    thumbnailUrl: `https://picsum.photos/seed/${photo.id}/150/150`,
  };
};

/**
 * Fetch albums from JSONPlaceholder. If albumId is provided, fetches that specific album.
 * @param {number} [albumId] - Optional album ID to fetch
 * @returns {Promise<Array|Object>} - Array of albums or a single album
 */
export const getAlbums = async (albumId = null) => {
  try {
    const url = albumId ? `/albums/${albumId}` : '/albums';
    const response = await apiClient.get(url, {
      params: {
        _expand: 'user', // Expands creator details for the album(s)
      },
    });

    const data = response.data;

    if (Array.isArray(data)) {
      // Fetch all photos to associate with albums
      const photosResponse = await apiClient.get('/photos');
      const allPhotos = photosResponse.data.map(mapPhoto);

      // Group photos by albumId
      const photosByAlbum = {};
      for (const photo of allPhotos) {
        if (!photosByAlbum[photo.albumId]) {
          photosByAlbum[photo.albumId] = [];
        }
        photosByAlbum[photo.albumId].push(photo);
      }

      // Associate photos with their albums
      return data.map(album => ({
        ...album,
        photos: photosByAlbum[album.id] || [],
      }));
    } else if (data) {
      // Fetch photos for the single album
      const photos = await getPhotos(data.id);
      return {
        ...data,
        photos,
      };
    }
    return data;
  } catch (error) {
    console.error(`Error fetching albums${albumId ? ` for ID ${albumId}` : ''}:`, error);
    throw error;
  }
};

/**
 * Fetch photos from JSONPlaceholder. If albumId is provided, fetches photos in that album.
 * @param {number} [albumId] - Optional album ID to filter photos
 * @param {number} [limit] - Optional limit of photos to fetch
 * @returns {Promise<Array>} - Array of photos
 */
export const getPhotos = async (albumId = null, limit = null) => {
  try {
    const url = albumId ? `/albums/${albumId}/photos` : '/photos';
    const response = await apiClient.get(url, {
      params: limit ? { _limit: limit } : {},
    });
    return response.data.map(mapPhoto);
  } catch (error) {
    console.error(`Error fetching photos${albumId ? ` for album ${albumId}` : ''}:`, error);
    throw error;
  }
};

// Unified api export object to maintain full compatibility with existing components
export const api = {
  getPosts,
  getComments,
  getAlbums,
  getPhotos,
  
  // Backward compatibility mappings
  getPostComments: getComments,
  getAlbum: getAlbums,
  getAlbumPhotos: getPhotos,
};

