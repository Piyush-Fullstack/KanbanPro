import React from 'react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import SortableTask from './SortableTask';

const TaskList = ({ columnId, tasks, onDelete }) => {
  return (
    <SortableContext
      id={columnId}
      items={tasks.map((t) => t.id)}
      strategy={verticalListSortingStrategy}
    >
      <div className="space-y-4 grow min-h-50 px-1 scroll-smooth">
        {tasks.map((task) => (
          <div key={task.id} className="transform-gpu transition-all duration-300 hover:scale-[1.03] active:scale-95">
            <SortableTask
              id={task.id}
              title={task.title}
              onDelete={onDelete}
            />
          </div>
        ))}

        {tasks.length === 0 && (
          <div className="group/empty h-32 border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center gap-2 transition-all hover:border-cyan-500/30 hover:bg-cyan-500/5">
            <div className="h-8 w-8 rounded-full border border-white/10 flex items-center justify-center group-hover/empty:border-cyan-500/50 group-hover/empty:rotate-12 transition-all">
              <span className="text-white/20 group-hover/empty:text-cyan-400">↓</span>
            </div>
            <p className="text-[10px] text-white/20 uppercase tracking-widest group-hover/empty:text-cyan-400/70">
              Empty Slate
            </p>
          </div>
        )}
      </div>
    </SortableContext>
  );
};

export default TaskList;