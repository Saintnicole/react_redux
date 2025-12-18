import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { toggleDone, editTask, deleteTask } from '../redux/todoslice'

export default function Task({ task }) {
  const dispatch = useDispatch()
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(task.description)

  const save = () => {
    const trimmed = value.trim()
    if (!trimmed) return
    dispatch(editTask({ id: task.id, description: trimmed }))
    setEditing(false)
  }

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: 8, borderBottom: '1px solid #eee'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={() => dispatch(toggleDone(task.id))}
        />
        {editing ? (
          <input
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && save()}
            style={{ padding: 6 }}
          />
        ) : (
          <span style={{ textDecoration: task.isDone ? 'line-through' : 'none' }}>
            {task.description}
          </span>
        )}
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        {editing ? (
          <>
            <button onClick={save}>Save</button>
            <button onClick={() => { setEditing(false); setValue(task.description); }}>Cancel</button>
          </>
        ) : (
          <>
            <button onClick={() => setEditing(true)}>Edit</button>
            <button onClick={() => dispatch(deleteTask(task.id))}>Delete</button>
          </>
        )}
      </div>
    </div>
  )
}
