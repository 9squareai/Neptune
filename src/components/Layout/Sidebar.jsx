
import React, { useState, useEffect, useRef } from 'react';
import { Plus, MoreHorizontal, Pencil, Trash2, Pin, PinOff } from 'lucide-react';
import '../../styles/layout.css';

const Sidebar = ({ chats, activeChatId, onSelectChat, onNewChat, onRenameChat, onDeleteChat, onPinChat }) => {
    const [menuOpenId, setMenuOpenId] = useState(null);
    const [renamingId, setRenamingId] = useState(null);
    const [renameValue, setRenameValue] = useState('');
    const menuRef = useRef(null);

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setMenuOpenId(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleMenuClick = (e, id) => {
        e.stopPropagation();
        setMenuOpenId(menuOpenId === id ? null : id);
    };

    const startRenaming = (e, chat) => {
        e.stopPropagation();
        setRenamingId(chat.id);
        setRenameValue(chat.title);
        setMenuOpenId(null);
    };

    const submitRename = (id) => {
        if (renameValue.trim()) {
            onRenameChat(id, renameValue);
        }
        setRenamingId(null);
    };

    const handleKeyDown = (e, id) => {
        if (e.key === 'Enter') submitRename(id);
        if (e.key === 'Escape') setRenamingId(null);
    };

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <button className="new-chat-btn" onClick={onNewChat}>
                    <span className="text-sm font-medium">New Chat</span>
                    <Plus size={18} className="text-white/70" />
                </button>
            </div>

            <div className="sidebar-nav custom-scrollbar">
                <div className="nav-group">
                    <h3 className="nav-title">History</h3>
                    {chats.map(chat => (
                        <div key={chat.id} className="chat-item-wrapper">
                            <button
                                className={`nav-item ${activeChatId === chat.id ? 'active' : ''}`}
                                onClick={() => onSelectChat(chat.id)}
                            >
                                <div className="flex items-center justify-between w-full overflow-hidden">
                                    {renamingId === chat.id ? (
                                        <input
                                            autoFocus
                                            className="bg-transparent border-b border-white text-white w-full outline-none text-sm"
                                            value={renameValue}
                                            onChange={(e) => setRenameValue(e.target.value)}
                                            onBlur={() => submitRename(chat.id)}
                                            onKeyDown={(e) => handleKeyDown(e, chat.id)}
                                            onClick={(e) => e.stopPropagation()}
                                        />
                                    ) : (
                                        <>
                                            <span className="truncate pr-6">{chat.title}</span>
                                            {chat.isPinned && <Pin size={12} className="flex-shrink-0 text-white-40 ml-1" />}
                                        </>
                                    )}
                                </div>
                            </button>

                            {/* Menu Trigger */}
                            {renamingId !== chat.id && (
                                <button
                                    className={`menu-trigger ${menuOpenId === chat.id ? 'visible' : ''}`}
                                    onClick={(e) => handleMenuClick(e, chat.id)}
                                >
                                    <MoreHorizontal size={18} />
                                </button>
                            )}

                            {/* Dropdown Menu */}
                            {menuOpenId === chat.id && (
                                <div ref={menuRef} className="floating-menu">
                                    <button
                                        className="menu-item"
                                        onClick={(e) => { e.stopPropagation(); onPinChat(chat.id); setMenuOpenId(null); }}
                                    >
                                        {chat.isPinned ? <PinOff size={14} /> : <Pin size={14} />}
                                        {chat.isPinned ? 'Unpin' : 'Pin'}
                                    </button>
                                    <button
                                        className="menu-item"
                                        onClick={(e) => startRenaming(e, chat)}
                                    >
                                        <Pencil size={14} />
                                        Rename
                                    </button>
                                    <button
                                        className="menu-item delete"
                                        onClick={(e) => { e.stopPropagation(); onDeleteChat(chat.id); setMenuOpenId(null); }}
                                    >
                                        <Trash2 size={14} />
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                    {chats.length === 0 && (
                        <div className="px-3 text-xs text-white-40 italic">No history yet</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Sidebar;

