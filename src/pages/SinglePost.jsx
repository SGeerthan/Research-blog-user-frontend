import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPosts } from '../services/postsService';

const SinglePost = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      const response = await getPosts(); // fetch all posts or you can implement getPostById
      const single = response.data.find(p => p._id === id);
      setPost(single);
      setError(null);
    } catch (err) {
      setError('Failed to fetch post');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-64">Loading...</div>;
  }

  if (error) {
    return <div className="text-center text-red-600 py-8">{error}</div>;
  }

  if (!post) {
    return <div className="text-center text-gray-600 py-8">Post not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 space-y-6">
        <br />        <br />

      <Link to="/research" className="text-blue-600 hover:underline">← Back to Posts</Link>

      <h1 className="text-3xl font-bold text-gray-800">{post.author} Research</h1>
      <p className="text-gray-500">{new Date(post.createdAt).toLocaleDateString()}</p>

      {/* Full Images */}
      {post.images?.length > 0 && (
        <div className="space-y-4 mt-4">
          {post.images.map((img, idx) => (
            <img
              key={idx}
              src={`http://localhost:5000/${img}`}
              alt={`Post image ${idx + 1}`}
              className="w-full rounded-lg object-cover"
            />
          ))}
        </div>
      )}

      {/* Description */}
      <p className="text-gray-700 mt-6 whitespace-pre-line">{post.description}</p>

      {/* Optional Links */}
      <div className="mt-6 flex flex-col md:flex-row gap-4">
        {post.hyperlink && (
          <a
            href={post.hyperlink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border border-gray-300 rounded text-gray-800 hover:shadow transition-shadow"
          >
            View Research Link
          </a>
        )}
        {post.pdf && (
          <a
            href={`http://localhost:5000/${post.pdf}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border border-gray-300 rounded text-gray-800 hover:shadow transition-shadow"
          >
            View PDF
          </a>
        )}
      </div>
    </div>
  );
};

export default SinglePost;
