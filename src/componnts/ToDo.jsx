import React, { useState } from "react";
const ToDo = () => {

    const [items, setItems] = useState([]);
    const [input, setInput] = useState("");
    const [editIndex, setEditIndex] = useState(null);

    const addItem = () => {
        if (!input.trim()) return;

        if (editIndex !== null) {
            const updated = [...items];
            updated[editIndex] = input;
            setItems(updated);
            setEditIndex(null);
        } else {
            setItems([...items, input]);
        }

        setInput("");
    };

    const deleteItem = (index) => {
        const filtered = items.filter((_, i) => i !== index);
        setItems(filtered);
    };

    const editItem = (index) => {
        setInput(items[index]);
        setEditIndex(index);
    };
    return (
        <>
            <div className="">
                <h2>📝 Todo CRUD App</h2>

                <div className="input-group">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Enter task..."
                    />
                    <button onClick={addItem}>
                        {editIndex !== null ? "Update" : "Add"}
                    </button>
                </div>

                <ul>
                    {items.length === 0 && <p className="empty">No tasks yet</p>}

                    {items.map((item, index) => (
                        <li key={index}>
                            <span>{item}</span>
                            <div className="actions">
                                <button
                                    className="edit"
                                    onClick={() => editItem(index)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="delete"
                                    onClick={() => deleteItem(index)}
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
};
export default ToDo;