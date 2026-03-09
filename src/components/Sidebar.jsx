import React from 'react';
import { Plus, Notebook, Trash2 } from 'lucide-react';

const Sidebar = ({ notes, activeNoteId, onNoteSelect, onNewNote, onDeleteNote }) => {
    return (
        <div className="glass-panel h-full flex flex-col pt-6 pb-4 px-4 overflow-hidden relative">
            {/* Header */}
            <div className="flex items-center gap-3 mb-8 px-2 mt-2">
                <div className="p-2 bg-blue-500/20 text-blue-400 rounded-xl shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                    <Notebook size={24} />
                </div>
                <h1 className="text-2xl font-semibold tracking-wider text-glow">Notes</h1>
            </div>

            {/* New Note Button */}
            <button
                onClick={onNewNote}
                className="glass-button w-full flex items-center justify-center gap-2 mb-8 py-3 group"
            >
                <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                <span className="font-medium">New Note</span>
            </button>

            {/* Notes List */}
            <div className="flex-1 overflow-y-auto pr-2 space-y-3 pb-4">
                {notes.map(note => (
                    <div
                        key={note._id}
                        onClick={() => onNoteSelect(note._id)}
                        className={`glass-card p-4 transition-all flex items-center justify-between gap-2 group ${activeNoteId === note._id ? 'glass-active border-blue-400/40 bg-white/10' : ''
                            }`}
                    >
                        <h3 className="font-medium text-white/90 truncate group-hover:text-blue-200 transition-colors flex-1">
                            {note.title || 'Untitled'}
                        </h3>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onDeleteNote(note._id);
                            }}
                            className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/20 text-white/50 hover:text-red-400 rounded-lg transition-all"
                            title="Delete note"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Sidebar;
