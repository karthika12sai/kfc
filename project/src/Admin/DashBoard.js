import React, { useEffect, useState } from 'react'
import './Nav.css'
import Admin from './Admin' 
import { Link } from 'react-router-dom'


const DashBoard = () => {
  const [product, setproduct] = useState([])

  useEffect(()=>{
    fetch('http://localhost:4000/getfood').then((res)=>res.json()).then((data)=>setproduct(data, []))
  },[])

  const deleteProduct = (id)=>{
    fetch(`http://localhost:4000/getfood/${id}`,{
      method:"DELETE",
    })
    .then((res) => res.json())
    .then((data)=>{
      alert("Product Successfully Delete !");
      setproduct((prevProductrItems)=>
        prevProductrItems.filter((item) => item._id !== id)
    );
    });
  };

  
  return (
    <>
      <div className='d1'>
        <Admin />
        <button className='btn btn-danger'><Link to='/Uploadform'>Add Product</Link></button>


        <table className='mt-3 text-dark table-bordered'>

          <thead>
            <tr>
              <th>Tittle</th>
              <th>Img</th>
              <th>Price</th>
              <th>Des</th>
              <th>Action</th>
            </tr>
           </thead>
     <tbody className='text-dark'>
            {product.map((item)=>(
              <tr key={item._id}>
                <td>{item.tittle}</td>
                <td><img src={item.img} width={100} alt='food'></img></td>
                <td>{item.price}</td>
                <td>{item.des}</td>
                <td><Link to = {`/edit/${item._id}`}><button  className='btn btn-success '>Edit</button></Link>
                <button className='btn btn-danger' onClick={()=>deleteProduct(item._id)}>Delete</button></td>

              </tr>
            ))}

          </tbody>



        </table>
      </div>

    </>
  )
}

export default DashBoard
