import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
    const toDO = [
        { id: 1001, item: 'Eat'},
        { id: 1002, item: 'Game'},
        { id: 1003, item: 'Sleep'},
        { id: 1004, item: 'Gym'},
        { id: 1005, item: 'Repeat'}
    ];

    return (
        <>
            <h2>My To Do List:</h2>
            <ul>
                {toDO.map((todo) => (
                    <li key={todo.id}>{todo.item}</li>
                ))}
            </ul>
        </>
    );
}

export default App
