import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const login = createAsyncThunk(
    "auth/login", async({email,password},thunkApi)=>{
        try{
            const response = await axios.post("http://localhost:3001/api/user/login",{email,password})
            console.log(response)
            return response.data.user;
        }
        catch(error){
            return(thunkApi.rejectWithValue(error.response.data.message))
        }
    }
)
const authSlice = createSlice({
    name:"auth",
    initialState:{
        userId:null,
        userName:null,
        role:null,
        error:null,
        isLoading:false
    },
    reducers:{
        logout: (state,_) => {
            state.userDetails = null;
        }
    },
    extraReducers:(builder)=>{
        builder
        .addCase(login.pending,(state)=>{
            state.isLoading=true
            state.error = null
        })
        .addCase(login.fulfilled,(state,action)=>{
            state.userId = action.payload._id
            state.userName = action.payload.userName
            state.role = action.payload.role

        })
        .addCase(login.rejected,(state,action)=>{
            state.error = action.payload
        })
    }
})
export const { logout } = authSlice.actions;
export default authSlice.reducer;