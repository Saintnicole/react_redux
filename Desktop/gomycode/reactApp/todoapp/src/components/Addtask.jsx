import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTask } from '../redux/todoslice'

export default function AddTask() {
  const [description, setDescription] = useState('')
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!description.trim()) return

    dispatch(addTask(description))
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
      <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
        Add New Task
      </label>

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
