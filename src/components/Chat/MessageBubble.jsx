import React from 'react';

const MessageBubble = ({ message, isUser }) => {
    return (
        <div className={`message-row ${isUser ? 'user' : 'simba'}`}>
            <div className={`message-bubble ${isUser ? 'user' : 'simba'}`}>
                {message}
            </div>
        </div>
    );
};

export default MessageBubble;
