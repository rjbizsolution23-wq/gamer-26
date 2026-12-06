import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';

function Tools() {
  const [toolType, setToolType] = useState('Sprite Editor');
  const token = useSelector((state) => state.auth.token);

  const toolTypes = ['Sprite Editor', 'Tilemap Editor', 'Level Editor', 'Animation Editor'];

  const createTool = () => {
    axios.post('http://localhost:5000/api/tools', { title: toolType, content: 'Tool config' }, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => console.log('Tool created:', response.data))
      .catch((error) => console.error(error));
  };

  return (
    <div>
      <h1>Custom Tool Builder</h1>
      <select value={toolType} onChange={(e) => setToolType(e.target.value)}>
        {toolTypes.map((type) => (
          <option key={type} value={type}>{type}</option>
        ))}
      </select>
      {token && <button onClick={createTool}>Create Tool</button>}
      <button onClick={() => console.log('Generating AI tool...')}>Generate AI Tool</button>
    </div>
  );
}

export default Tools;
