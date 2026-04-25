import React, { useState } from 'react';

const ColumnInput = ({ onAdd, colName }) => {
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (!text.trim()) return;
    onAdd(text);
    setText('');
  };

  return (
    <div className="mb-4 space-y-2">
      <input
        className="w-full px-3 py-2 bg-white/20 border border-white/20 text-white placeholder-white/50 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none text-sm"
        type="text"
        placeholder={`Add to ${colName}...`}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
      />
      <button 
        onClick={handleAdd} 
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-lg text-sm transition-all"
      >
        + Add Card
      </button>
    </div>
  );
};

export default ColumnInput;