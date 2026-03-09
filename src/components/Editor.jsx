import React, { useState, useEffect } from 'react';

const Editor = ({ note, onUpdateNote }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [wordCount, setWordCount] = useState(0);

    useEffect(() => {
        if (note) {
            setTitle(note.title || '');
            setContent(note.content || '');
        } else {
            setTitle('');
            setContent('');
        }
    }, [note]);

    useEffect(() => {
        const words = content.trim().split(/\s+/).filter(w => w.length > 0).length;
        setWordCount(words);
    }, [content]);

    const handleTitleChange = (e) => {
        setTitle(e.target.value);
        onUpdateNote({ ...note, title: e.target.value });

        if (!note?._id) return;
            onUpdateNote({
        ...note,
        title: newTitle,
        content
    });
    };

    const handleContentChange = (e) => {

        setContent(e.target.value);
        onUpdateNote({ ...note, content: e.target.value });

        if (!note?._id) return;
            onUpdateNote({
        ...note,
        title,
        content: newContent
    });
    };

    if (!note) {
        return (
            <div className="glass-panel h-full flex items-center justify-center p-8 text-center min-h-[500px]">
                <div className="flex flex-col items-center gap-4 opacity-50">
                    <div className="w-16 h-16 rounded-full border-2 border-dashed border-white/50 flex items-center justify-center text-2xl">
                        +
                    </div>
                    <p className="text-xl font-light">Select a note to start editing</p>
                </div>
            </div>
        );
    }

    return (
        <div className="glass-panel h-full flex flex-col p-8 md:p-10 relative overflow-hidden min-h-[500px]">
            {/* Title */}
            <input
                type="text"
                value={title}
                onChange={handleTitleChange}
                placeholder="Title"
                className="w-full bg-transparent border-none outline-none text-4xl md:text-5xl font-light text-white/90 mb-6 placeholder-white/20 transition-all focus:placeholder-white/10"
            />

            {/* Elegant Divider */}
            <div className="w-full h-[1px] bg-gradient-to-r from-white/30 via-white/10 to-transparent mb-8"></div>

            {/* Editor Content Area */}
            <textarea
                value={content}
                onChange={handleContentChange}
                placeholder="Start typing your contents here ..."
                className="flex-1 w-full bg-transparent border-none outline-none text-lg text-white/80 resize-none font-light leading-relaxed placeholder-white/20"
            />

            {/* Bottom Indicators */}
            <div className="absolute bottom-6 right-8 flex items-center gap-4 text-xs tracking-wider text-white/40 font-mono">
                <span>{wordCount} words</span>
                <div className="w-px h-3 bg-white/20"></div>
                <span>Saved {note.updatedAt || 'just now'}</span>
            </div>
        </div>
    );
};

export default Editor;
