import { createSlice } from "@reduxjs/toolkit";

const initialState ={
    open:false
}

export const toggleSlice = createSlice({
    name:'toggle',
    initialState,
    reducers:{
        setToggle:(state)=>{
            if(state.open){
                state.open= false;
            }else{
                state.open=true;
            }
        }
    }
})

export const {setToggle} = toggleSlice.actions;
export default toggleSlice.reducer;
