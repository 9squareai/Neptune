import React, { useState } from 'react';
import { Copy, ThumbsUp, ThumbsDown, RotateCw } from 'lucide-react';

const MessageActions = ({ text, onRegenerate }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const [liked, setLiked] = useState(false);
    const [disliked, setDisliked] = useState(false);

    const handleLike = () => {
        setLiked(!liked);
        if (disliked) setDisliked(false);
    };

    const handleDislike = () => {
        setDisliked(!disliked);
        if (liked) setLiked(false);
    };

    return (
        <div className="message-actions">
            <button
                onClick={handleCopy}
                className="btn-ghost-floating"
                title="Copy"
            >
                {copied ? <span style={{ fontSize: '0.7rem' }}>Copied!</span> : <Copy size={16} />}
            </button>
            <button
                className={`btn-ghost-floating ${liked ? 'text-blue-400' : ''}`}
                onClick={handleLike}
                style={{ color: liked ? 'var(--brand-primary)' : '' }}
            >
                <ThumbsUp size={16} fill={liked ? "currentColor" : "none"} />
            </button>
            <button
                className={`btn-ghost-floating ${disliked ? 'text-blue-400' : ''}`}
                onClick={handleDislike}
                style={{ color: disliked ? 'var(--brand-primary)' : '' }}
            >
                <ThumbsDown size={16} fill={disliked ? "currentColor" : "none"} />
            </button>
            {onRegenerate && (
                <button
                    onClick={onRegenerate}
                    className="btn-ghost-floating"
                >
                    <RotateCw size={16} />
                </button>
            )}
        </div>
    );
};

export default MessageActions;
