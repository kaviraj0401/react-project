import React from 'react'
import { menu_list } from '../assets/assets'
import './ExploreMenu.css'

const ExploreMenu = ({category,setcategory}) => {
  return (
    <div className='explore-menu' id='explore-menu'>
        <h1>Explore Our Mennu</h1>
        <p className='explore-menu-text'>Choose from a diverse menu featuring a delectable array of dishes.Our mission is to satisfy your craving and elevate your dining experience,one delicious meal at a time</p>
        <div className="explore-menu-list">
         {menu_list.map((item,index) => (
          <div onClick={()=>setcategory(prev=>prev===item.name?"All":item.name)} key={index} className='explore-menu-item'>
            <img className={category===item.name?"active":""} src={item.image} alt={item.name} />
            <p>{item.name}</p>
          </div>


         ))}

        </div>
        <hr />
    </div>
  )
}

export default ExploreMenu
