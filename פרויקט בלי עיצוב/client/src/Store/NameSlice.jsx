import { createSlice } from "@reduxjs/toolkit"
import {jwtDecode} from 'jwt-decode'
const token=localStorage.getItem("token")
const user=token?token.slice(9):null
const name=user?jwtDecode(user).name:null
const initVal = {
    Name: name
}
const NameSlice = createSlice({
    name: "Name",
    initialState: initVal,
    reducers: {
        change: (state, action) => {
            state.Name = action.payload.Name
        },

    }
})
export const { change } = NameSlice.actions
export default NameSlice.reducer


