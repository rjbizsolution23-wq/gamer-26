import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';

function Learning() {
  const [resources, setResources] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    axios.get('http://localhost:5000/api/learning')
      .then((response) => setResources(response.data))
      .catch((error) => console.error(error));
  }, []);

  const addResource = () => {
    axios.post('http://localhost:5000/api/learning', { title, content }, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => setResources([...resources, response.data]))
      .catch((error) => console.error(error));
    setTitle('');
    setContent('');
  };

  return (
    <div>
      <h1>Learning Resources</h1>
      <ul>
        {resources.map((resource) => (
          <li key={resource._id}>{resource.title}: {resource.content}</li>
        ))}
      </ul>
      {token && (
        <>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
          <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content" />
          <button onClick={addResource}>Add Resource</button>
        </>
      )}
      <button onClick={() => console.log('Generating AI content...')}>Generate AI Content</button>
    </div>
  );
}

export default Learning;
