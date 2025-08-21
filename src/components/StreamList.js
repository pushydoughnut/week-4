import React from 'react';
import StreamItem from './StreamItem';

function StreamList({ streams, onToggle, onDelete, onEdit }) {
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {streams.map((item) => (
        <StreamItem
          key={item.id}
          item={item}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

export default StreamList;
