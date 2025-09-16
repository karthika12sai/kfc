import React from 'react'
import Nav from './component/Nav'
import{BrowserRouter,Route,Routes} from 'react-router-dom'
import Kfc from './Pages/Kfc'
import Menu from './Pages/Menu'
import Deal from './Pages/Deal'
import Footer from './component/Footer'
import Sign1 from './Pages/Sign1'
import Login from './Pages/Login'
import Form from './Pages/Form'
import Cart from './Pages/Cart'
import Admin from './Admin/Admin'
import DashBoard from './Admin/DashBoard'
import Upload from './Admin/Upload'
import Edit from './Admin/Edit'
const App = () => {
  return (
    <>
      <BrowserRouter>
      <Nav/>
      <Routes>
        <Route path='/' element={<Kfc/>}/>
        <Route path='/Menu' element={<Menu/>}/>
        <Route path='/Deal' element={<Deal/>}/>
        <Route path='/Sign1'element={<Sign1/>}/>
        <Route path='/login'element={<Login/>}/>
        <Route path='/form' element={<Form/>}/>
        <Route path='/Cart' element={<Cart/>}/>
        <Route path='/admin' element={<Admin/>}/>
        <Route path='/DashBoard'element={<DashBoard/>}/>
        <Route path='/Uploadform' element={<Upload/>}/>
        <Route path='/Edit/:id'
        element={<Edit/>}
        loader ={(params)=>
          fetch(`http://localhost:4000/getfood/${params}`)
        }
        />
      </Routes>
      <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
