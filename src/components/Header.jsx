import React from "react";

export default function Header() {
    return (
        <header
            style={{
                textAlign: "center",
                backgroundColor: "#282c34",
                color: "white",
                padding: "20px",
            }}
        >
            <h1>Welcome to My First React App 🌟</h1>
            <p>Learning React step by step with Vite</p>
        </header>
    );
}