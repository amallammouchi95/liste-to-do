import { configureStore } from '@reduxjs/toolkit'
import  todoSlice  from './todoslice/Todoslice'

export const Store = configureStore({
  reducer: {
    todo: todoSlice,
  }
})