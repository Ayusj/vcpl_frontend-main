import { createSlice } from "@reduxjs/toolkit";

const authSlice =  createSlice({
    name : "auth",
    initialState:{ 
        token : null,
        userDetail: null,
        eventDetail:null,
    },
    reducers : {
        setUserDetail : (state, action) => {
            state.userDetail = action.payload
        },
        logOut : (state,action) => {
            state.token = null
            state.userDetail = null 
        }
    }
})

export const { logOut, setUserDetail} = authSlice.actions
export default authSlice.reducer
export const selectUserDetail = (state) => state.auth.userDetail
