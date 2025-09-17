import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { fetchPostsDetailStart } from "../redux/posts/postSlice";

const BlogDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { details, loading } = useSelector((state) => state.posts);

  useEffect(() => {
    if (id) {
      dispatch(fetchPostsDetailStart(id));
    }
  }, [dispatch, id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500 text-lg">Loading...</p>
      </div>
    );
  }

  if (!details) return null;

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Blog Image */}
      <div className="w-full h-64 md:h-96 mb-6">
        <img
          src="https://source.unsplash.com/1200x600/?blog,writing" // custom static image
          alt="Blog cover"
          className="w-full h-full object-cover rounded-2xl shadow-lg"
        />
      </div>

      {/* Blog Content */}
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
        {details.title}
      </h1>
      <p className="text-gray-600 leading-relaxed text-lg">
        {details.body}
      </p>
    </div>
  );
};

export default BlogDetailsPage;
