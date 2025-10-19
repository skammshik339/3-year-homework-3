import { createSlice } from "@reduxjs/toolkit";
import { loadFromLocalStorage } from '../utils/localeStorage.jsx'

const initialState = loadFromLocalStorage('studentsData')

export const studentsSlice = createSlice({
    name: 'students',
    initialState,
    
    reducers: {
        addStudent(state, action) {
            state.push(action.payload);
        },
        removeStudent(state) {
            state.pop()
        },
        updateStudentMarks(state, action) {
            const { name, marks } = action.payload;
            const student = state.find(student => student.name === name);
            if (student) {
                student.marks = marks;
                const marksArray = marks.split(', ').map(el => Number(el.trim()));
                const total = marksArray.reduce((acc, val) => acc + val, 0);
                student.total_score = marksArray.length ? total / marksArray.length : 0;
            }
        }
    }
});

export const { addStudent, removeStudent, updateStudentMarks } = studentsSlice.actions;
export default studentsSlice.reducer; 