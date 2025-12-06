import React from 'react';
import '../styles/glass.css';

const GlassCard = ({ children, className = '', style = {} }) => {
    return (
        <div
            className={`glass-panel ${className}`}
            style={{ borderRadius: '1.5rem', padding: '1.5rem', ...style }}
        >
            {children}
        </div>
    );
};

export default GlassCard;
