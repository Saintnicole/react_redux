// redux/store.js
// This file creates the Redux store used by the whole Todo application.
// It combines all slices (currently only "tasks") into a single store instance.

import { configureStore } from '@reduxjs/toolkit'
import tasksReducer from './todoslice'

// Configure global Redux store and register the tasks slice reducer
export const store = configureStore({
  reducer: {
    tasks: tasksReducer
  }
})

export default store
