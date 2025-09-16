// import React from 'react'
import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import '../component/Nav.css';

// import required modules
import { Pagination } from 'swiper/modules';


const Kfc = () => {

  return (
    <>
      <div className='hello'>
        <div className="con d-flex">
          <h6 className="mt-4  text-center">LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN
            <button className="btn btn-danger mt-1 rounded-5  ms-3">Start Order</button>
          </h6>
        </div>
        <div className="cnt container">
          <h4 className="mt-4"><strong>BROWSE MENU CATEGORIES</strong></h4>
        </div>




        <div className=' image container '>
          <div className='row mt-5'>
            <div className='col-lg-6'>
              <img src='https://images.ctfassets.net/wtodlh47qxpt/6kh2q1xCoNgXbVCKFp4tZO/c3c2bfea8421955d0b990f001c48f41d/KFC-BOGO-CHICKEN-ZINGER-22-JULY-465-X-327-F1B.jpg?fm=webp&fit=fill' alt='' />
              <h6 className=' text-center mt-3'><strong>EPIC BUCKET OF THE DAY</strong></h6>
            </div>
            <div className='col-lg-6'>
              <div className='row'>
                <div className='col-lg-6'>
                  <img src='https://images.ctfassets.net/wtodlh47qxpt/3c6YNbEbbgvJ9srLDJxOfs/1d327228858c6242867d73a9a77159ed/Full_house_Popcorn_-_465x327.jpg?fm=webp&fit=fill' alt='' />
                  <h6 className=' text-center'><strong>GOLD EDITION</strong></h6>
                </div>
                <div className='col-lg-6'>
                  <img src='https://images.ctfassets.net/wtodlh47qxpt/4AcPJzGNNxfXiF1rWvlydj/2a8548a717ff678fbfb0d881b7367ba8/KFC-Gold-Burger-White-Category-23MAY_4.jpg?fm=webp&fit=fill' alt='' />
                  <h6 className=' text-center'><strong>VARIETY BUCKET</strong></h6>
                </div>
              </div>
              <div className='row mt-5'>
                <div className='col-lg-6'>
                  <img src='https://images.ctfassets.net/wtodlh47qxpt/7zQ4a4xD9BW9Qyl03WlTqR/bbcea04b544b8700ea7fe7834d85feb7/KFC-Box-Meals.jpg?fm=webp&fit=fill' alt='' />
                  <h6 className=' text-center'><strong>BOX MEALS</strong></h6>
                </div>
                <div className='col-lg-6'>
                  <img src='https://images.ctfassets.net/wtodlh47qxpt/5iYMlSgO8gr09Rjbn185qs/8f330ee5eb94ba4eff4f4552e361218d/KFC-Variety-Bucket.jpg?fm=webp&fit=fill' alt='' />
                  <h6 className=' text-center'><strong>VARIETY BUCKET</strong></h6>
                </div>
              </div>
            </div>
          </div>
        </div>






        <div className='image container'>
          <div className='row mt-5'>
            <div className='col-lg-3'>
              <img src='https://images.ctfassets.net/wtodlh47qxpt/2A4wJjZ8ZvCyj7RSxI3iTk/f403b8ceb2f120bf7ef36d5a913ddf6f/KFC-White-Chicken-Bucket.jpg?fm=webp&fit=fill' alt='' />
              <h6 className=' text-center'><strong>CHICKEN BUCKETS</strong></h6>
            </div>
            <div className='col-lg-3'>
              <img src='https://images.ctfassets.net/wtodlh47qxpt/3NdeHBtjjYPHMAoOTpEZ0w/d6c6fadd15bcfa8f6bc969aa02207f0c/KFC-Burger.jpg?fm=webp&fit=fill' alt='' />
              <h6 className=' text-center'><strong>BURGERS</strong></h6>
            </div>
            <div className='col-lg-3'>
              <img src='https://images.ctfassets.net/wtodlh47qxpt/5VQAImh8fghx8cYtmjRBxu/050c6b65545546ecca314321a5dddc15/CAT89?fm=webp&fit=fill' alt='' />
              <h6 className=' text-center'><strong>SNACKS</strong></h6>
            </div>
            <div className='col-lg-3'>
              <img src='https://images.ctfassets.net/wtodlh47qxpt/3XJELuUtdk0lTpnGRWnJvW/bc0cf7c981fb86e85a8b75be1fdc5f39/KFC-Value-Lunch.jpg?fm=webp&fit=fill' alt='' />
              <h6 className=' text-center'><strong>VALUE LUNCH SPECIALS</strong></h6>
            </div>
          </div>
        </div>




        <div className='image container'>
          <div className='row mt-5'>
            <div className='col-lg-3'>
              <img src='https://images.ctfassets.net/wtodlh47qxpt/7tEmaFwdTOKmVNf724nD21/cb386eac4c508bce817d3daa22a1d3b6/KFC-rice-bowl.jpg?fm=webp&fit=fill' alt='' />
              <h6 className=' text-center'><strong>RICE BOWLZ</strong></h6>
            </div>
            <div className='col-lg-3'>
              <img src='https://images.ctfassets.net/wtodlh47qxpt/1cS5c1DDcmYuwT0g2edC3f/48712d8b753b8cb6c6abd662398fec70/KFC-Beverages.jpg?fm=webp&fit=fill' alt='' />
              <h6 className='text-center'><strong>BEVERAGES &DESSERTS</strong></h6>
            </div>
            <div className='col-lg-3'>
              <img src='https://images.ctfassets.net/wtodlh47qxpt/169o6qKazOgakFLMKkHUGY/d9d657af816a140bdaf3f5a7d64e3ef7/KFC-Veg.jpg?fm=webp&fit=fill' alt='' />
              <h6 className=' text-center'><strong>VEG</strong></h6>
            </div>
            <div className='col-lg-3'>
              <img src='https://online.kfc.co.in/static/media/Finger_lickInMob.fc23e8b1.svg' alt='' />
            </div>
          </div>
        </div>




        <div className='container'>
          <h4 className="mt-5"><strong>SAVE MORE AS YOU ORDER </strong></h4>
        </div>

        <div className=' cont1 container mt-3 '>
          <Swiper
            slidesPerView={3}
            spaceBetween={30}
            pagination={{
              clickable: true,
            }}
            modules={[Pagination]}
            className="mySwiper z-n1"
          >
            <SwiperSlide>
              <div class="card">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/CHKZINGER.jpg?ver=71.68" class="card-img-top" alt="..." />
                <div class="card-body">
                  <h5 class="card-title "> <strong>FREE CLASSIC ZINGER</strong></h5>
                  <h6 class="card-text text-secondary mt-3"><strong>Min.Order Value 499</strong></h6>
                  <a href='#' className='link-secondary'>View Details</a><br></br>
                  <a href="#" class="btn btn-dark rounded-5 mt-3">Apply Offers</a>
                </div>
              </div>

            </SwiperSlide>

            <SwiperSlide>
              <div class="card">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/ADDCHK99.jpg?ver=71.68" class="card-img-top" alt="..." />
                <div class="card-body">
                  <h5 class="card-title"><strong>2 PC HOT & SRICPY CHICKEN RS 99</strong></h5>
                  <h6 class="card-text text-secondary"><strong>Min.Order Value 499</strong></h6>
                  <a href='#' className='link-secondary'>View Details</a><br></br>
                  <a href="#" class="btn btn-dark rounded-5 mt-2">Apply Offers</a>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div class="card">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/BIGSAVE.jpg?ver=71.68" class="card-img-top" alt="..." />
                <div class="card-body">
                  <h5 class="card-title"><strong>UPTO RS 100 OFF</strong></h5>
                  <h6 class="card-text text-secondary  mt-3"><strong>Min.Order Value 499</strong></h6>
                  <a href='#' className='link-secondary mt-3'>View Details</a><br></br>
                  <a href="#" class="btn btn-dark rounded-5 mt-3 ">Apply Offers</a>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div class="card">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/PHP75.jpg?ver=71.68" class="card-img-top" alt="..." />
                <div class="card-body">
                  <h5 class="card-title"><strong>RS 75 OFF</strong></h5>
                  <h6 class="card-text text-secondary mt-3"><strong>Min.Order Value 499</strong></h6>
                  <a href='#' className='link-secondary mt-3'>View Details</a><br></br>
                  <a href="#" class="btn btn-dark rounded-5 mt-3">Apply Offers</a>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div class="card">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/VEGZINGER.jpg?ver=71.68" class="card-img-top" alt="..." />
                <div class="card-body">
                  <h5 class="card-title"><strong>FREE VEG ZINGER</strong></h5>
                  <h6 class="card-text text-secondary mt-3"><strong>Min.Order Value 499</strong></h6>
                  <a href='#' className='link-secondary mt-3'>View Details</a><br></br>
                  <a href="#" class="btn btn-dark rounded-5 mt-3">Apply Offers</a>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div class="card">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/FREEROLL.jpg?ver=71.68" class="card-img-top" alt="..." />
                <div class="card-body">
                  <h5 class="card-title"><strong>FREE DOUBLE CHICKEN ROLL</strong></h5>
                  <h6 class="card-text text-secondary mt-3"><strong>Min.Order Value 499</strong></h6>
                  <a href='#' className='link-secondary mt-3'>View Details</a><br></br>
                  <a href="#" class="btn btn-dark rounded-5 mt-3">Apply Offers</a>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div class="card">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/items/no-image.jpg" class="card-img-top" alt="..." />
                <div class="card-body">
                  <h5 class="card-title"><strong>2 PC HOT & CRISPY AT 99!?</strong></h5>
                  <h6 class="card-text text-secondary mt-3"><strong>Min. order Value 499</strong></h6>
                  <a href='#' className='link-secondary mt-3'>View Details</a><br></br>
                  <a href="#" class="btn btn-dark rounded-5 mt-3">Apply Offers</a>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div class="card" >
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/FREESTRIPS.jpg?ver=71.68" class="card-img-top" alt="..." />
                <div class="card-body">
                  <h5 class="card-title"><strong>FREE STRIPS (3PC)</strong></h5>
                  <h6 class="card-text text-secondary mt-3"><strong>Min. Order Value 499</strong></h6>
                  <a href='#' className='link-secondary mt-3'>View Details</a><br></br>
                  <a href="#" class="btn btn-dark rounded-5 mt-3">Apply Offers</a>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div class="card">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/FREERPC.jpg?ver=71.68" class="card-img-top" alt="..." />
                <div class="card-body">
                  <h5 class="card-title"><strong>FREE POPCORN (REG)</strong></h5>
                  <h6 class="card-text tetx-secondary mt-3"><strong>Min.Order Value 499</strong></h6>
                  <a href='#' className='link-secondary mt-3'>View Details</a><br></br>
                  <a href="#" class="btn btn-dark rounded-5 mt-3">Apply Offers</a>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>

        <div className=' wrap mt-5 '>
          <div className='wrap1'>
            <img src='https://images.ctfassets.net/wtodlh47qxpt/25FSYFuEtGct8NSrtpKe6d/b602f6fe0bf294e6a6dff5d7648bf594/KFC_Logo.svg?h=120&w=120&fm=webp&fit=fill' alt='' />
          </div>
          <div className='para d-flex'>
            <div className='para 1'>
              <h4>KFC India</h4>
              <p>About KFC</p>
              <p>KFC Care</p>
              <p> Careers</p>
              <p> Our Golden Past</p>
              <p> Responsible Disclosure</p>
            </div>
            <div className='para 2' >
              <h4> Legal</h4>
              <p>Terms and Conditions</p>
              <p>Privacy Policy</p>
              <p>Disclaimer</p>
              <p>Caution Notice</p>
            </div>
            <div className='para 3'>
              <h4>KFC Food</h4>
              <p>Menu</p>
              <p>Order Lookup</p>
              <p>Gift Card</p>
              <p>Nutrition & Allergen</p>
            </div>
            <div className='para 4'>
              <h4>Support</h4>
              <p>Get Help</p>
              <p>Contact Us</p>
              <p>KFC Feedback</p>
              <p>Privacy Policy</p>
            </div>
            <div className='para 5'>
              <a href='#' className='link-light'><i class="fa-solid fa-location-pin text-danger"></i> Find A KFC</a>
            </div>
            <div className='para 6'>
              <div className='box text-center'>
                <p className='mt-1'>GET IT ON <br></br> <h6><i class="fa-solid fa-play text-success"></i> Google play</h6></p>
              </div>
              <br></br>
              <div className='box text-center'>
                <p className='mt-1'><i class="fa-brands fa-apple"></i>  Download on the<br></br><h6>App store</h6></p>
              </div>
            </div>
          </div >
          <div className='par text-center'>
            <p>Copyright © KFC Corporation 2025 All rights reserved build pwa-2504-0-9_53cdc423</p>
          </div>
        </div>
      </div>

    </>
  )
}

export default Kfc