// src/features/tasksSlice.js
import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  items: [
    // example
    // { id: '1', description: 'Example task', isDone: false }
  ],
  filter: 'all' // 'all' | 'done' | 'notDone'
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        state.items.push(action.payload)
      },
      prepare(description) {
        return { payload: { id: nanoid(), description, isDone: false } }
      }
    },
    toggleDone(state, action) {
      const id = action.payload
      const t = state.items.find(x => x.id === id)
      if (t) t.isDone = !t.isDone
    },
    editTask(state, action) {
      const { id, description } = action.payload
      const t = state.items.find(x => x.id === id)
      if (t) t.description = description
    },
    setFilter(state, action) {
      state.filter = action.payload
    },
    deleteTask(state, action) {
      state.items = state.items.filter(x => x.id !== action.payload)
    }
  }
})

export const { addTask, toggleDone, editTask, setFilter, deleteTask } = tasksSlice.actions
export default tasksSlice.reducer
