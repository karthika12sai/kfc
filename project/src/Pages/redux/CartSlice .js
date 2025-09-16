// redux -state management lib
// react- js lib/fortend lib
// // 3.min concept - action -types(), reducer- function,state(combine), store- action

import{createSlice} from '@reduxjs/toolkit'
 
 const storedItem = localStorage.getItem('cartItem')
 const initialState ={
    cartItem: storedItem ? JSON.parse(storedItem):[],   
 }
const Cartslice = createSlice({
    name:'cart',
    initialState,
    reducers:{
        addTocart:(state,action)=>{
            const newItem = action.payload
            const existingItem = state.cartItem.find((items)=>items.id === newItem.id)
            if(existingItem){
                existingItem.quantity += newItem.quantity
            }
            else{ 
                state.cartItem.push({
                    id:newItem.id,
                    tittle:newItem.tittle,
                    img:newItem.img,
                    price:newItem.price,
                    des:newItem.des,
                    quantity:newItem.quantity
                })
            }
            localStorage.setItem('cartItem',JSON.stringify(state.cartItem))
        },
        deleteFromCart:(state,action)=>{
            state.cartItem = state.cartItem.filter((items)=>items.id !== action.payload.id)
            localStorage.setItem('cartItem',JSON.stringify(state.cartItem))
        },


        updateQuantity:(state,action)=>{
            const {id,quantity}=action.payload;
            const itemToUpdate = state.cartItem.find((item)=> item.id === id);
            if (itemToUpdate){
                itemToUpdate.quantity = quantity;
                localStorage.setItem(" cartItem ", JSON.stringify(state.cartItem));
            }
        },
    },
 })

 export default Cartslice.reducer
 export const {addTocart,deleteFromCart,updateQuantity}= Cartslice.actions