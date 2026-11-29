import React from 'react';

export default function TextBox({ inputRef }) {

    return (
        <input
            type="text"
            ref={inputRef}
        />
    );
}