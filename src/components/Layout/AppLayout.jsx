import React from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import '../../styles/layout.css';

const AppLayout = ({ children }) => {
    const handleApiKeyChange = (key) => {
        localStorage.setItem('gemini_api_key', key);
        // Dispatch custom event or callback if needed, but for now localStorage is enough
        // Ideally context/prop drill, but sticking to simple refactor
        window.dispatchEvent(new Event('storage'));
    };

    return (
        <div className="app-layout">
            <Sidebar onApiKeyChange={handleApiKeyChange} />
            <div className="main-content">
                <TopBar />
                {children}
            </div>
        </div>
    );
};

export default AppLayout;
