
import { configureStore } from '@reduxjs/toolkit'
import tasksReducer from './todoslice'

export const store = configureStore({
  reducer: {
    tasks: tasksReducer
  }
})

export default store;
