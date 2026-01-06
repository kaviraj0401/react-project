import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../context/Storecontext';


const Cart = () => {

   const { cardItems,food_list,removeFromCard } =useContext(StoreContext);

  return (
    <div className='cart'>
      <div className="card-items">
        <div className="card-items-tittle">
          <p>Items</p>
          <p>Title</p>
          <p>Pice</p>
          <p>Quenity</p>
          <p>Total</p>
          <p>Remmove</p>
        </div>
        <br />
        <hr />

      </div>
      
    </div>
  )
}

export default Cart
