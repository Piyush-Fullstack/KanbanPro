import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import React from 'react'

const SortableTask = ({ id, title, onDelete }) => {

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    scale: isDragging ? 1.05 : 1,
    boxShadow: isDragging ? "0 20px 40px rgba(0,0,0,0.3)" : undefined,
  }


  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
    >
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing flex items-center justify-between"
      >
        <p className="text-slate-700 font-medium">{title}</p>
        <button 
            onClick={() => onDelete(id)}
            className='bg-red-600 text-white px-2 py-1 rounded-md font-semibold
        hover:bg-red-700'>Delete</button>
      </div>
    </div>
  )
}

export default SortableTask