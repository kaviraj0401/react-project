import React from 'react'
import './Footer.css'



const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <img src="" alt="" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta velit impedit et, quidem consequuntur quos pariatur ea, placeat omnis autem dolore? Deserunt officia asperiores nihil, eius veniam ea eveniet magni.</p>
            
          </div>
          <div className="footer-content-center">
               <h2>COMPANY</h2>
               <ul>
                   <li>Home</li>
                   <li>About us</li>
                   <li>delivery</li>
                   <li>Primary Policy</li>
               </ul>
          </div>
          <div className="footer-content-right">
            <h2>GET IN TECH</h2>
            <ul>
                <li>+1-212-456-7890</li>
                <li>contact@tomato.com</li>
            </ul>

          </div>

      </div>
      <hr />
      <p className="food-copyright">Copyriht 2026 @ Toato.com - All Right Reverved.</p>
    </div>
  )
}

export default Footer
