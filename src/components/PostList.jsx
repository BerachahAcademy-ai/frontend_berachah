
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
// import { getPosts } from '../features/posts/postSlice';
import { Link } from 'react-router-dom';
import { getPosts } from '../store/slice/postSlice';

const PostList = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(getPosts());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {items.slice(0, 5).map((post) => (
        <li key={post.id}>
          <Link to={`/post/${post.id}`}>{post.title}</Link>
        </li>
      ))}
    </ul>
  );
};

export default PostList;
