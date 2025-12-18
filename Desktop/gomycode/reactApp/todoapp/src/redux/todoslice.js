// redux/todoslice.js
// This Redux Toolkit slice manages the **global Todo state**:
// - items: array of tasks, each with id, description, isDone
// - filter: which tasks are currently visible (all / done / notDone)

import { createSlice, nanoid } from '@reduxjs/toolkit'

// Initial global state for the Todo list
const initialState = {
  items: [
    // Example (kept as a comment for reference):
    // { id: '1', description: 'Example task', isDone: false }
  ],
  // Filter options: 'all' | 'done' | 'notDone'
  filter: 'all'
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    // Create new task (id, description, isDone)
    addTask: {
      // Reducer receives the fully-shaped task object
      reducer(state, action) {
        state.items.push(action.payload)
      },
      // prepare lets us generate the id and default isDone = false
      prepare(description) {
        return { payload: { id: nanoid(), description, isDone: false } }
      }
    },

    // Toggle the "isDone" status of a task (Task Status)
    toggleDone(state, action) {
      const id = action.payload
      const t = state.items.find(x => x.id === id)
      if (t) t.isDone = !t.isDone
    },

    // Edit a task's description (Edit a task requirement)
    editTask(state, action) {
      const { id, description } = action.payload
      const t = state.items.find(x => x.id === id)
      if (t) t.description = description
    },

    // Change the current filter (used by ListTask filter buttons)
    setFilter(state, action) {
      state.filter = action.payload
    },

    // Remove a task permanently
    deleteTask(state, action) {
      state.items = state.items.filter(x => x.id !== action.payload)
    }
  }
})

// Export action creators and reducer for use in components/store
export const { addTask, toggleDone, editTask, setFilter, deleteTask } = tasksSlice.actions
export default tasksSlice.reducer
