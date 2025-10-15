import React, { useState, useEffect } from 'react';
import { getPosts } from '../services/postsService';
import { useNavigate } from 'react-router-dom';

const Posts = () => {
  // Resolve image URL to support both Cloudinary absolute URLs and backend-relative paths
  const resolveImageUrl = (img) => {
    const BASE = 'https://research-blog-backend-4b6h.vercel.app/';
    const path = typeof img === 'string' ? img : (img?.secure_url || img?.url || img?.path || '');
    if (!path) return '';
    return /^https?:\/\//i.test(path) ? path : `${BASE}${path.replace(/^\/+/, '')}`;
  };

  const [posts, setPosts] = useState([]);
  const [displayedPosts, setDisplayedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [batchIndex, setBatchIndex] = useState(1);
  const BATCH_SIZE = 6;

  const navigate = useNavigate();


  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      console.log('Starting to fetch posts...');
      const response = await getPosts();
      console.log('Posts fetched successfully:', response.data);
      setPosts(response.data);
      setDisplayedPosts(response.data.slice(0, BATCH_SIZE));
      setError(null);
    } catch (err) {
      console.error('Detailed error fetching posts:', err);
      console.error('Error response:', err.response);
      console.error('Error status:', err.response?.status);
      console.error('Error data:', err.response?.data);
      setError(`Failed to fetch posts: ${err.message} (Status: ${err.response?.status || 'Unknown'})`);
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    const nextBatch = posts.slice(batchIndex * BATCH_SIZE, (batchIndex + 1) * BATCH_SIZE);
    setDisplayedPosts(prev => [...prev, ...nextBatch]);
    setBatchIndex(prev => prev + 1);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="text-lg text-gray-600">Loading posts...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="text-red-600 mb-4">{error}</div>
        <button
          onClick={fetchPosts}
          className="px-4 py-2 border border-gray-300 text-gray-800 rounded hover:shadow transition-shadow"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-600 text-lg">No posts available</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <br/>        <br/>

        <h2 className="text-3xl font-bold text-gray-800">Research Posts</h2>
        <p className="text-gray-600 mt-2">Latest research findings and updates</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {displayedPosts.map(post => (
          <div
            key={post._id}
            onClick={() => navigate(`/post/${post._id}`)}
            className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200 hover:shadow-md transition-shadow"
          >
            {/* Image Section */}
            {post.images?.length > 0 && (
              <div className="relative">
                <img
                  src={resolveImageUrl(post.images[0])}
                  alt={post.description || 'Post image'}
                  className="w-full h-48 object-cover"
                />
                {post.images.length > 1 && (
                  <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                    +{post.images.length - 1} more
                  </div>
                )}
              </div>
            )}

            {/* Content Section */}
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Research by {post.author}
              </h3>
              <p className="text-gray-600 mb-4 line-clamp-4">
                {post.description || 'No content available'}
              </p>

              <div className="space-y-2 mb-4">
                {post.hyperlink && (
                  <a
                    href={post.hyperlink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-800 text-sm rounded hover:shadow w-full justify-center transition-shadow"
                  >
                    View Research Link
                  </a>
                )}
                {post.pdf && (
                  <a
                    href={`https://research-blog-backend-4b6h.vercel.app/${post.pdf}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-800 text-sm rounded hover:shadow w-full justify-center transition-shadow"
                  >
                    View PDF
                  </a>
                )}
              </div>

              {/* Additional Images */}
              {post.images?.length > 1 && (
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {post.images.slice(1, 4).map((image, idx) => (
                    <img
                      key={idx}
                      src={resolveImageUrl(image)}
                      alt={`Additional image ${idx + 2}`}
                      className="w-full h-20 object-cover rounded"
                    />
                  ))}
                  {post.images.length > 4 && (
                    <div className="w-full h-20 bg-gray-100 rounded flex items-center justify-center">
                      <span className="text-gray-500 text-sm">
                        +{post.images.length - 4}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Meta */}
              <div className="flex items-center justify-between text-sm text-gray-500 pt-3 border-t border-gray-100">
                <div>{post.author}</div>
                <div>{new Date(post.createdAt).toLocaleDateString()}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      {displayedPosts.length < posts.length && (
        <div className="text-center mt-6">
          <button
            onClick={loadMore}
            className="px-6 py-3 border border-gray-300 text-gray-800 rounded hover:shadow transition-shadow"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default Posts;
