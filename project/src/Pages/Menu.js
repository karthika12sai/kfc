import React, { useEffect, useState } from 'react'
import '../component/Menu.css'
import hfj from '../Images/img45.svg'
// import { deleteFromCart } from './redux/CartSlice '
import { useDispatch, useSelector } from 'react-redux'
import { addTocart } from './redux/CartSlice '



const Menu = () => {


  // const details = [
  //   {
  //     id: 1,
  //     tittle: "Zinger Pro Burger",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/wbr6Ff1ObCfo2Q5hHFDT4/5fef83e503b84d8a8ffda072750d78a0/D-K695-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "New premium zinger with crunchy zinger fillet,cheese,lettuce,tomatoes,sauce in sesame bun!",
  //     price:300,
  //     quantity:1
  //   },
  //   {
  //     id: 2,
  //     tittle: "Veg Zinger Burger",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/6d2mlDFUZwhHU85PfPW23a/3c992643911d04bd50eea3ffd0c52954/D-K146-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "The OG Veg Zinger- Burgered to perfection",
  //     price:400,
  //     quantity:1

  //   },
  //   {
  //     id: 3,
  //     tittle: "Classic Zinger",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/2TbqzWmqdKjlLJS88o3VWR/ebe1146155fb5bacd8a11b2058a92a8f/D-K439-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "Relish the KFC Classic Zinger-lettuce, mayo & Zinger patty filled between",
  //     price:300,
  //     quantity:1

  //   },
  //   {
  //     id: 4,
  //     tittle: "Indian Tandoori Zinger Burger",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/6VXaOORriBf8TbacJNLx91/abeefaae5b80c97a70a349ae712af45d/D-K540-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "Grab Tandoori Zinger Burger with Onions & Tangy sauce",
  //     price:300,
  //     quantity:1

  //   },
  //   {
  //     id: 5,
  //     tittle: "Relish the Caribbean spicy zinger",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/2PmrW0mdtTQsTxVKbTMQHd/407068eda68a6adc4725276a0aff04c7/D-K815-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "Spicy Zinger Burger",
  //     price:200,
  //     quantity:1
  //   },
  // ]

  // const person = [
  //   {
  //     id: 6,
  //     tittle: "Full House Popcorn Chicken Bucket",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/2jbNqaTmCRbAMhh288XXTi/c87d2c73c23e3afdfeb1617ebcf26c19/Full_House_Large_Popcorn_Bucket.jpg?h=600&w=800&fm=webp&fit=fill",
  //     des: "Bucket load of Chicken Popcorn . Call for the gang!",
  //     price:200,
  //     quantity:1
  //   },
  // ]
  // const food = [
  //   {
  //     id: 7,
  //     tittle: "Gold Edition – Chicken Zinger & Fries",
  //     img: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/items/xl/D-PR00002955.jpg?ver=71.8",
  //     des: "Enjoy New Cheesy Chicken Zinger & Reg Fries",
  //     price:200,
  //     quantity:1

  //   },
  //   {
  //     id: 8,
  //     tittle: "Gold Edition - Chicken Zinger",
  //     img: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/items/xl/D-K1078.jpg?ver=71.8",
  //     des: "Enjoy New Cheesy Chicken Zinger",
  //     price:200,
  //     quantity:1

  //   },
  //   {
  //     id: 9,
  //     tittle: "Gold Edition – Veg Zinger",
  //     img: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/items/xl/D-K1081.jpg?ver=71.8",
  //     des: "Cheesy Veg Zinger",
  //     price:200,
  //     quantity:1

  //   },

  // ]
  // const foods = [
  //   {
  //     id: 10,
  //     tittle: "All Chicken Box",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/MJpGgM0e60ukhQ6rbIRTQ/57db82b73bed2a1316e233a61134b5b7/D-PR00002167-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "A Box with your favorites! Get 1 pc Hot & Crispy, 2 Hot Wings & 1 Chicken Strip at a deal price",
  //     price:200,
  //     quantity:1

  //   },
  //   {
  //     id: 11,
  //     tittle: "Classic Zinger Box",
  //     img: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/items/xl/D-PR00001002.jpg?ver=71.8",
  //     des: "A deal for Zinger lovers : Get 1 Classic Zinger, 2 Hot Wings, Med Fries, Pepsi PET 475ml",
  //     price:200,
  //     quantity:1

  //   },
  //   {
  //     id: 12,
  //     tittle: "Tandoori Zinger Box",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/NbYUVOZ9e2b78HuGU5Pmk/05b0852560f2fd0ff21bba6b085fe6a3/D-PR00001003-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "A deal for Tandoori lovers : Get 1 Tandoori Zinger, 2 Hot Wings, 1 Veg Patty & 1 Pepsi 475ml",
  //     price:200,
  //     quantity:1

  //   },

  // ]
  // const foot = [
  //   {
  //     id: 13,
  //     tittle: "Ultimate Savings Bucket",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/s6fKsdB4SVZoQgIWUgLDp/20c6709ba4ac98822170d83eb2fcbe4c/Ultimate_Savings_Bucket_35-_1160x870px.jpg?h=600&w=800&fm=webp&fit=fill",
  //     des: "Save 31% on 4pc Hot & Crispy, 6 Wings, 4 Strips, 2 Dips  & Pepsi PET [serves 2-3 ]",
  //     price:200,
  //     quantity:1
  //   },
  //   {
  //     id: 14,
  //     tittle: "All in One Bucket",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/3tQZ0QT9Ul45jTeICf9GM7/5239f6c493942b62a7c62bde9091e942/D-PR00002340-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "1 Leg, 1 Hot & Crispy, 2 Wings, 2 Strips, 1 Zinger Fillet, 3 Dips [20gm each] & 1 Pepsi 475 ml",
  //     price:200,
  //     quantity:1
  //   },
  //   {
  //     id: 15,
  //     tittle: "Bucket for Two",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/5kz7rHYvOQBVYcmkMOUbXt/ad8de18d2b956b609e346d2cbd892551/D-PR00000892-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "Flat Rs. 115 off on combo of 2pc Hot & Crispy, 2 pc Smoky Red Chicken & Large Popcorn",
  //     price:200,
  //     quantity:1
  //   },
  // ]
  // const foots = [
  //   {
  //     id: 16,
  //     tittle: "5pc Smoky Red Chicken",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/1HERYMeJ1iAY8cJywfdGmy/029f2bff26073990830b3788fb708ca8/D-K445-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "Grab 5 pc Smoky Red Chicken - grilled to perfection",
  //     price:200,
  //     quantity:1
  //   },
  //   {
  //     id: 17,
  //     tittle: "5 Pc Smoky Chicken Mojito Combo",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/1T4jpcYdKF5Cxeo2hRQ26Q/8a9897f7fe3bed85e0aeec3dd6104ab9/D-PR00002579-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "Get All New Mojito Reusable Bottle with 5 Pc Smoky Red Grilled Chicken",
  //     price:200,
  //     quantity:1
  //   },
  //   {
  //     id: 18,
  //     tittle: "8 pc Hot & Crispy Chicken",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/2YPzMN8EFsAnx6VS2waX18/29e106d4f989f718ce0041dd54e02834/D-K009-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "8 pc Hot & Cripsy",
  //     price:200,
  //     quantity:1
  //   },
  // ]
  // const chick = [
  //   {
  //     id: 19,
  //     tittle: "2 Chana Burgers",
  //     img: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/items/xl/D-K1157.jpg?ver=71.8",
  //     des: "Relish 2 Chana burgers",
  //     price:200,
  //     quantity:1
  //   },
  //   {
  //     id: 20,
  //     tittle: "2 Chana Burger & Fries combo",
  //     img: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/items/xl/D-PR00003071.jpg?ver=71.8",
  //     des: "2 Chana burgers , Med fries with 2dips",
  //     price:200,
  //     quantity:1
  //   },
  //   {
  //     id: 21,
  //     tittle: "2 Chana Burger & Fries Meal",
  //     img: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/items/xl/D-PR00003072.jpg?ver=71.8",
  //     des: "2 Chana burgers , Med fries with Pepsi PET",
  //     price:200,
  //     quantity:1
  //   },
  // ]
  // const chicks = [
  //   {
  //     id: 22,
  //     tittle: "2 pc Hot & Crispy Chicken",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/AvQJVHQmy9NS9JdwjsyTO/fdd81d009a62d290fb8a3d102018e281/D-K007-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "Get 2 piece Hot & Crispy Chicken",
  //     price:200,
  //     quantity:1
  //   },
  //   {
  //     id: 23,
  //     tittle: "Regular Popcorn",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/2BV3aOtxA190x3f3NzzgHG/6289fd471cf001b6a34f30b554777880/D-K136-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "Regular Pack of Chicken Popcorn seasoned with the Chili Lime flavours",
  //     price:200,
  //     quantity:1
  //   },
  //   {
  //     id: 24,
  //     tittle: "Medium Popcorn",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/01jc8unScGexXcHalKJVCT/459c46216cab9578a68e28a7001efc5f/D-K137-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "Medium Pack of Chicken Popcorn seasoned with the Chili Lime flavours",
  //     price:200,
  //     quantity:1
  //   },
  // ]
  const cartProduct = useSelector((state) => state.cart.cartItem)
  const dispatch = useDispatch()
  const addcart = (item) => {
    dispatch(addTocart(item))
  }
  // const deleteCart = (item) => {
  //   dispatch(deleteFromCart(item))
  // }
  const [menuproduct ,setmenuproduct] = useState([])
  useEffect(()=>{
  fetch("http://localhost:4000/getfood").then((res)=>res.json()).then((data)=>{
    if(Array.isArray(data)){
      setmenuproduct(data)
    }
  })
  })
  return (
    <>
      <div className="con d-flex jack">
        <h6 className="mt-4  text-center">LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN
          <button className="btn btn-danger mt-1 rounded-5  ms-3">Start Order</button>
        </h6>
      </div>
      <section className='menu'>
        <div className='container-fluid '>
          <div className='row cl'>
            <div className='col-lg-4'>
              <div className='cap'>
                
                <img className='cup' src={hfj} alt='food' width={100} /> 


                <p className='mt-3'><strong>KFC MENU</strong></p>
                <p><a href='#h1 '>  BUY 2 GET 1 ZINGER</a></p>
                <p><a href='#h2'>EPIC BUCKET OF THE DAY</a></p> 
                <p><a href='#h3'>GOLD EDITION</a></p>
                <p><a href='#h4'>BOX MEALS</a></p>
                <p><a href='#h5'>VARIETY BUCKETS</a></p>
                <p><a href='#h6'>CHICKEN BUCKETS</a></p>
                <p><a href='#h7'>BURGERS</a></p>
                <p><a href='#h8'>SNACKS</a></p>
              </div>
              </div>

            <div className='col-lg-8 dop'>
              <button className=' mt-5  btm'><i className="bn fa-solid fa-magnifying-glass"></i> search</button>
              <hr className='text-dark'></hr>
              
               
                <section className='g'>
                <div className='container g1'>
                  <div className='row'>
                    <h3 id='h1'><strong>BUY 2 GET 1 ZINGER</strong></h3>


                    {
                      menuproduct.map((item) => (
                        <div className='col-lg-4 p-5' key={item.id}>
                          <div className='card shadow rounded h-100  '>
                            <img src={item.img} width={195} alt='food'></img>
                            <h5 className='mt-3 ms-2'>{item.tittle}</h5>
                            <h6 className='mt-3 ms-2'>{item.des}</h6>
                            {

                              cartProduct.find((items) => items.id === item.id) ?
                                <button className=' btn btn-danger disabled '>Add to cart</button> :
                                <button className= 'btn btn-danger  ' onClick={() => addcart(item)}>Add to cart</button>

                            }

                          </div>

                        </div>


                      ))
                    }



                  </div>

                </div>




                {/* <div className='container g2'>
                  <div className='row'>
                    <h3 className='mt-3' id='h2'><strong>EPIC BUCKET OF THE DAY</strong></h3>

                    {
                      person.map((item) => (
                        <div className='col-lg-4 p-5' key={item.id}>
                          <div className='card shadow rounded h-100 '>
                            <img src={item.img} width={195}></img>
                            <h5 className='mt-3 ms-2'>{item.tittle}</h5>
                            <h6 className='mt-3 ms-2'>{item.des}</h6>
                            {

                              cartProduct.find((items) => items.id === item.id) ?
                                <button className='btn btn-danger disabled'>Add to cart</button> :
                                <button className='btn btn-danger ' onClick={() => addcart(item)}>Add to cart</button>

                            }

                          </div>
                        </div>

                      ))
                    }
                  </div>
                </div> */}



                {/* <div className='container g3'>
                  <div className='row'>
                    <h3 className='mt-3 ' id='h3'><strong>GOLD EDITION</strong></h3>
                    {
                      food.map((item) => (
                        <div className='col-lg-4 p-5' key={item.id}>
                          <div className='card shadow rounded h-100 '>
                            <img src={item.img} width={195}></img>
                            <h5 className='mt-3 ms-2'>{item.tittle}</h5>
                            <h6 className='mt-3 ms-2'>{item.des}</h6>
                            {

                              cartProduct.find((items) => items.id === item.id) ?
                                <button className='btn btn-danger disabled'>Add to cart</button> :
                                <button className='btn btn-danger ' onClick={() => addcart(item)}>Add to cart</button>

                            }
                          </div>
                        </div>

                      ))
                    }
                  </div>
                </div> */}



                {/* <div className='container g4'>
                  <div className='row'>
                    <h3 className='mt-2' id='h4'><strong>BOX MEALS</strong></h3>
                    {
                      foods.map((item) => (
                        <div className='col-lg-4 p-5' key={item.id}>
                          <div className='card shadow rounded h-100'>
                            <img src={item.img} width={195}></img>
                            <h5 className='mt-3 ms-2'>{item.tittle}</h5>
                            <h6 className='mt-3 ms-2'>{item.des}</h6>
                            {

                              cartProduct.find((items) => items.id === item.id) ?
                                <button className='btn btn-danger disabled'>Add to cart</button> :
                                <button className='btn btn-danger ' onClick={() => addcart(item)}>Add to cart</button>

                            }


                          </div>
                        </div>

                      ))
                    }
                  </div>
                </div> */}

/

                {/* <div className='container g6'>
                  <div className='row'>
                    <h3 className='mt-2' id='h6'> <strong>CHICKEN BUCKETS</strong></h3>
                    {
                      foots.map((item) => (
                        <div className='col-lg-4 p-5' key={item.id}>
                          <div className='card shadow rounded h-100'>
                            <img src={item.img} width={195}></img>
                            <h5 className='mt-3 ms-2'>{item.tittle}</h5>
                            <h6 className='mt-3 ms-2'>{item.des}</h6>
                            {

                              cartProduct.find((items) => items.id === item.id) ?
                                <button className='btn btn-danger disabled'>Add to cart</button> :
                                <button className='btn btn-danger ' onClick={() => addcart(item)}>Add to cart</button>

                            }
                          </div>
                        </div>

                      ))
                    }
                  </div>
                </div> */}

                {/* <div className='container g7'>
                  <div className='row'>
                    <h3 className='mt-2' id='h7'><strong>BURGERS</strong></h3>
                    {
                      chick.map((item) => (
                        <div className='col-lg-4 p-5' key={item.id}>
                          <div className='card shadow rounded h-100'>
                            <img src={item.img} width={195}></img>
                            <h5 className='mt-3 ms-2'>{item.tittle}</h5>
                            <h6 className='mt-3 ms-2'>{item.des}</h6>
                            {

                              cartProduct.find((items) => items.id === item.id) ?
                                <button className='btn btn-danger disabled'>Add to cart</button> :
                                <button className='btn btn-danger ' onClick={() => addcart(item)}>Add to cart</button>

                            }
                          </div>
                        </div>

                      ))
                    }
                  </div>
                </div> */}

                {/* <div className='container g8'>
                  <div className='row'>
                    <h3 className='mt-2' id='h8'><strong>SNACKS</strong></h3>
                    {
                      chicks.map((item) => (
                        <div className='col-lg-4 p-5' key={item.id}>
                          <div className='card shadow rounded h-100'>
                            <img src={item.img} width={195}></img>
                            <h5 className='mt-3 ms-2'>{item.tittle}</h5>
                            <h6 className='mt-3 ms-2'>{item.des}</h6>
                            {

                              cartProduct.find((items) => items.id === item.id) ?
                                <button className='btn btn-danger disabled'>Add to cart</button> :
                                <button className='btn btn-danger ' onClick={() => addcart(item)}>Add to cart</button>

                            }
                          </div>
                        </div>

                      ))
                    }
                  </div>
                </div> */}
              </section>  



            </div>
            </div></div>
      </section>




















    </>
  )
}

export default Menu
 