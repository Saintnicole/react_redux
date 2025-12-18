// Listtask.jsx
// This component is responsible for:
// - Reading the **global** list of tasks from Redux (id, description, isDone)
// - Applying the current filter (all / done / notDone)
// - Rendering a list of <Task /> components with the filtered data
// - Providing UI controls to change the filter state

import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Task from './Task'
import { setFilter } from '../redux/todoslice'

export default function ListTask() {
  const dispatch = useDispatch()

  // Grab both the task items and the current filter value from Redux state
  const { items, filter } = useSelector(state => state.tasks)

  // Compute the filtered list according to the "filter by task" requirement
  const filtered = items.filter(t => {
    if (filter === 'all') return true
    if (filter === 'done') return t.isDone
    if (filter === 'notDone') return !t.isDone
    return true
  })

  return (
    <div>
      {/* Filter controls: let the user see All / Done / Not done tasks */}
      <div style={{ marginBottom: 12 }}>
        <span>Filter: </span>
        <button
          onClick={() => dispatch(setFilter('all'))}
          disabled={filter === 'all'}
        >
          All
        </button>
        <button
          onClick={() => dispatch(setFilter('done'))}
          disabled={filter === 'done'}
          style={{ marginLeft: 8 }}
        >
          Done
        </button>
        <button
          onClick={() => dispatch(setFilter('notDone'))}
          disabled={filter === 'notDone'}
          style={{ marginLeft: 8 }}
        >
          Not done
        </button>
      </div>

      {/* Container for the list of Task components */}
      <div style={{ border: '1px solid #ddd', borderRadius: 4 }}>
        {filtered.length === 0 ? (
          // When no tasks match the filter
          <div style={{ padding: 12, color: '#777' }}>No tasks</div>
        ) : (
          // Map each task object to a <Task /> component
          filtered.map(t => <Task key={t.id} task={t} />)
        )}
      </div>
    </div>
  )
}
