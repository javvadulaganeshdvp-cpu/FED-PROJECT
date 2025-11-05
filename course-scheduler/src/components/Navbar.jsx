import React from "react";

function Navbar({ view, onSwitchView }) {
    return (
        <nav style={{ background: "#222", padding: "10px", color: "#fff" }}>
            <button onClick={() => onSwitchView("student")} style={{ marginRight: "10px" }}>
                Student View
            </button>
            <button onClick={() => onSwitchView("admin")}>Admin View</button>
            <span style={{ marginLeft: "20px" }}>
                Current: {view.toUpperCase()}
            </span>
        </nav>
    );
}

export default Navbar;
