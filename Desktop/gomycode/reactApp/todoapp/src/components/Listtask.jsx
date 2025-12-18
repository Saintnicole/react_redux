import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Task from './Task'
import { setFilter } from '../redux/todoslice'

export default function ListTask() {
  const dispatch = useDispatch()
  const { items, filter } = useSelector(state => state.tasks)

  const filtered = items.filter(t => {
    if (filter === 'all') return true
    if (filter === 'done') return t.isDone
    if (filter === 'notDone') return !t.isDone
    return true
  })

  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <span>Filter: </span>
        <button onClick={() => dispatch(setFilter('all'))} disabled={filter === 'all'}>All</button>
        <button onClick={() => dispatch(setFilter('done'))} disabled={filter === 'done'} style={{ marginLeft: 8 }}>Done</button>
        <button onClick={() => dispatch(setFilter('notDone'))} disabled={filter === 'notDone'} style={{ marginLeft: 8 }}>Not done</button>
      </div>

      <div style={{ border: '1px solid #ddd', borderRadius: 4 }}>
        {filtered.length === 0 ? (
          <div style={{ padding: 12, color: '#777' }}>No tasks</div>
        ) : (
          filtered.map(t => <Task key={t.id} task={t} />)
        )}
      </div>
    </div>
  )
}
