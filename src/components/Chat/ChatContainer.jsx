
import React, { useState, useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import MessageActions from './MessageActions';
import InputBar from './InputBar';
import { generateGeminiResponse } from '../../services/gemini';

const ChatContainer = ({ messages, isTyping, onSend }) => {
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = (text, attachment) => {
        onSend(text, attachment);
    };

    return (
        <div className="chat-container">
            {/* Messages Area */}
            <div className="messages-area custom-scrollbar">
                {messages.map((msg) => (
                    <div key={msg.id} className={`message-row ${msg.isUser ? 'user' : 'simba'} animate-message`}>
                        <div className="chat-message-group">
                            {/* AI Avatar (Left) */}
                            {!msg.isUser && (
                                <div className="avatar-container">
                                    <img
                                        src="/neptune-logo.png"
                                        alt="Neptune"
                                        className="avatar-img"
                                    />
                                </div>
                            )}

                            <div className={`message-content-wrapper ${msg.isUser ? 'user' : 'simba'}`}>
                                {/* Name Label */}
                                <span className="message-label">
                                    {msg.isUser ? 'You' : 'Neptune'}
                                </span>

                                <div className="message-bubble">
                                    {/* Render Attachment if present */}
                                    {msg.attachment && (
                                        <div style={{
                                            marginBottom: '0.75rem',
                                            borderRadius: '12px',
                                            overflow: 'hidden',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                                        }}>
                                            <img
                                                src={msg.attachment.url}
                                                alt="Attachment"
                                                style={{
                                                    maxWidth: '300px',
                                                    maxHeight: '300px',
                                                    width: '100%',
                                                    objectFit: 'cover',
                                                    display: 'block'
                                                }}
                                            />
                                        </div>
                                    )}

                                    {msg.text && <div>{msg.text}</div>}

                                    <div className="timestamp">
                                        {new Date(msg.id).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                </div>
                                {!msg.isUser && !isTyping && <MessageActions text={msg.text} />}
                            </div>
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div className="message-row simba">
                        <div className="typing-dots">
                            <div className="dot animate-bounce" style={{ animationDelay: '0s' }} />
                            <div className="dot animate-bounce" style={{ animationDelay: '0.2s' }} />
                            <div className="dot animate-bounce" style={{ animationDelay: '0.4s' }} />
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Fixed Input Area */}
            <InputBar onSend={handleSend} disabled={isTyping} />
        </div>
    );
};

export default ChatContainer;
