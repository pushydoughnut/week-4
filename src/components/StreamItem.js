import React, { useState } from 'react';
import { FaTrash, FaEdit, FaCheck } from 'react-icons/fa';

function StreamItem({ item, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(item.title);

  const handleEdit = () => {
    onEdit(item.id, newTitle);
    setEditing(false);
  };

  return (
    <li style={{
      background: item.completed ? '#d4edda' : '#f8f9fa',
      padding: '0.75rem',
      marginBottom: '0.5rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      {editing ? (
        <>
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            style={{ flex: 1 }}
          />
          <button onClick={handleEdit} style={{ marginLeft: '0.5rem' }}>
            <FaCheck />
          </button>
        </>
      ) : (
        <>
          <span
            style={{ textDecoration: item.completed ? 'line-through' : 'none', flex: 1 }}
            onClick={() => onToggle(item.id)}
          >
            {item.title}
          </span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button onClick={() => setEditing(true)}><FaEdit /></button>
            <button onClick={() => onDelete(item.id)}><FaTrash /></button>
          </div>
        </>
      )}
    </li>
  );
}

export default StreamItem;
