import React from 'react'

const Upload = () => {
  const handleSubmit =(event) =>{
    event.preventDefault()
    const form = event.target
    const tittle = form.tittle.value
    const img = form.img.value
    const price = form.price.value
    const des = form.des.value
    const quantity = 1

    if(tittle ===""|| img ===""|| price ===""|| des ===""){
      alert("fill all this field")
      return
    }
    const obj = {
      tittle,
      img,
      price,
      des
    }
    fetch("http://localhost:4000/upload",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(obj)
    }).then((res)=>res.json()).then((data)=>{
      alert("form submitted")
      form.reset()
      window.location.href = "/DashBoard"
    })
  
  }
  return (
    <>
    <form className='k1 p-5' onSubmit={handleSubmit}>

      <label value ="tittle">Tittle:</label>
      <input className='ms-2' type='text' name='tittle' id='tittle'></input><br></br>

      <label className='mt-3' value = "img">Img:</label>
      <input className='ms-2' type='text' name='img' id='img'></input><br></br>

      <label className='mt-3' value ='price' >Price:</label>
      <input className='ms-2' type='text' name='price'id='price'></input><br></br>

      <label className='mt-3' value = 'des'>Des:</label>
      <input className='ms-2' type='text' name='des'id='des'></input>

      <button className='bn mt-3'>submit</button>
      </form>
      
    </>
  )
}

export default Upload
