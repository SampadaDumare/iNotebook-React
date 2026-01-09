import React, {useContext} from 'react';
import NotesContext from '../Context/notes/notesContext';

const Noteitem = (props) => {
    const context = useContext(NotesContext);
    const {deleteNote} = context;
    const { note, updateNote } = props;
    return ( 
        <div className='col-md-3'>
            <div className="card my-3">
                <div className="card-body">
                    <div className="d-flex align-items-center justify-content-between">
                        <h5 className="card-title mb-0">{note.title}</h5>
                        <div>
                            <i className="fa-regular fa-trash-can mx-2" onClick={()=>{deleteNote(note._id)}}></i>
                            <i className="fa-regular fa-pen-to-square" onClick={()=>{updateNote(note)}}></i>
                        </div>
                    </div>
                    <p className="card-text">{note.description}</p>
                </div>
            </div>
        </div>
    )
}

export default Noteitem
