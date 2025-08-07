import React, { useEffect, useState } from 'react'
import { get_notes, logout } from '../endpoints/api';
import { useNavigate } from 'react-router-dom';

const Menu = () => {
    const [notes, setNotes] = useState([]);
    const nav = useNavigate(); 
    useEffect(() => {
        const fetchNotes = async () => {
            const notes = await get_notes()
            setNotes(notes)
        }
        fetchNotes();
    }, []);

    const handleLogout = async () => {
        const success = await logout()
        if (success) {
            nav('/login')
        }
    }

    return (
        <div className='pt-2  pb-2 text-center justify-center m-32 bg-gray-500'>
            <h1 className='text-red-300 text-5xl '>Liste des notes</h1>
            <div>
                {notes.map((note) => {
                    return <p className='text-3xl'>
                        {note.description}
                    </p>
                })}
            </div>
            <button onClick={handleLogout} className='bg-red-600 text-white rounded-sm p-2 mt-32 '>Logout</button>
        </div>
    )
}

export default Menu