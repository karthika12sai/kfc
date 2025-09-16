import CartSlice from "./CartSlice "
import {configureStore}from "@reduxjs/toolkit";

 const Store = configureStore({
    reducer:{
        cart:CartSlice,
    },
    devTools:true

 })
 export default Store