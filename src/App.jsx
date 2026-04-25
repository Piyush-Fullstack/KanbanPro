import React, { useState, useEffect } from 'react';
import { DndContext, closestCorners, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import Column from './components/Column';
import './App.css';

const App = () => {
  const [data, setData] = useState(() => {
    const savedData = localStorage.getItem('kanban-board');
    return savedData
      ? JSON.parse(savedData)
      : {
          todo: [{ id: '1', title: 'Learn DnD Kit' }],
          inProgress: [],
          done: [],
        };
  });

  useEffect(() => {
    localStorage.setItem('kanban-board', JSON.stringify(data));
  }, [data]);

  // ✅ Delete logic same
  const deleteTask = (id) => {
    setData((prev) => {
      const newData = { ...prev };

      Object.keys(newData).forEach((col) => {
        newData[col] = newData[col].filter((item) => item.id !== id);
      });

      return newData;
    });
  };

  // ✅ Sensors
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  // ✅ Find column
  const findColumn = (id) => {
    if (id in data) return id;
    return Object.keys(data).find((key) =>
      data[key].some((item) => item.id === id)
    );
  };

  // ✅ Drag Over (cross column move)
  const handleDragOver = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    const sourceCol = findColumn(activeId);
    const destCol = overId in data ? overId : findColumn(overId);

    if (!sourceCol || !destCol || sourceCol === destCol) return;

    setData((prev) => {
      const sourceItems = [...prev[sourceCol]];
      const destItems = [...prev[destCol]];

      const activeIndex = sourceItems.findIndex((item) => item.id === activeId);

      const overIndex = destItems.findIndex((item) => item.id === overId);
      const newIndex = overIndex >= 0 ? overIndex : destItems.length;

      const [removedItem] = sourceItems.splice(activeIndex, 1);
      destItems.splice(newIndex, 0, removedItem);

      return {
        ...prev,
        [sourceCol]: sourceItems,
        [destCol]: destItems,
      };
    });
  };

  // ✅ Drag End (same column sorting)
  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    const sourceCol = findColumn(activeId);
    const destCol = overId in data ? overId : findColumn(overId);

    if (sourceCol && destCol && sourceCol === destCol) {
      const oldIndex = data[sourceCol].findIndex((i) => i.id === activeId);
      const newIndex = data[sourceCol].findIndex((i) => i.id === overId);

      if (oldIndex !== newIndex) {
        setData((prev) => ({
          ...prev,
          [sourceCol]: arrayMove(prev[sourceCol], oldIndex, newIndex),
        }));
      }
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      {/* Background */}
      <div className="min-h-screen bg-[#0f172a] bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black p-10 font-sans selection:bg-cyan-500/30">

        {/* Header */}
        <div className="text-center mb-16 relative">
          <div className="absolute inset-0 blur-3xl bg-cyan-500/10 rounded-full h-32 w-1/2 mx-auto"></div>

          <h1 className="relative text-5xl font-black bg-clip-text text-transparent bg-linear-to-r from-white via-slate-400 to-slate-500 tracking-tighter drop-shadow-2xl">
            Kanban <span className="text-cyan-400">Pro</span>
          </h1>

          <p className="text-slate-500 mt-2 text-sm uppercase tracking-[0.3em]">
            Streamline your workflow
          </p>
        </div>

        {/* Columns */}
        <div className="flex gap-8 justify-center items-start overflow-x-auto pb-10 px-4 custom-scrollbar">
          {Object.entries(data).map(([columnId, tasks]) => (
            <Column
              key={columnId}
              columnId={columnId}
              tasks={tasks}
              setData={setData}
              onDelete={deleteTask}
            />
          ))}
        </div>
      </div>
    </DndContext>
  );
};

export default App;