import { createSlice } from '@reduxjs/toolkit';

export const inputSlice = createSlice({
    name: 'input',
    initialState: {
        studentName: ''
    },
    reducers: {
        setName(state, action) {
            state.studentName = action.payload;
        },
        resetName(state) {
            state.studentName = '';
        }
    }
});

export const { setName, resetName } = inputSlice.actions;
export default inputSlice.reducer;