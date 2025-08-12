import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    todoliste:[
        {
            id: Math.random(),
            title: "todo item 1",
            description: "description todo item 1",
            isDone: false,
        },
        {
            id: Math.random(),
            title: "todo item 2",
            description: "description todo item 2",
            isDone: false,
        },
        {
            id: Math.random(),
            title: "todo item 3",
            description: "description todo item 3",
            isDone: true,
        },
    ],
  };
  
   

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
        reducers: {
            addtask: (state, action) => {
               state.todoliste.push(action.payload);
               
              },
              removetask: (state, action) => {
               state.todoliste = state.todoliste.filter(
                (el) => el.id !== action.payload.id
               );
               console.log(action);
              },
               donetask: (state, action) => {
                let i = state.todoliste.findIndex((el) => el.id === action.payload.id);
               state.todoliste[i] = { 
                ...state.todoliste[i],
                isDone: !state.todoliste[i].isDone,
               };
              },
              edittask: (state, action) => {
                let i = state.todoliste.findIndex((el) => el.id === action.payload.id);
               state.todoliste[i] = { 
                ...state.todoliste[i],
                title: action.payload.edited.title,
                description: action.payload.edited.description,
               };
              },
            },
        });
// Action creators are generated for each case reducer function
export const { addtask, removetask, donetask, edittask } = todoSlice.actions;

export default todoSlice.reducer;