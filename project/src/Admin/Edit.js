import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Edit = () => {
  const {id} = useParams();
  const [ editproduct, seteditproduct] = useState({
    tittle:"",
    img:"",
    price:"",
    des:""
  })
  useEffect(()=>{
    fetch(`http://localhost:4000/getfood/${id}`)
    .then((res)=>res.json())
    .then((data)=>seteditproduct(data));

  })

  const handleUpdate = (event)=>{
    event.preventDefault()
    const form = event.target
    const tittle = form.tittle.value
    const img = form.img.value
    const price = form.price.value
    const des = form.des.value

    const obj ={
      tittle,
      img,
      price,
      des
    }
    fetch(`http://localhost:4000/updatefood/${id}`,{
      method:"PATCH",
      headers:{
        "Content-Type":"application/json",

      },
      body:JSON.stringify(obj),
    })
    .then((res)=>res.json())
    .then((data)=>{
      alert("food added successfully");
      window.location.href = "/DashBoard";
    });
  };
  return (
    <>
    <form className='k1 p-5' onSubmit={handleUpdate}>
            <label value ="tittle">Tittle:</label>
      <input className='ms-2' type='text' name='tittle' id='tittle' defaultValue={editproduct.tittle} ></input><br></br>

      <label className='mt-3' value = "img">Img:</label>
      <input className='ms-2' type='text' name='img' id='img' defaultValue={editproduct.img}></input><br></br>

      <label className='mt-3' value ='price' >Price:</label>
      <input className='ms-2' type='text' name='price' id='price' defaultValue={editproduct.price}></input><br></br>

      <label className='mt-3' value = 'des'>Des:</label>
      <input className='ms-2' type='text' name='des' id='des' defaultValue={editproduct.des}></input>

      <button className='bn mt-3'>submit</button>

      

    </form>
    </>
  )
}

export default Edit
      
