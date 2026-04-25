import React from 'react';
import ColumnInput from './ColumnInput';
import TaskList from './TaskList';

const Column = ({ columnId, tasks, setData, onDelete }) => {
  return (
    <div className="group relative backdrop-blur-xl bg-white/3 border border-white/10 rounded-4xl p-6 w-88 min-h-150 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col transition-all duration-500 hover:bg-white/5 hover:border-white/20">
      
      {/* Glow */}
      <div className="absolute -top-px left-10 right-10 h-px bg-linear-to-r from-transparent via-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* Header */}
      <div className="flex justify-between items-center mb-6 px-2">
        <h2 className="font-bold text-xs uppercase text-white tracking-[0.2em] opacity-60 group-hover:opacity-100 transition-opacity">
          {columnId}
        </h2>

        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-pulse"></span>
          <span className="text-[10px] font-mono text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded-md border border-cyan-400/20">
            {tasks.length.toString().padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Input */}
      <div className="mb-6">
        <ColumnInput
          colName={columnId}
          onAdd={(title) =>
            setData((prev) => ({
              ...prev,
              [columnId]: [{ id: Date.now().toString(), title }, ...prev[columnId]],
            }))
          }
        />
      </div>

      {/* Tasks */}
      <TaskList
        columnId={columnId}
        tasks={tasks}
        onDelete={onDelete}
      />
    </div>
  );
};

export default Column;