import React, { useState, useEffect } from 'react';
import AppLayout from './components/Layout/AppLayout';
import ChatContainer from './components/Chat/ChatContainer';
import Sidebar from './components/Layout/Sidebar';
import TopBar from './components/Layout/TopBar';
import { generateGeminiResponse } from './services/gemini';

function App() {
    const [chats, setChats] = useState([
        {
            id: 1,
            title: "New Chat",
            messages: [{ id: 1, text: "Greetings. I am Neptune. How may I assist you today?", isUser: false }]
        }
    ]);
    const [activeChatId, setActiveChatId] = useState(1);
    const [isTyping, setIsTyping] = useState(false);
    // Removed client-side API key state as it is handled backend-side.

    // User Profile removed as per request.

    const activeChat = chats.find(c => c.id === activeChatId) || chats[0];
    const messages = activeChat ? activeChat.messages : [];

    const handleNewChat = () => {
        const greeting = "Greetings. I am Neptune. How may I assist you today?";

        const newChat = {
            id: Date.now(),
            title: "New Chat",
            messages: [{ id: Date.now(), text: greeting, isUser: false }]
        };
        setChats(prev => [...prev, newChat]);
        setActiveChatId(newChat.id);
    };

    const handleSelectChat = (id) => {
        setActiveChatId(id);
    };

    const handleSend = async (text, attachment) => {
        // 1. Add User Message
        const userMsg = {
            id: Date.now(),
            text,
            isUser: true,
            attachment // Store attachment
        };

        setChats(prevChats => prevChats.map(chat => {
            if (chat.id === activeChatId) {
                // Update title if it's the first user message
                const newTitle = chat.messages.length === 1 && text ? text.slice(0, 30) + (text.length > 30 ? '...' : '') : chat.title;
                return { ...chat, title: newTitle, messages: [...chat.messages, userMsg] };
            }
            return chat;
        }));

        setIsTyping(true);

        // 2. Mock or Real API Response
        try {
            const currentMessages = [...messages, userMsg];
            // We use the 'messages' from render scope, but adding the new userMsg
            // Pass attachment to service
            const reply = await generateGeminiResponse(null, currentMessages, text, attachment);

            const simbaMsg = {

                id: Date.now() + 1,
                text: reply,
                isUser: false
            };

            setChats(prevChats => prevChats.map(chat => {
                if (chat.id === activeChatId) {
                    return { ...chat, messages: [...chat.messages, simbaMsg] };
                }
                return chat;
            }));

        } catch (error) {
            const errorMsg = {
                id: Date.now() + 1,
                text: "Connection error. Please check your network.",
                isUser: false
            };
            setChats(prevChats => prevChats.map(chat => {
                if (chat.id === activeChatId) {
                    return { ...chat, messages: [...chat.messages, errorMsg] };
                }
                return chat;
            }));
        } finally {
            setIsTyping(false);
        }
    };

    const handleRenameChat = (id, newTitle) => {
        setChats(prev => prev.map(chat =>
            chat.id === id ? { ...chat, title: newTitle } : chat
        ));
    };

    const handleDeleteChat = (id) => {
        setChats(prev => {
            const newChats = prev.filter(chat => chat.id !== id);
            if (activeChatId === id && newChats.length > 0) {
                setActiveChatId(newChats[0].id);
            } else if (newChats.length === 0) {
                handleNewChat(); // Ensure one chat always exists or handle empty state
            }
            return newChats;
        });
    };

    const handlePinChat = (id) => {
        setChats(prev => prev.map(chat =>
            chat.id === id ? { ...chat, isPinned: !chat.isPinned } : chat
        ));
    };

    // Sort chats: Pinned first, then by ID (newest first)
    const sortedChats = [...chats].sort((a, b) => {
        if (a.isPinned === b.isPinned) return b.id - a.id;
        return a.isPinned ? -1 : 1;
    });

    const handleShare = () => {
        // Mock share - copy URL
        navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard!");
    };

    return (
        <div className="app-layout">
            <Sidebar
                chats={sortedChats}
                activeChatId={activeChatId}
                onSelectChat={handleSelectChat}
                onNewChat={handleNewChat}
                onRenameChat={handleRenameChat}
                onDeleteChat={handleDeleteChat}
                onPinChat={handlePinChat}
            />
            <div className="main-content">
                <TopBar
                    onShare={handleShare}
                />
                <ChatContainer
                    messages={messages}
                    isTyping={isTyping}
                    onSend={handleSend}
                />
            </div>
        </div>
    );
}

export default App;
