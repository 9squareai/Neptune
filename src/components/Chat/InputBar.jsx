import React, { useState } from 'react';
import { Rocket, Paperclip, Headphones } from 'lucide-react';
import '../../styles/glass.css';

const InputBar = ({ onSend, disabled }) => {
    const [input, setInput] = useState('');
    const [attachment, setAttachment] = useState(null); // { name, type, url, base64 }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim() || attachment) {
            onSend(input, attachment);
            setInput('');
            setAttachment(null);
        }
    };

    const fileInputRef = React.useRef(null);

    const handleAttachmentClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const base64String = e.target.result.split(',')[1];
                setAttachment({
                    name: file.name,
                    mimeType: file.type,
                    url: URL.createObjectURL(file), // For preview
                    base64: base64String
                });
            };
            reader.readAsDataURL(file);
        }
        // Reset input so same file can be selected again if needed
        e.target.value = null;
    };

    const removeAttachment = () => {
        setAttachment(null);
    };

    return (
        <div className="input-area-wrapper">
            {/* Attachment Preview */}
            {attachment && (
                <div style={{ marginBottom: '0.5rem', padding: '0 0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ position: 'relative', display: 'inline-block' }}>
                        <img
                            src={attachment.url}
                            alt="Preview"
                            style={{
                                height: '64px',
                                width: '64px',
                                objectFit: 'cover',
                                borderRadius: '8px',
                                border: '1px solid rgba(255,255,255,0.2)',
                                boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                            }}
                        />
                        <button
                            onClick={removeAttachment}
                            style={{
                                position: 'absolute',
                                top: '-6px',
                                right: '-6px',
                                background: '#ef4444',
                                color: 'white',
                                borderRadius: '50%',
                                padding: '2px',
                                border: 'none',
                                cursor: 'pointer',
                                boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                            title="Remove"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {attachment.name}
                    </span>
                </div>
            )}

            <form onSubmit={handleSubmit} className="input-form group">
                {/* Paperclip Button */}
                <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                    accept="image/*" // Restrict to images for now
                />
                <button
                    type="button"
                    className="btn-ghost-floating"
                    onClick={handleAttachmentClick}
                    title="Attach file"
                >
                    <Paperclip size={20} className={attachment ? "text-cyan-400" : ""} />
                </button>

                {/* Text Area */}
                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSubmit(e);
                        }
                    }}
                    placeholder="Message Neptune..."
                    className="chat-input custom-scrollbar"
                    disabled={disabled}
                    rows={1}
                />

                {/* Rocket/Send Button */}
                <button
                    type="submit"
                    className="btn-ghost-floating"
                    disabled={(!input.trim() && !attachment) || disabled}
                    style={{ color: (input.trim() || attachment) ? 'var(--brand-glow)' : '' }}
                >
                    <Rocket size={20} fill={(input.trim() || attachment) ? "currentColor" : "none"} />
                </button>
            </form>
            <div className="flex justify-center gap-6 mt-3">
                <p className="disclaimer">Neptune can make mistakes. Verify info.</p>
            </div>
        </div>
    );
};

export default InputBar;
