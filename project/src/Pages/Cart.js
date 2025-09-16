import React from 'react'
import '../component/Cart.css'
// import '../Pages/Menu.js'
import { useDispatch, useSelector } from 'react-redux'
import { deleteFromCart,updateQuantity } from './redux/CartSlice '

const Cart = () => {

  const cartProduct = useSelector((state) => state.cart.cartItem)
  const dispatch = useDispatch()

  const deleteCart = (item) => {
    dispatch(deleteFromCart(item))
  }
  const incrementCart =(id,quantity)=>{
    dispatch(updateQuantity({id,quantity:quantity +1}));
  };
  const decrementCart =(id,quantity)=>{
   if (quantity>1){
    dispatch(updateQuantity({id,quantity:quantity-1}))
   }
  };
  const totalAmount = cartProduct.reduce(
    (total,item)=>total + item.price* item.quantity,
    0
  )
  const totalQuantity = cartProduct.reduce(
 (total,item)=>total+item.quantity,
 0
  );


  const totalprice = totalAmount.toFixed(2);

  return (
    <>
    <div className='row container ms-5'>
      {
      cartProduct.map((item)=>(

      <div className='col-lg-4 mt-5'>
        <div className='card shadow rounded h-100'>
          <img src={item.img} width={200}></img>
          <h3 className='mt-3'>{item.tittle}</h3>
          <h3 className='mt-3'>{item.price}</h3>
          <p>{item.des}</p>
          <p>{item.quantity}</p>
          <button className='btn btn-success'onClick={()=>incrementCart(item.id,item.quantity)}>+</button>
          <button className='btn btn-warning'onClick={()=>decrementCart(item.id,item.quantity)}>-</button>
          <button  className='btn btn-danger'onClick={()=>deleteCart(item)}> Remove from cart </button>
        </div>
      </div>

))
    }
    </div>
    <div className='col-lg-4'>
      <h1>{totalQuantity}</h1>
      <h1>{totalprice}</h1>
    </div>
    </>
  )

}

export default Cart
