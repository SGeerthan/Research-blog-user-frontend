import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPosts } from '../services/postsService';
import { X } from "lucide-react"; 

const SinglePost = () => {
  // Resolve image URL to support both Cloudinary absolute URLs and backend-relative paths
  const resolveImageUrl = (img) => {
    const BASE = 'https://research-blog-backend-4b6h.vercel.app/';
    const path = typeof img === 'string' ? img : (img?.secure_url || img?.url || img?.path || '');
    if (!path) return '';
    return /^https?:\/\//i.test(path) ? path : `${BASE}${path.replace(/^\/+/, '')}`;
  };
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null); // for modal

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
     <div className="max-w-4xl mx-auto py-10 px-4 space-y-6 relative">
     <br/><br/>
      <Link to="/research" className="text-blue-600 hover:underline">
        ← Back to Posts
      </Link>

      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-gray-800">{post.author} Research</h1>
        <p className="text-gray-500 text-sm">
          {new Date(post.createdAt).toLocaleDateString()}
        </p>
      </div>

      {/* Blog Content */}
      <div className="prose max-w-none text-gray-700 leading-relaxed">
        <p className="whitespace-pre-line">{post.description}</p>
      </div>

      {/* Image Grid */}
      {post.images?.length > 0 && (
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {post.images.map((img, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer"
              onClick={() => setSelectedImage(resolveImageUrl(img))}
            >
              <img
                src={resolveImageUrl(img)}
                alt={`Post image ${idx + 1}`}
                className="w-full h-40 object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      )}

      {/* Optional Links */}
      <div className="mt-8 flex flex-col md:flex-row gap-4">
        {post.hyperlink && (
          <a
            href={post.hyperlink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border border-gray-300 rounded text-gray-800 hover:shadow transition-shadow"
          >
            🔗 View Research Link
          </a>
        )}
        {post.pdf && (
          <a
            href={`https://research-blog-backend-4b6h.vercel.app/${post.pdf}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border border-gray-300 rounded text-gray-800 hover:shadow transition-shadow"
          >
            📄 View PDF
          </a>
        )}
      </div>

      {/* ✅ Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-3xl w-[90%] mx-auto"
            onClick={(e) => e.stopPropagation()} // prevent closing on inner click
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-8 right-0 text-gray-200 hover:text-white transition"
            >
              <X size={28} />
            </button>

            {/* Image */}
            <img
              src={selectedImage}
              alt="Full preview"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default SinglePost;
