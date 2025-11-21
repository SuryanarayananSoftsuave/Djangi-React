import {useEffect, useState} from 'react';
import api from '../api';
import Note from '../components/Note';
import '../styles/Home.css';


function Home() {
    const [notes, setNotes] = useState([]);
    const [content, setContent] = useState('');
    const [title, setTitle] = useState('');

    useEffect(() => {
        getNote();
    }, []);

    const getNote = () => {
        api
        .get('/api/notes/')
        .then((res) => res.data)
        .then((data) => {setNotes(data); console.log(data);})
        .catch((err) => alert(err));
    }

    const deleteNote = (id) => {
        api.delete(`/api/notes/delete/${id}/`)
        .then((r) => {
            if (r.status === 204){
                alert('Note deleted successfully');
            }
            else{
                alert('Failed to delete note');
            }
            getNote();
        })
        .catch((err) => alert(err));
    }


    const createNote = (e) => {
        e.preventDefault();
        api.post('api/notes/', {content, title}).then((r) => {
            if (r.status === 201){
                alert('Note created successfully');
                
            }
            else{
                alert('Failed to create note');
            }
            getNote();
        }).catch((err) => alert(err));
    }



    return <div>
        <div>
            <h2>Notes</h2>
        </div>
        <h2>Create Note</h2>
        {notes.map((note) => (
            <Note note={note} onDelete={deleteNote} key={note.id} />
        ))}
        <form onSubmit={createNote}>
            <label htmlFor="title">Title:</label>
            <br />
            <input 
            type="text" 
            id="title" 
            name="title" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            required 
            placeholder="Enter title"
            />
            <br />
            <label htmlFor="content">Content:</label>
            <br />
            <textarea 
            id="content" 
            name="content" 
            value={content} 
            onChange={(e) => setContent(e.target.value)} 
            required 
            placeholder="Enter content"
            />
            <br />
            <button type="submit" value="Create">Create Note</button>
        </form>
    </div>;
}
export default Home;