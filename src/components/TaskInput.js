import React, { useState } from 'react';

function TaskInput({ addTask }) {
  const [text, setText] = useState('');

  return (
    <div>
      <input
        type="text"
        placeholder="Enter task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={() => { addTask(text); setText(''); }}>
        Add
      </button>
    </div>
  );
}

export default TaskInput;
