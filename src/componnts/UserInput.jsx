import React from "react";

const UserInput = () => {
    const [input, setInput] = React.useState("");
    const [items, setItems] = React.useState([]);

    const addItem = () => {
        if (!input.trim()) return;

        setItems([...items, input]);
        setInput("");
    };

    return (
        <>
            <div className="input-group">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button onClick={addItem}>Add</button>
            </div>
            <ul>
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </>

    );
};

export default UserInput;