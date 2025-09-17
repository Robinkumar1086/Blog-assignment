import { createSlice } from "@reduxjs/toolkit";



const postSlice = createSlice({
    name:'posts',
    initialState: {list:[] , details:null, loading:false},
    reducers:{
        fetchPostsStart: (state , action) =>{
           state.loading = true
        },
        fetchPostsSuccess: (state , action)=>{
             state.list = action.payload;
             state.loading = false
        },
        fetchPostsDetailStart:(state )=>{
           state.loading = true;
        },
        fetchPostsDetailSuccess: (state , action)=>{
            state.details = action.payload;
            state.loading = false
        }
    }
})


export const{fetchPostsStart , fetchPostsSuccess , fetchPostsDetailStart ,fetchPostsDetailSuccess} = postSlice.actions;
export default postSlice.reducer;