import React, { useState } from 'react';
import Navbar from './component/Navbar';
import Home from './pages/Home/Home';
import Cart from './pages/Cart/Cart';
import PlaceOrder from './pages/PlaceOrder/PlaceOrder';
import ExploreMenu from './component/ExploreMenu';
import FoodDisplay from './component/FoodDisplay/FoodDisplay';
import Footer from './component/Footer/Footer';
import AppDowload from './component/AppDowload/AppDowload';
import LoginPopup from './component/LoginPopup/LoginPopup';

 
const App = () => {

    const [ category,setcategory ] = useState("All")

    const [showlogin,setShowLogin] = useState("false")

  return (
    <>
    {showlogin?<LoginPopup setShowlogin={setShowLogin}/>:<></>}
    <div className='app'>
      
      <Navbar setShowLogin={setShowLogin} />
      <Home />
      <Cart />
      <PlaceOrder />
      <div>
      <ExploreMenu category={category} setcategory={setcategory} />
      <FoodDisplay category={category} />
      <AppDowload />

      </div>
      <Footer />
     
      
      
    
    </div>
    </>

  )
}

export default App
