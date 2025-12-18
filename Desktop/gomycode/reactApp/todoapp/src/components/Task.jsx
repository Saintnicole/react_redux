// Task.jsx
// This component displays a **single task** and lets the user:
// - See the description and status (isDone)
// - Toggle completion (Task Status)
// - Edit the description (Edit a task)
// - Delete the task
// The task data (id, description, isDone) is passed in via props from ListTask.

import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { toggleDone, editTask, deleteTask } from '../redux/todoslice'

export default function Task({ task }) {
  const dispatch = useDispatch()

  // Local UI state: are we currently editing this task?
  const [editing, setEditing] = useState(false)
  // Local copy of description while editing – not committed until user saves
  const [value, setValue] = useState(task.description)

  // Save edited description back to Redux
  const save = () => {
    const trimmed = value.trim()
    if (!trimmed) return

    // Edit a task: send id + new description to the reducer
    dispatch(editTask({ id: task.id, description: trimmed }))
    setEditing(false)
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 8,
      borderBottom: '1px solid #eee'
    }}>
      {/* Left side: checkbox (status) + description / edit field */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Task Status: checked = isDone === true */}
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={() => dispatch(toggleDone(task.id))}
        />

        {editing ? (
          // Inline edit field when user is editing the description
          <input
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && save()}
            style={{ padding: 6 }}
          />
        ) : (
          // Normal read-only description text
          <span style={{ textDecoration: task.isDone ? 'line-through' : 'none' }}>
            {task.description}
          </span>
        )}
      </div>

      {/* Right side: action buttons (Edit / Delete, or Save / Cancel) */}
      <div style={{ display: 'flex', gap: 8 }}>
        {editing ? (
          <>
            <button onClick={save}>Save</button>
            <button
              onClick={() => {
                // Cancel edit: reset to original description and exit edit mode
                setEditing(false)
                setValue(task.description)
              }}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            {/* Start editing the task text */}
            <button onClick={() => setEditing(true)}>Edit</button>

            {/* Permanently remove this task from the list */}
            <button onClick={() => dispatch(deleteTask(task.id))}>Delete</button>
          </>
        )}
      </div>
    </div>
  )
}
