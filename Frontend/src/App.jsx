import React, { useState, useEffect } from 'react'
import axios from 'axios'

const App = () => {

  const [notes, setNotes] = useState([ 
    {
    title:"test title 1",
    description:"test desciption"
    },
    {
    title:"test title 2",
    description:"test desciption"
    },
    {
    title:"test title 3",
    description:"test desciption"
    },
    {
    title:"test title 4",
    description:"test desciption"
    },
  ])

  function fetchnotes() {
    axios.get('https://notesbuildlearning.onrender.com/api/notes')
    .then((res) => {
      setNotes(res.data.notes);
    })
  }

  function handleDelete(noteId){
    axios.delete(`https://notesbuildlearning.onrender.com/api/notes/${noteId}`)
    .then((res) => {
      console.log(res.data);
      
      fetchnotes();
    })
  }

  function handleUpdate(noteId){

    const {title, description} = e.target.elements

    axios.patch(`https://notesbuildlearning.onrender.com/api/notes/${noteId}`,{
      description:description.value
    })
    .then((res) => {
        console.log(res.data.note);
        
        fetchnotes();
    })
  }

  useEffect(() => {
    fetchnotes()
  }, [])

  function handlesubmit(e){
    e.preventDefault()

    const {title, description} = e.target.elements
    console.log(title.value, description.value);

    axios.post("https://notesbuildlearning.onrender.com/api/notes", {
      title:title.value,
      description:description.value
    })
    .then(res => {
      console.log(res.data.note);

      fetchnotes();
      return e;
    })
    
  };

  return (
    <>
    <form className='note-create-form' onSubmit={handlesubmit}>
      <input name='title' type="text" placeholder='Enter title' required/>
      <input name='description' type="text" placeholder='Enter Description' required/>
      <button>Create Note</button>
    </form>
    <div className="notes">
      {
        notes.map(note => {
          return  <div className="note">
                    <h1>{note.title}</h1>
                    <p>{note.description}</p>
                    <button onClick={() => {handleDelete(note._id)}}>Delete</button>
                    <button onClick={() => {handleUpdate(note._id)}}>Update</button>
                  </div>
        })
      }
      
    </div>
    </>
  )
}

export default App