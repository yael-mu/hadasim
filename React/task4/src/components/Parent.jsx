import React, { useRef, useState } from 'react';
import TextBox from './TextBox';

export default function Parent() {

    const inputRef = useRef(null);
    const [value, setValue] = useState("");

    const handleShowValue = () => {
        setValue(inputRef.current.value);
    };

    return (
        <div>
            <TextBox inputRef={inputRef} />

            <button onClick={handleShowValue}>
                Show Value
            </button>

            <p>{value}</p>
        </div>
    );
}