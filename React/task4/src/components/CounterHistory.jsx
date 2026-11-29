import React, { useState } from 'react';

export default function CounterHistory() {
    const [counter, setCounter] = useState(0)

    const add = () => {
        setCounter(counter + 1)
    }

    const dec = () => {
        setCounter(counter - 1)
    }
    return <>
        <button onClick={add}>+1</button>
        {counter}
        <button onClick={dec}>-1</button>
    </>
}