import React, { useRef, useState } from 'react';

export default function ClearWithState() {

    const [inputValueState, setInputValueState] = useState("");
    const inputValueRef = useRef(null);

    const handleClearState = () => {
        setInputValueState("");
    };

    const handleClearRef = () => {
        inputValueRef.current.value=null;
    };

    return (
        <div>
            <input
                type="text"
                value={inputValueState}
                onChange={(e) => setInputValueState(e.target.value)}
            />

            <button onClick={handleClearState}>
                Clear Input with state
            </button>

            <input
                type="text"
                ref={inputValueRef}
            />
            <button onClick={handleClearRef}>
                Clear Input with ref
            </button>
        </div>
    );
}