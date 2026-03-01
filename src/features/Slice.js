import { createSlice } from "@reduxjs/toolkit";

const slice =  createSlice({
    name : "user",
    initialState:{ 
        master : null,
    },
    reducers : {
        setMaster : (state,action) => {
            state.master = action.payload
        },
    }
})

export const { setMaster } = slice.actions
export default slice.reducer
export const selectMaster = (state) => state.user.master