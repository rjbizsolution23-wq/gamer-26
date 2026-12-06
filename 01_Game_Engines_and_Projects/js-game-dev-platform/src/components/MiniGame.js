import React, { useEffect, useState } from 'react';
import CodeMirror from 'codemirror';
import 'codemirror/lib/codemirror.css';
import 'codemirror/mode/javascript/javascript';
import { useSelector } from 'react-redux';
import axios from 'axios';

function MiniGame() {
  const [editor, setEditor] = useState(null);
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    const codeEditor = CodeMirror(document.getElementById('editor'), {
      lineNumbers: true,
      mode: 'javascript',
      value: '// Write your game code here',
    });
    setEditor(codeEditor);
  }, []);

  const runCode = () => {
    const code = editor.getValue();
    console.log('Running code:', code);
    // Placeholder: Could send code to backend for execution
  };

  const saveCode = () => {
    const code = editor.getValue();
    axios.post('http://localhost:5000/api/minigame', { title: 'My Game', content: code }, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => console.log('Game saved:', response.data))
      .catch((error) => console.error(error));
  };

  return (
    <div>
      <h1>Mini-Game Development Environment</h1>
      <div id="editor" style={{ height: '500px', border: '1px solid #ccc' }}></div>
      <button onClick={runCode}>Run Code</button>
      {token && <button onClick={saveCode}>Save Code</button>}
    </div>
  );
}

export default MiniGame;
