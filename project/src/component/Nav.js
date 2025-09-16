import React from 'react'
import kfg from '../Images/img12.svg'
import { Link } from 'react-router-dom'
import './Nav.css'
import './Menu.css'
import fgh from '../Images/img54.png'

const Nav = () => {
  return (
    <div className='head z-1'>
      <ol>
        <nav class="navbar navbar-expand-lg">
          <div class="container-fluid">
            <a class="navbar-brand" href="#"><li><Link to="/" ><img src={kfg} alt='' /></Link></li></a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
              <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                <li class="nav-item">
                  <a class="nav-link active" aria-current="page" href="#"><li className="com"><Link to='/menu'>Menu</Link></li></a>
                </li>
                <li class="nav-item">
                  <a class="nav-link" href="#"><li className="com"><Link to='/deal'>Deals</Link></li> </a>
                </li>

                 <li class="nav-item">
                  <a class="nav-link" href="#"><li className="com"><Link to='/admin'>Admin</Link></li> </a>
                </li>
                




              </ul>
              <li class="nav-item">
                <a class="nav-link" href="#"><li className="com"><Link to='/Sign1'><i class="fa-solid fa-circle-user"></i> Sign in </Link></li> </a>
              </li>
              <li class="nav-item ">
                <a class="nav-link" href='#'><li className='com'><Link to='/Cart'><img width={50} src={fgh} /></Link></li></a>

              </li>
             
            </div>
          </div>
        </nav>
      </ol>
    </div>
  )
}

export default Nav
