import React, { useState } from 'react'


export default function MiniPoll() {

    const [option, setOption] = useState([
        "React", "Vue", "Svelte"
    ])
    const [votes, setVotes] = useState({
        React: 0,
        Vue: 0,
        Svelte: 0
    });
    const [error, setError] = useState("");
    const [showResults, setShowResults] = useState(true)
    const [newOption, setNewOption] = useState("")
    const addOption = () => {
        const trimmedOption = newOption.trim();
        if (!trimmedOption) {
            setError("Please enter an option name!");
            return;
        }
        setError("");
        if (option.includes(trimmedOption)) {
            return;
        }
        setOption(prev => [...prev, trimmedOption]);
        setVotes(prevVotes => ({
            ...prevVotes,
            [trimmedOption]: 0
        }));
        setNewOption("");
    };

    const maxVotes = Math.max(...Object.values(votes));
    const leaders = Object.keys(votes).filter(
        key => votes[key] === maxVotes
    );
    return <>
        <div className="poll-container">
            <h1 className="poll-title">Mini Poll</h1>
            {showResults && (
                <div className="leader">
                    {maxVotes === 0
                        ? <p></p>
                        : leaders.length > 1
                            ? <p>It's a tie!</p>
                            : <p>Leader: {leaders[0]} ({maxVotes} votes)</p>
                    }
                </div>
            )}
            <div className="options-list">
                {option.length === 0
                    ? <p>No options available yet.</p>
                    :option.map(o => (
                        <div key={o}>
                            <p>{o}</p>
                            <button onClick={() => setVotes(prevVotes => ({
                                ...prevVotes,
                                [o]: prevVotes[o] + 1
                            }))}>+</button>
                            {showResults && votes[o]}
                        </div>
                    ))}
            </div>
            <button onClick={() => setShowResults(prev => !prev)}>Toggle Results</button>
            <div className="add-option">
                <input type="text" placeholder='add new option' value={newOption} onChange={(e) => setNewOption(e.target.value)} />
                {error && <p className="error-message">{error}</p>}
                <button onClick={addOption}>add</button>
            </div>
            <button className="reset-button" onClick={() => setVotes(Object.fromEntries(
                Object.keys(votes).map(key => [key, 0])
            ))}>Reset votes</button>
        </div>
    </>
}
