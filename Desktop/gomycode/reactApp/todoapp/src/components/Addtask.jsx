// Addtask.jsx
// This component is responsible for creating **new Todo items**.
// It only manages the local input state, and then dispatches a Redux action
// so that the **global** list of tasks (id, description, isDone) is updated.

import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTask } from '../redux/todoslice'

export default function AddTask() {
  // Local state: holds only the text the user is typing
  const [description, setDescription] = useState('')
  const dispatch = useDispatch()

  // When the form is submitted, we dispatch the addTask action
  const handleSubmit = (e) => {
    e.preventDefault()

    // Ignore empty / whitespace-only descriptions
    if (!description.trim()) return

    // Redux Toolkit slice will generate: { id, description, isDone: false }
    dispatch(addTask(description))

    // Clear input after successful add
    setDescription('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: '20px',
        padding: '15px',
        border: '1px solid #ddd',
        borderRadius: '6px',
        background: '#fff'
      }}
    >
      {/* Simple label/title for the input */}
      <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
        Add New Task
      </label>

      {/* Input for the task description (Task description requirement) */}
      <input
        type="text"
        value={description}
        onChange={e => setDescription(e.target.value)}
        placeholder="Enter task description"
        style={{
          width: '80%',
          padding: '10px',
          borderRadius: '4px',
          border: '1px solid #ccc'
        }}
      />

      {/* Submit button – creates a new task in Redux when clicked/Enter pressed */}
      <button
        type="submit"
        style={{
          marginLeft: '10px',
          padding: '10px 14px',
          borderRadius: '4px',
          border: 'none',
          background: 'purple',
          color: 'white',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        Add Task
      </button>
    </form>
  )
}
