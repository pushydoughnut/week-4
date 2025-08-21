import React, { useState } from 'react';

function AddStream({ onAdd }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onAdd(input);
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
      <input
        type="text"
        placeholder="Enter a stream or show"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ padding: '0.5rem', width: '60%' }}
      />
      <button type="submit" style={{ marginLeft: '0.5rem' }}>Add</button>
    </form>
  );
}

export default AddStream;
