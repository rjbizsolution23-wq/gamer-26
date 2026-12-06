import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';

function Community() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    axios.get('http://localhost:5000/api/community')
      .then((response) => setPosts(response.data))
      .catch((error) => console.error(error));
  }, []);

  const addPost = () => {
    axios.post('http://localhost:5000/api/community', { title, content }, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => setPosts([...posts, response.data]))
      .catch((error) => console.error(error));
    setTitle('');
    setContent('');
  };

  return (
    <div>
      <h1>Community Forums</h1>
      <ul>
        {posts.map((post) => (
          <li key={post._id}>{post.title}: {post.content}</li>
        ))}
      </ul>
      {token && (
        <>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Post Title" />
          <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Post Content" />
          <button onClick={addPost}>Add Post</button>
        </>
      )}
      <p>AI-driven moderation active (placeholder).</p>
    </div>
  );
}

export default Community;
