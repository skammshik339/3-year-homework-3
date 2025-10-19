import { configureStore } from '@reduxjs/toolkit';
import studentsReducer from './StudentsSlice'
import inputSlice from './InputSlice'

export const store = configureStore({
    reducer: {  
        students: studentsReducer,
        input: inputSlice,
    }
})