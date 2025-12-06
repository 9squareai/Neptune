import React from 'react';
import { ChevronDown, Share } from 'lucide-react';
const TopBar = ({ onShare }) => {
    const handleModelClick = () => {
        alert("Neptune is currently active.");
    };

    return (
        <div className="top-bar glass-panel-top">
            <div className="model-selector group" onClick={handleModelClick}>
                {/* Branding Icon */}
                <div className="avatar-container" style={{ marginRight: '0.75rem' }}>
                    <div className="absolute inset-0 bg-blue-500 blur-[15px] opacity-40 group-hover:opacity-60 transition-opacity"></div>
                    <img
                        src="/neptune-logo.png"
                        alt="Neptune Logo"
                        className="avatar-img"
                        style={{ position: 'relative', zIndex: 10 }}
                    />
                </div>

                <span className="model-name text-lg tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70 font-semibold">
                    Neptune
                </span>
                <ChevronDown size={14} className="text-white/40 ml-2 group-hover:text-cyan-400 transition-colors" />
            </div>

            <div className="top-actions">
                <button className="icon-btn-premium" onClick={onShare} title="Share chat">
                    <Share size={18} />
                </button>
            </div>
        </div>
    );
};

export default TopBar;
